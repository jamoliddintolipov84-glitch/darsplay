-- Sinf o‘qituvchilari: Bek maskotini faqat shu sinfda dars o‘tadigan o‘qituvchi o‘zgartiradi (2026-12-11)
-- O‘qituvchi sinfni tanlab dars boshlaganda (yoki sinfni yaratganda) shu jadvalga yoziladi.
-- Faqat obunasidagi sinf darajasiga (access / grades) qo‘shila oladi.

create table if not exists public.class_teachers (
  class_id uuid not null references public.classes(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (class_id, teacher_id)
);
create index if not exists class_teachers_teacher_idx on public.class_teachers (teacher_id);
alter table public.class_teachers enable row level security;

-- O‘qituvchiga shu sinf darajasi ochiqmi (obuna muddati ham hisobga olinadi)
create or replace function private.can_teach_grade(p_grade int)
returns boolean language sql stable security definer set search_path to '' as $$
  select coalesce((
    select case
      when p.expires_at is not null and p.expires_at < now() then false
      when p.access is not null and jsonb_typeof(p.access) = 'object' then exists (
        select 1 from jsonb_each(p.access) e
        where jsonb_typeof(e.value) = 'array' and e.value @> to_jsonb(p_grade))
      when p.grades is not null then p_grade = any(p.grades)
      else true
    end
    from public.profiles p where p.id = (select auth.uid())
  ), false)
$$;

-- O‘qituvchi shu sinfda dars o‘tadimi
create or replace function private.teaches_class(p_class uuid)
returns boolean language sql stable security definer set search_path to '' as $$
  select exists (select 1 from public.class_teachers ct where ct.class_id = p_class and ct.teacher_id = (select auth.uid()))
      or exists (select 1 from public.classes c where c.id = p_class and c.created_by = (select auth.uid()))
$$;

grant execute on function private.can_teach_grade(int) to authenticated;
grant execute on function private.teaches_class(uuid) to authenticated;

drop policy if exists class_teachers_select on public.class_teachers;
create policy class_teachers_select on public.class_teachers for select to authenticated
  using (teacher_id = (select auth.uid()) or (select private.is_admin()));
drop policy if exists class_teachers_insert on public.class_teachers;
create policy class_teachers_insert on public.class_teachers for insert to authenticated
  with check (
    teacher_id = (select auth.uid())
    and exists (select 1 from public.classes c
                where c.id = class_teachers.class_id
                  and c.school_norm = (select private.my_school())
                  and private.can_teach_grade(c.grade))
  );
drop policy if exists class_teachers_delete on public.class_teachers;
create policy class_teachers_delete on public.class_teachers for delete to authenticated
  using (teacher_id = (select auth.uid()) or (select private.is_admin()));

-- Maskotni o‘zgartirish (ism, rang, kiyim, yulduz) — faqat shu sinf o‘qituvchisi
drop policy if exists class_mascots_update on public.class_mascots;
create policy class_mascots_update on public.class_mascots for update
  using (exists (select 1 from public.classes c where c.id = class_mascots.class_id and c.school_norm = (select private.my_school()))
         and private.teaches_class(class_id))
  with check (exists (select 1 from public.classes c where c.id = class_mascots.class_id and c.school_norm = (select private.my_school()))
         and private.teaches_class(class_id));
drop policy if exists class_mascots_insert on public.class_mascots;
create policy class_mascots_insert on public.class_mascots for insert
  with check (exists (select 1 from public.classes c where c.id = class_mascots.class_id and c.school_norm = (select private.my_school()))
         and private.teaches_class(class_id));

-- Mavjud ma’lumotdan to‘ldirish: sinfni yaratgan va shu sinfda o‘yin o‘tkazgan o‘qituvchilar
insert into public.class_teachers (class_id, teacher_id)
select c.id, c.created_by from public.classes c
where c.created_by is not null and exists (select 1 from public.profiles p where p.id = c.created_by)
on conflict do nothing;
insert into public.class_teachers (class_id, teacher_id)
select distinct g.class_id, g.teacher_id from public.game_results g
where g.class_id is not null and g.teacher_id is not null
  and exists (select 1 from public.classes c where c.id = g.class_id)
  and exists (select 1 from public.profiles p where p.id = g.teacher_id)
on conflict do nothing;
