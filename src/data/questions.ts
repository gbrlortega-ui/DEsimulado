import { Question } from '../types';
import { PEDIATRIA_QUESTIONS } from './pediatria';
import { CLINICA_QUESTIONS } from './clinica';
import { CIRURGIA_QUESTIONS } from './cirurgia';
import { GINECOLOGIA_QUESTIONS } from './ginecologia';
import { SAUDE_COLETIVA_QUESTIONS } from './saude_coletiva';
import { BASICAS_QUESTIONS } from './basicas';
import { ENAMED_QUESTIONS } from './enamed';
import { ENAMED_2026_QUESTIONS } from './enamed2026';
import { UNIFESP_2025_QUESTIONS } from './unifesp2025';
import { HOSBOS_2027_QUESTIONS } from './hosbos2027';
import { HOSBOS_2025_QUESTIONS } from './hosbos2025';
import { CERMAN_2025_QUESTIONS } from './cerman2025';
import { CERMAN_2026_QUESTIONS } from './cerman2026';
import { USPRP_2025_QUESTIONS } from './usprp2025';
import { SCMBH_2026_QUESTIONS } from './scmbh2026';
import { SUSBA_2025_QUESTIONS } from './susba2025';
import { HIAE_2025_QUESTIONS } from './hiae2025';
import { REVALIDA_2025_1_QUESTIONS } from './revalida2025_1';
import { UNIMEDPB_2026_QUESTIONS } from './unimedpb2026';
import { IOG_2026_QUESTIONS } from './iog2026';
import { SESPE_2026_QUESTIONS } from './sespe2026';
import { HPP_2026_QUESTIONS } from './hpp2026';
import { CESUPA_2025_QUESTIONS } from './cesupa2025';
import { DANTE_2026_QUESTIONS } from './dante2026';
import { FAMEMA_2025_QUESTIONS } from './famema2025';
import { FAMEMA_2026_QUESTIONS } from './famema2026';
import { FAMERP_2025_QUESTIONS } from './famerp2025';
import { FAMERP_2026_QUESTIONS } from './famerp2026';
import { HSRC_2026_QUESTIONS } from './hsrc2026';
import { AMP_2026_QUESTIONS } from './amp2026';
import { AMRIGS_2025_QUESTIONS } from './amrigs2025';
import { AMRIGS_2026_QUESTIONS } from './amrigs2026';
import { ENARE_2025_QUESTIONS } from './enare2025';
import { FELUMA_2027_QUESTIONS } from './feluma2027';
import { FUBOG_2025_QUESTIONS } from './fubog2025';
import { FUBOG_2027_QUESTIONS } from './fubog2027';
import { VIV_2026_QUESTIONS } from './viv2026';
import { FMJ_2026_QUESTIONS } from './fmj2026';
import { HCPA_2025_QUESTIONS } from './hcpa2025';
import { HCPA_2026_QUESTIONS } from './hcpa2026';
import { HECIHIFA_2026_QUESTIONS } from './hecihifa2026';
import { HEVV_2026_QUESTIONS } from './hevv2026';
import { HIAE_2026_QUESTIONS } from './hiae2026';
import { HNMD_2025_QUESTIONS } from './hnmd2025';
import { HNMD_2026_QUESTIONS } from './hnmd2026';
import { HOSBOS_2026_QUESTIONS } from './hosbos2026';
import { HOB_2025_QUESTIONS } from './hob2025';
import { SILVESTRE_2026_QUESTIONS } from './silvestre2026';
import { VIDA_2026_QUESTIONS } from './vida2026';
import { HABM_2026_QUESTIONS } from './habm2026';
import { HUSE_2026_QUESTIONS } from './huse2026';
import { PSUGO_2025_QUESTIONS } from './psugo2025';
import { OPTY_2027_QUESTIONS } from './opty2027';
import { PSUMG_2025_QUESTIONS } from './psumg2025';
import { PSUGO_2026_QUESTIONS } from './psugo2026';
import { IAMSPE_2025_QUESTIONS } from './iamspe2025';
import { IAMSPE_2026_QUESTIONS } from './iamspe2026';
import { ICCI_2026_QUESTIONS } from './icci2026';
import { ICCII_2026_QUESTIONS } from './iccii2026';
import { IDOR_2026_QUESTIONS } from './idor2026';
import { INTO_2026_QUESTIONS } from './into2026';
import { IPSEMG_2025_QUESTIONS } from './ipsemg2025';
import { IPSEMG_2026_QUESTIONS } from './ipsemg2026';
import { ISCMSP_2025_QUESTIONS } from './iscmsp2025';
import { ISCMSP_2026_QUESTIONS } from './iscmsp2026';
import { MACKENZIE_2026_QUESTIONS } from './mackenzie2026';

export const QUESTIONS: Question[] = [
  ...PEDIATRIA_QUESTIONS,
  ...CLINICA_QUESTIONS,
  ...CIRURGIA_QUESTIONS,
  ...GINECOLOGIA_QUESTIONS,
  ...SAUDE_COLETIVA_QUESTIONS,
  ...BASICAS_QUESTIONS,
  ...ENAMED_QUESTIONS,
  ...ENAMED_2026_QUESTIONS,
  ...UNIFESP_2025_QUESTIONS,
  ...HOSBOS_2027_QUESTIONS,
  ...HOSBOS_2025_QUESTIONS,
  ...USPRP_2025_QUESTIONS,
  ...SCMBH_2026_QUESTIONS,
  ...SUSBA_2025_QUESTIONS,
  ...HIAE_2025_QUESTIONS,
  ...REVALIDA_2025_1_QUESTIONS,
  ...UNIMEDPB_2026_QUESTIONS,
  ...IOG_2026_QUESTIONS,
  ...SESPE_2026_QUESTIONS,
  ...HPP_2026_QUESTIONS,
  ...CESUPA_2025_QUESTIONS,
  ...DANTE_2026_QUESTIONS,
  ...FAMEMA_2025_QUESTIONS,
  ...FAMEMA_2026_QUESTIONS,
  ...FAMERP_2025_QUESTIONS,
  ...FAMERP_2026_QUESTIONS,
  ...HSRC_2026_QUESTIONS,
  ...AMP_2026_QUESTIONS,
  ...AMRIGS_2025_QUESTIONS,
  ...AMRIGS_2026_QUESTIONS,
  ...CERMAN_2025_QUESTIONS,
  ...CERMAN_2026_QUESTIONS,
  ...ENARE_2025_QUESTIONS,
  ...FELUMA_2027_QUESTIONS,
  ...FUBOG_2025_QUESTIONS,
  ...FUBOG_2027_QUESTIONS,
  ...VIV_2026_QUESTIONS,
  ...FMJ_2026_QUESTIONS,
  ...HCPA_2025_QUESTIONS,
  ...HCPA_2026_QUESTIONS,
  ...HECIHIFA_2026_QUESTIONS,
  ...HEVV_2026_QUESTIONS,
  ...HIAE_2026_QUESTIONS,
  ...HNMD_2025_QUESTIONS,
  ...HNMD_2026_QUESTIONS,
  ...HOSBOS_2026_QUESTIONS,
  ...HOB_2025_QUESTIONS,
  ...SILVESTRE_2026_QUESTIONS,
  ...VIDA_2026_QUESTIONS,
  ...HABM_2026_QUESTIONS,
  ...HUSE_2026_QUESTIONS,
  ...IAMSPE_2025_QUESTIONS,
  ...IAMSPE_2026_QUESTIONS,
  ...ICCI_2026_QUESTIONS,
  ...ICCII_2026_QUESTIONS,
  ...IDOR_2026_QUESTIONS,
  ...INTO_2026_QUESTIONS,
  ...IPSEMG_2025_QUESTIONS,
  ...IPSEMG_2026_QUESTIONS,
  ...ISCMSP_2025_QUESTIONS,
  ...ISCMSP_2026_QUESTIONS,
  ...MACKENZIE_2026_QUESTIONS,
  ...PSUGO_2025_QUESTIONS,
  ...OPTY_2027_QUESTIONS,
  ...PSUMG_2025_QUESTIONS,
  ...PSUGO_2026_QUESTIONS,
];
