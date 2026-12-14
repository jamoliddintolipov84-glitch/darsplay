// Sayt xaritasi — Google saytdagi sahifalarni shu ro‘yxatdan topadi
export const dynamic = 'force-static';

export default function sitemap() {
  return [
    {
      url: 'https://darsplay.netlify.app/',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://darsplay.netlify.app/yangiliklar/',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ];
}
