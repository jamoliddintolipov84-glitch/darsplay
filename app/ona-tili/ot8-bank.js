/* ot8: mavzular + savollar banki (har mavzuda 100+ test) + «Chuqurroq» slaydlar. build: /bank/wire.py */
import { withBank } from '../savollar';
import { ONA_TILI_8_ALL } from './ot8';
import { OT8_SAV1, OT8_CHQ1 } from './ot8-savollar-1';
import { OT8_SAV2, OT8_CHQ2 } from './ot8-savollar-2';
import { OT8_SAV3, OT8_CHQ3 } from './ot8-savollar-3';
export const OT8_BANKS = [OT8_SAV1, OT8_SAV2, OT8_SAV3];
export const OT8_CHQS = [OT8_CHQ1, OT8_CHQ2, OT8_CHQ3];
export const ONA_TILI_8_BANKED = withBank(ONA_TILI_8_ALL, OT8_BANKS, OT8_CHQS);
