/* Bitta sinf kontenti — saytda kerak bo‘lganda alohida yuklanadi (app/content/grades.js). */
import { ADABIYOT_10_BASE } from '../../adabiyot/ad10';
import { AD10_EXTRA, AD10_PLUS, AD10_POOL } from '../../adabiyot/ad10-extra';
import { withExtra } from '../helpers';

export default withExtra(ADABIYOT_10_BASE, AD10_EXTRA, AD10_PLUS, AD10_POOL);
