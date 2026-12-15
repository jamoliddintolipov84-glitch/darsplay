/* Bitta sinf kontenti — saytda kerak bo‘lganda alohida yuklanadi (app/content/grades.js). */
import { ONA_TILI_10_ALL } from '../../ona-tili/ot10';
import { OT10_EXTRA, OT10_PLUS, OT10_POOL } from '../../ona-tili/ot10-extra';
import { withExtra } from '../helpers';

export default withExtra(ONA_TILI_10_ALL, OT10_EXTRA, OT10_PLUS, OT10_POOL);
