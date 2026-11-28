// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 4254;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 813,
  "Clínica Médica": 890,
  "Cirurgia": 790,
  "Ginecologia e Obstetrícia": 819,
  "Saúde Coletiva": 781,
  "Ciências Básicas": 161
};

export interface ExamEdition {
  label: string; // "TP 2024", "ENAMED 2026", "UNIFESP 2025"
  kind: 'TP' | 'ENAMED' | 'Residência';
  year: number;
  count: number;
}

/** Provas presentes no banco, em ordem cronológica (TP, depois ENAMED, depois residência). */
export const EDITIONS: ExamEdition[] = [
  {
    "label": "TP 2019",
    "kind": "TP",
    "year": 2019,
    "count": 120
  },
  {
    "label": "TP 2020",
    "kind": "TP",
    "year": 2020,
    "count": 120
  },
  {
    "label": "TP 2021",
    "kind": "TP",
    "year": 2021,
    "count": 120
  },
  {
    "label": "TP 2022",
    "kind": "TP",
    "year": 2022,
    "count": 120
  },
  {
    "label": "TP 2023",
    "kind": "TP",
    "year": 2023,
    "count": 120
  },
  {
    "label": "TP 2024",
    "kind": "TP",
    "year": 2024,
    "count": 120
  },
  {
    "label": "TP 2025",
    "kind": "TP",
    "year": 2025,
    "count": 120
  },
  {
    "label": "TP 2026",
    "kind": "TP",
    "year": 2026,
    "count": 120
  },
  {
    "label": "ENAMED 2025",
    "kind": "ENAMED",
    "year": 2025,
    "count": 100
  },
  {
    "label": "ENAMED 2026",
    "kind": "ENAMED",
    "year": 2026,
    "count": 100
  },
  {
    "label": "AMRIGS 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "CERMAN 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "CESUPA 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 50
  },
  {
    "label": "ENARE 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "FAMEMA 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "FAMERP 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 80
  },
  {
    "label": "FUBOG 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "HCPA 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "HIAE 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 75
  },
  {
    "label": "HNMD 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 50
  },
  {
    "label": "HOS-BOS 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "REVALIDA 2025/1",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "SUS-BA 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 45
  },
  {
    "label": "UNIFESP 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 99
  },
  {
    "label": "USP-RP 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "AMP 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "AMRIGS 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "CERMAN 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "DANTE 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 80
  },
  {
    "label": "FAMEMA 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "FAMERP 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 80
  },
  {
    "label": "FMJ 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "HCPA 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "HECI-HIFA 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "HEVV 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "HIAE 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 75
  },
  {
    "label": "HNMD 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "HPP 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "HSRC 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "IOG 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "SCM-BH 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 75
  },
  {
    "label": "SES-PE 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "UNIMED-PB 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 60
  },
  {
    "label": "VIV 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "FELUMA 2027",
    "kind": "Residência",
    "year": 2027,
    "count": 75
  },
  {
    "label": "FUBOG 2027",
    "kind": "Residência",
    "year": 2027,
    "count": 100
  },
  {
    "label": "HOS-BOS 2027",
    "kind": "Residência",
    "year": 2027,
    "count": 100
  }
];

export interface ExamSource {
  key: string; // sigla usada no filtro: "TP", "ENAMED", "UNIFESP"
  label: string; // "Teste de Progresso", "ENAMED", "UNIFESP"
  kind: 'TP' | 'ENAMED' | 'Residência';
  years: string; // "2019–2026" ou "2025"
  count: number;
}

/** Origens da prova disponíveis no filtro do simulado. */
export const SOURCES: ExamSource[] = [
  {
    "key": "TP",
    "label": "Teste de Progresso",
    "kind": "TP",
    "years": "2019–2026",
    "count": 960
  },
  {
    "key": "ENAMED",
    "label": "ENAMED",
    "kind": "ENAMED",
    "years": "2025–2026",
    "count": 200
  },
  {
    "key": "AMRIGS",
    "label": "AMRIGS",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 200
  },
  {
    "key": "CERMAN",
    "label": "CERMAN",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 200
  },
  {
    "key": "CESUPA",
    "label": "CESUPA",
    "kind": "Residência",
    "years": "2025",
    "count": 50
  },
  {
    "key": "ENARE",
    "label": "ENARE",
    "kind": "Residência",
    "years": "2025",
    "count": 100
  },
  {
    "key": "FAMEMA",
    "label": "FAMEMA",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 200
  },
  {
    "key": "FAMERP",
    "label": "FAMERP",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 160
  },
  {
    "key": "FUBOG",
    "label": "FUBOG",
    "kind": "Residência",
    "years": "2025–2027",
    "count": 200
  },
  {
    "key": "HCPA",
    "label": "HCPA",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 200
  },
  {
    "key": "HIAE",
    "label": "HIAE",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 150
  },
  {
    "key": "HNMD",
    "label": "HNMD",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 100
  },
  {
    "key": "HOS-BOS",
    "label": "HOS-BOS",
    "kind": "Residência",
    "years": "2025–2027",
    "count": 200
  },
  {
    "key": "REVALIDA",
    "label": "REVALIDA",
    "kind": "Residência",
    "years": "2025/1",
    "count": 100
  },
  {
    "key": "SUS-BA",
    "label": "SUS-BA",
    "kind": "Residência",
    "years": "2025",
    "count": 45
  },
  {
    "key": "UNIFESP",
    "label": "UNIFESP",
    "kind": "Residência",
    "years": "2025",
    "count": 99
  },
  {
    "key": "USP-RP",
    "label": "USP-RP",
    "kind": "Residência",
    "years": "2025",
    "count": 100
  },
  {
    "key": "AMP",
    "label": "AMP",
    "kind": "Residência",
    "years": "2026",
    "count": 100
  },
  {
    "key": "DANTE",
    "label": "DANTE",
    "kind": "Residência",
    "years": "2026",
    "count": 80
  },
  {
    "key": "FMJ",
    "label": "FMJ",
    "kind": "Residência",
    "years": "2026",
    "count": 100
  },
  {
    "key": "HECI-HIFA",
    "label": "HECI-HIFA",
    "kind": "Residência",
    "years": "2026",
    "count": 50
  },
  {
    "key": "HEVV",
    "label": "HEVV",
    "kind": "Residência",
    "years": "2026",
    "count": 50
  },
  {
    "key": "HPP",
    "label": "HPP",
    "kind": "Residência",
    "years": "2026",
    "count": 100
  },
  {
    "key": "HSRC",
    "label": "HSRC",
    "kind": "Residência",
    "years": "2026",
    "count": 50
  },
  {
    "key": "IOG",
    "label": "IOG",
    "kind": "Residência",
    "years": "2026",
    "count": 50
  },
  {
    "key": "SCM-BH",
    "label": "SCM-BH",
    "kind": "Residência",
    "years": "2026",
    "count": 75
  },
  {
    "key": "SES-PE",
    "label": "SES-PE",
    "kind": "Residência",
    "years": "2026",
    "count": 100
  },
  {
    "key": "UNIMED-PB",
    "label": "UNIMED-PB",
    "kind": "Residência",
    "years": "2026",
    "count": 60
  },
  {
    "key": "VIV",
    "label": "VIV",
    "kind": "Residência",
    "years": "2026",
    "count": 100
  },
  {
    "key": "FELUMA",
    "label": "FELUMA",
    "kind": "Residência",
    "years": "2027",
    "count": 75
  }
];

/** Questões por área e origem, na chave "Pediatria|ENAMED". */
export const COUNT_BY_AREA_SOURCE: Record<string, number> = {
  "Pediatria|TP": 160,
  "Clínica Médica|TP": 160,
  "Cirurgia|TP": 160,
  "Ginecologia e Obstetrícia|TP": 160,
  "Saúde Coletiva|TP": 160,
  "Ciências Básicas|TP": 160,
  "Clínica Médica|ENAMED": 60,
  "Pediatria|ENAMED": 39,
  "Cirurgia|ENAMED": 25,
  "Ginecologia e Obstetrícia|ENAMED": 33,
  "Saúde Coletiva|ENAMED": 43,
  "Cirurgia|UNIFESP": 19,
  "Saúde Coletiva|UNIFESP": 18,
  "Clínica Médica|UNIFESP": 26,
  "Ginecologia e Obstetrícia|UNIFESP": 17,
  "Pediatria|UNIFESP": 19,
  "Cirurgia|HOS-BOS": 40,
  "Clínica Médica|HOS-BOS": 40,
  "Ginecologia e Obstetrícia|HOS-BOS": 40,
  "Pediatria|HOS-BOS": 41,
  "Saúde Coletiva|HOS-BOS": 39,
  "Pediatria|USP-RP": 21,
  "Saúde Coletiva|USP-RP": 13,
  "Clínica Médica|USP-RP": 25,
  "Ginecologia e Obstetrícia|USP-RP": 21,
  "Cirurgia|USP-RP": 20,
  "Cirurgia|SCM-BH": 15,
  "Clínica Médica|SCM-BH": 15,
  "Ginecologia e Obstetrícia|SCM-BH": 15,
  "Saúde Coletiva|SCM-BH": 15,
  "Pediatria|SCM-BH": 15,
  "Clínica Médica|SUS-BA": 12,
  "Cirurgia|SUS-BA": 9,
  "Ginecologia e Obstetrícia|SUS-BA": 12,
  "Pediatria|SUS-BA": 8,
  "Saúde Coletiva|SUS-BA": 4,
  "Clínica Médica|HIAE": 36,
  "Cirurgia|HIAE": 30,
  "Pediatria|HIAE": 29,
  "Saúde Coletiva|HIAE": 24,
  "Ginecologia e Obstetrícia|HIAE": 31,
  "Clínica Médica|REVALIDA": 18,
  "Cirurgia|REVALIDA": 15,
  "Pediatria|REVALIDA": 24,
  "Ginecologia e Obstetrícia|REVALIDA": 21,
  "Saúde Coletiva|REVALIDA": 22,
  "Pediatria|UNIMED-PB": 12,
  "Ginecologia e Obstetrícia|UNIMED-PB": 12,
  "Clínica Médica|UNIMED-PB": 12,
  "Cirurgia|UNIMED-PB": 12,
  "Saúde Coletiva|UNIMED-PB": 12,
  "Clínica Médica|IOG": 10,
  "Cirurgia|IOG": 10,
  "Ginecologia e Obstetrícia|IOG": 10,
  "Pediatria|IOG": 10,
  "Saúde Coletiva|IOG": 10,
  "Clínica Médica|SES-PE": 20,
  "Cirurgia|SES-PE": 20,
  "Ginecologia e Obstetrícia|SES-PE": 20,
  "Pediatria|SES-PE": 20,
  "Saúde Coletiva|SES-PE": 20,
  "Clínica Médica|HPP": 20,
  "Cirurgia|HPP": 20,
  "Pediatria|HPP": 20,
  "Ginecologia e Obstetrícia|HPP": 20,
  "Saúde Coletiva|HPP": 20,
  "Clínica Médica|CESUPA": 10,
  "Saúde Coletiva|CESUPA": 10,
  "Cirurgia|CESUPA": 10,
  "Ginecologia e Obstetrícia|CESUPA": 10,
  "Pediatria|CESUPA": 10,
  "Clínica Médica|DANTE": 16,
  "Cirurgia|DANTE": 16,
  "Pediatria|DANTE": 16,
  "Ginecologia e Obstetrícia|DANTE": 16,
  "Saúde Coletiva|DANTE": 16,
  "Clínica Médica|FAMEMA": 62,
  "Cirurgia|FAMEMA": 33,
  "Pediatria|FAMEMA": 35,
  "Ginecologia e Obstetrícia|FAMEMA": 36,
  "Saúde Coletiva|FAMEMA": 34,
  "Clínica Médica|FAMERP": 32,
  "Ginecologia e Obstetrícia|FAMERP": 32,
  "Saúde Coletiva|FAMERP": 32,
  "Pediatria|FAMERP": 32,
  "Cirurgia|FAMERP": 32,
  "Clínica Médica|HSRC": 10,
  "Pediatria|HSRC": 10,
  "Cirurgia|HSRC": 10,
  "Ginecologia e Obstetrícia|HSRC": 10,
  "Saúde Coletiva|HSRC": 10,
  "Pediatria|AMP": 19,
  "Saúde Coletiva|AMP": 22,
  "Ginecologia e Obstetrícia|AMP": 20,
  "Clínica Médica|AMP": 19,
  "Cirurgia|AMP": 20,
  "Clínica Médica|AMRIGS": 47,
  "Cirurgia|AMRIGS": 40,
  "Ginecologia e Obstetrícia|AMRIGS": 39,
  "Pediatria|AMRIGS": 40,
  "Saúde Coletiva|AMRIGS": 34,
  "Clínica Médica|CERMAN": 41,
  "Cirurgia|CERMAN": 40,
  "Ginecologia e Obstetrícia|CERMAN": 40,
  "Pediatria|CERMAN": 41,
  "Saúde Coletiva|CERMAN": 38,
  "Clínica Médica|ENARE": 23,
  "Cirurgia|ENARE": 19,
  "Ginecologia e Obstetrícia|ENARE": 21,
  "Pediatria|ENARE": 17,
  "Saúde Coletiva|ENARE": 20,
  "Cirurgia|FELUMA": 15,
  "Ginecologia e Obstetrícia|FELUMA": 16,
  "Clínica Médica|FELUMA": 14,
  "Pediatria|FELUMA": 15,
  "Saúde Coletiva|FELUMA": 15,
  "Clínica Médica|FUBOG": 28,
  "Pediatria|FUBOG": 41,
  "Ginecologia e Obstetrícia|FUBOG": 43,
  "Saúde Coletiva|FUBOG": 44,
  "Cirurgia|FUBOG": 43,
  "Ciências Básicas|FUBOG": 1,
  "Clínica Médica|VIV": 23,
  "Pediatria|VIV": 20,
  "Cirurgia|VIV": 17,
  "Ginecologia e Obstetrícia|VIV": 20,
  "Saúde Coletiva|VIV": 20,
  "Cirurgia|FMJ": 20,
  "Clínica Médica|FMJ": 22,
  "Ginecologia e Obstetrícia|FMJ": 23,
  "Pediatria|FMJ": 20,
  "Saúde Coletiva|FMJ": 15,
  "Pediatria|HCPA": 40,
  "Ginecologia e Obstetrícia|HCPA": 40,
  "Cirurgia|HCPA": 40,
  "Clínica Médica|HCPA": 40,
  "Saúde Coletiva|HCPA": 40,
  "Cirurgia|HECI-HIFA": 10,
  "Clínica Médica|HECI-HIFA": 10,
  "Pediatria|HECI-HIFA": 10,
  "Ginecologia e Obstetrícia|HECI-HIFA": 10,
  "Saúde Coletiva|HECI-HIFA": 10,
  "Cirurgia|HEVV": 11,
  "Clínica Médica|HEVV": 12,
  "Pediatria|HEVV": 11,
  "Ginecologia e Obstetrícia|HEVV": 11,
  "Saúde Coletiva|HEVV": 5,
  "Cirurgia|HNMD": 19,
  "Saúde Coletiva|HNMD": 16,
  "Pediatria|HNMD": 18,
  "Clínica Médica|HNMD": 27,
  "Ginecologia e Obstetrícia|HNMD": 20
};

/** Questões por especialidade ou região da topografia ("1.1", "8"). */
export const TOPOGRAPHY_COUNT: Record<string, number> = {
  "8": 86,
  "9": 69,
  "10": 134,
  "11": 315,
  "12": 30,
  "13": 68,
  "14": 144,
  "15": 473,
  "16": 199,
  "1.2": 17,
  "1.3": 29,
  "7.2": 48,
  "4.2": 30,
  "1.1": 95,
  "1.5": 36,
  "6.1": 49,
  "3.1": 107,
  "4.1": 92,
  "2.1": 100,
  "6.2": 23,
  "2.2": 110,
  "3.2": 38,
  "3.3": 37,
  "7.1": 30,
  "1.4": 4,
  "3.4": 23,
  "5.1": 232,
  "5.2": 282
};

/** Questões por assunto, na chave "1.1|Cefaleias". */
export const TOPIC_COUNT: Record<string, number> = {
  "11|Puericultura": 35,
  "1.2|Catarata": 5,
  "11|Icterícia neonatal": 12,
  "11|Obesidade infantil": 9,
  "1.3|Amigdalite/faringoamigdalite": 13,
  "7.2|Urticária": 2,
  "1.2|Uveíte": 2,
  "4.2|Estenose de uretra": 3,
  "11|Calendário vacinal": 19,
  "1.1|TCE": 18,
  "11|Maus-tratos infantis": 18,
  "11|Prematuridade": 5,
  "11|Anemia ferropriva": 16,
  "9|Trombocitopenias": 6,
  "11|Aleitamento materno": 25,
  "1.5|Hipotireoidismo": 9,
  "11|Síndrome do desconforto respiratório neonatal": 8,
  "14|Emergências pediátricas": 16,
  "6.1|Artrite reumatoide": 7,
  "9|Talassemias": 2,
  "11|ITU pediátrica": 7,
  "11|Diarreia aguda": 11,
  "14|Trauma": 43,
  "11|Cardiopatias congênitas": 24,
  "3.1|Constipação intestinal": 7,
  "10|Raiva": 8,
  "1.1|Cefaleias": 10,
  "1.3|Surdez": 2,
  "11|Desenvolvimento neuropsicomotor": 22,
  "9|Anemia falciforme": 7,
  "11|Asma infantil": 21,
  "11|Doença de Kawasaki": 3,
  "1.5|Hipertireoidismo": 11,
  "11|Desidratação": 12,
  "11|Sepse neonatal": 8,
  "9|Leucemias": 9,
  "1.3|Otite média aguda": 2,
  "11|Convulsão febril": 6,
  "11|Pneumonia infantil": 14,
  "11|Refluxo gastroesofágico": 2,
  "11|Bronquiolite": 12,
  "11|Desnutrição": 4,
  "10|Sífilis": 22,
  "4.1|Síndrome nefrítica": 4,
  "2.1|Bronquiectasias": 2,
  "8|Insuficiência adrenal": 7,
  "6.2|Escoliose": 2,
  "14|Intoxicações": 18,
  "15|Ética médica": 22,
  "4.1|Síndrome nefrótica": 8,
  "1.3|Laringite": 3,
  "7.2|Dermatite atópica": 5,
  "14|Sepse e choque séptico": 14,
  "8|Síndrome de Cushing": 3,
  "4.2|Torção testicular": 6,
  "2.2|Arritmias": 7,
  "9|Anemias": 4,
  "10|Tétano": 1,
  "8|Feocromocitoma": 2,
  "9|Linfomas": 3,
  "8|Cetoacidose diabética": 20,
  "3.1|Diarreia crônica": 3,
  "1.2|Erros refrativos": 1,
  "10|Dengue": 21,
  "4.1|Distúrbios hidroeletrolíticos": 16,
  "4.1|Lesão renal aguda": 17,
  "8|Diabetes mellitus tipo 1 e 2": 30,
  "1.1|Demências": 8,
  "6.1|Lúpus eritematoso sistêmico": 9,
  "1.1|Epilepsia": 10,
  "10|Tuberculose": 25,
  "2.1|DPOC": 20,
  "9|Anemia ferropriva": 6,
  "3.2|Hepatites virais": 6,
  "2.2|Dislipidemia": 8,
  "2.2|Insuficiência cardíaca": 14,
  "2.2|Hipertensão arterial sistêmica": 26,
  "4.1|Cistite": 6,
  "13|Dependência química": 8,
  "3.1|DRGE": 12,
  "2.1|Asma": 10,
  "2.1|Pneumonia comunitária": 18,
  "13|Abstinência alcoólica": 6,
  "6.1|Osteoartrose": 4,
  "2.1|Tuberculose pulmonar": 1,
  "7.2|Herpes-zóster": 2,
  "1.1|AVC": 24,
  "7.2|Erisipela": 2,
  "7.2|Melanoma": 5,
  "4.1|Nefrolitíase": 10,
  "2.2|Valvopatias": 5,
  "6.1|Fibromialgia": 3,
  "2.2|Infarto agudo do miocárdio": 11,
  "2.1|Embolia pulmonar": 9,
  "2.1|Câncer de pulmão": 7,
  "4.1|Pielonefrite": 6,
  "4.1|Doença renal crônica": 9,
  "3.1|Doença inflamatória intestinal": 12,
  "3.1|Doença celíaca": 4,
  "3.2|Cirrose hepática": 5,
  "1.1|Meningite": 12,
  "1.1|Parkinson": 3,
  "9|Anemia hemolítica": 3,
  "3.2|Encefalopatia hepática": 4,
  "13|Esquizofrenia": 7,
  "6.1|Gota": 4,
  "7.2|Hanseníase": 10,
  "7.2|Escabiose": 6,
  "2.2|Síndrome coronariana aguda": 10,
  "4.1|Glomerulonefrite": 3,
  "10|HIV/AIDS": 11,
  "12|Delirium": 8,
  "3.1|Gastrite": 3,
  "9|Síndrome de lise tumoral": 1,
  "2.1|Insuficiência respiratória": 1,
  "10|Sepse": 5,
  "6.1|Osteoporose": 8,
  "7.2|Carcinoma basocelular": 3,
  "9|Anemia megaloblástica": 10,
  "2.1|Derrame pleural": 17,
  "13|Transtornos de ansiedade": 7,
  "1.5|Tempestade tireotóxica": 1,
  "12|Demências": 1,
  "13|Depressão maior": 11,
  "8|Hiperaldosteronismo primário": 3,
  "16|Feridas": 20,
  "16|Pré-operatório": 24,
  "16|Hérnias": 25,
  "3.3|Colangite aguda": 7,
  "3.1|Hemorragia digestiva baixa": 5,
  "7.1|Doença arterial periférica": 6,
  "6.2|Fraturas": 5,
  "1.1|Hipertensão intracraniana": 3,
  "14|Queimaduras": 13,
  "1.3|Câncer de cabeça e pescoço": 2,
  "1.2|Ceratite": 3,
  "14|Choque": 10,
  "16|Trauma abdominal": 22,
  "6.2|Hérnia de disco": 3,
  "16|Obstrução intestinal": 21,
  "7.1|Trombose venosa profunda": 10,
  "4.2|Câncer de próstata": 6,
  "3.1|Hemorragia digestiva alta": 12,
  "3.1|Doença hemorroidária": 8,
  "7.1|Aneurisma de aorta abdominal": 4,
  "3.2|Hepatocarcinoma": 6,
  "10|Doença de Chagas": 3,
  "1.4|Doença periodontal": 1,
  "3.3|Colecistite aguda": 6,
  "16|Trauma torácico": 23,
  "16|Apendicite aguda": 13,
  "16|Perfuração de víscera oca": 11,
  "3.3|Colangiocarcinoma": 3,
  "3.4|Pancreatite aguda": 13,
  "3.1|Câncer colorretal": 12,
  "8|Obesidade": 12,
  "7.1|Isquemia arterial aguda": 4,
  "7.2|Celulite": 2,
  "16|Pós-operatório": 25,
  "7.1|Insuficiência venosa crônica": 3,
  "6.2|Lesões do manguito rotador": 1,
  "16|Isquemia mesentérica": 4,
  "1.5|Nódulos tireoidianos": 5,
  "16|Abdome agudo": 6,
  "6.2|Lombalgia": 6,
  "7.2|Carcinoma espinocelular": 2,
  "6.2|Luxações": 1,
  "3.3|Colelitíase": 8,
  "5.1|Sangramento uterino anormal": 19,
  "5.1|Climatério e menopausa": 26,
  "5.1|Contracepção": 32,
  "5.1|Câncer de colo uterino": 37,
  "5.1|Vaginose bacteriana": 9,
  "5.2|Diabetes gestacional": 23,
  "5.2|Assistência ao parto": 15,
  "5.2|Puerpério": 18,
  "5.2|Infecções na gestação": 35,
  "5.2|Rotura prematura de membranas": 10,
  "15|Rastreamento": 27,
  "5.1|Câncer de endométrio": 11,
  "5.2|Gravidez ectópica": 12,
  "5.2|Diagnóstico de gravidez": 2,
  "5.2|Pré-natal": 42,
  "5.2|Hemorragia pós-parto": 14,
  "5.2|Trabalho de parto": 30,
  "5.1|Mioma uterino": 14,
  "5.1|Endometriose": 13,
  "5.1|Infertilidade": 13,
  "5.1|Prolapso genital": 9,
  "5.1|Câncer de ovário": 7,
  "15|Saúde da mulher": 12,
  "5.2|Pré-eclâmpsia": 19,
  "5.2|Abortamento": 21,
  "5.1|Síndrome dos ovários policísticos": 9,
  "5.1|Doença inflamatória pélvica": 10,
  "5.1|Candidíase vaginal": 4,
  "5.2|Eclâmpsia": 2,
  "5.2|Descolamento prematuro de placenta": 10,
  "5.2|Isoimunização Rh": 7,
  "5.1|Tricomoníase": 3,
  "5.2|Síndrome HELLP": 1,
  "5.1|Planejamento reprodutivo": 6,
  "8|Prolactinoma": 2,
  "10|Infecções sexualmente transmissíveis": 13,
  "15|Bioética": 7,
  "5.2|Idade gestacional": 5,
  "4.2|Incontinência urinária": 8,
  "5.2|Placenta prévia": 7,
  "15|Atenção Primária": 88,
  "15|Saúde do idoso": 7,
  "15|SUS": 64,
  "12|Polifarmácia": 4,
  "15|Imunização": 32,
  "15|Saúde do trabalhador": 36,
  "15|Estudos epidemiológicos": 38,
  "15|Epidemiologia": 44,
  "15|Vigilância epidemiológica": 36,
  "15|Testes diagnósticos": 27,
  "15|Estratégia Saúde da Família": 16,
  "12|Quedas": 3,
  "13|Risco de suicídio": 10,
  "13|Transtorno bipolar": 3,
  "10|Infecções relacionadas à assistência": 4,
  "15|Saúde da criança": 4,
  "2.2|Doença arterial coronariana crônica": 5,
  "3.2|Hipertensão portal": 7,
  "3.2|Icterícia": 2,
  "2.2|Febre reumática": 4,
  "4.1|Distúrbios ácido-base": 10,
  "14|Anafilaxia": 6,
  "10|Malária": 4,
  "9|Coagulopatias": 8,
  "4.2|Hiperplasia prostática benigna": 2,
  "2.1|Fibrose pulmonar": 2,
  "6.1|Artrite séptica": 2,
  "15|Bioestatística": 9,
  "3.2|Ascite": 3,
  "14|Crise hipertensiva": 2,
  "7.2|Dermatite de contato": 3,
  "1.1|Esclerose múltipla": 2,
  "3.1|Úlcera péptica": 4,
  "9|Neutropenia febril": 4,
  "13|Transtornos alimentares": 7,
  "4.2|Fimose": 1,
  "3.4|Câncer de pâncreas": 3,
  "3.4|Pancreatite crônica": 5,
  "3.1|Diverticulose/diverticulite": 10,
  "6.1|Espondilite anquilosante": 4,
  "3.2|Colestase": 1,
  "1.5|Tireoidites": 1,
  "13|TOC": 1,
  "3.1|Fissura anal": 2,
  "6.1|Vasculites": 4,
  "3.3|Coledocolitíase": 7,
  "14|Emergências obstétricas": 4,
  "13|Transtornos de personalidade": 1,
  "2.2|Fibrilação atrial": 8,
  "6.2|Síndrome da cauda equina": 1,
  "7.2|Impetigo": 2,
  "3.2|Peritonite bacteriana espontânea": 3,
  "7.1|Dissecção de aorta": 3,
  "4.2|Câncer de bexiga": 1,
  "4.2|Retenção urinária": 2,
  "1.3|Vertigem": 5,
  "6.2|Lesão do ligamento cruzado anterior": 1,
  "8|Distúrbios do cálcio": 4,
  "14|Parada cardiorrespiratória": 14,
  "4.1|Nefropatia diabética": 3,
  "2.2|Choque cardiogênico": 1,
  "12|Cuidados paliativos": 11,
  "10|Toxoplasmose": 4,
  "1.5|Câncer de tireoide": 4,
  "2.2|Endocardite infecciosa": 7,
  "2.1|Tabagismo": 6,
  "1.5|Hiperparatireoidismo": 5,
  "3.3|Câncer de vesícula": 4,
  "3.1|Diarreia aguda": 3,
  "5.2|Restrição de crescimento fetal": 9,
  "11|Púrpura de Henoch-Schönlein": 3,
  "5.1|Adenomiose": 2,
  "7.2|Pênfigo e penfigoide": 1,
  "1.4|Câncer de boca": 1,
  "2.1|Pneumonia hospitalar": 1,
  "6.1|Esclerose sistêmica": 2,
  "10|Meningococcemia": 3,
  "6.2|Pé diabético": 3,
  "1.2|Perda visual súbita": 1,
  "11|Alimentação complementar": 6,
  "10|Febre amarela": 3,
  "9|Transfusão sanguínea": 3,
  "7.2|Psoríase": 1,
  "1.2|Retinopatia diabética": 2,
  "8|Hipoglicemia": 1,
  "2.1|Pneumotórax": 2,
  "1.3|Sinusite/rinossinusite": 2,
  "16|Nutrição cirúrgica": 3,
  "10|Leptospirose": 1,
  "1.4|Herpes simples": 1,
  "3.1|Dispepsia funcional": 1,
  "1.1|Encefalite": 2,
  "1.4|Sialolitíase": 1,
  "2.2|Síncope": 1,
  "1.2|Glaucoma": 1,
  "14|Insuficiência respiratória": 2,
  "2.1|SDRA": 2,
  "14|Distúrbios hidroeletrolíticos": 1,
  "13|TEPT": 1,
  "6.1|Pseudogota": 1,
  "2.2|Miocardite": 1,
  "3.3|Pancreatite biliar": 2,
  "8|SIADH": 1,
  "2.2|Cardiomiopatias": 1,
  "10|Chikungunya": 2,
  "1.2|Conjuntivite": 2,
  "6.1|Bursites e tendinopatias": 1,
  "10|Endocardite": 1,
  "2.1|Apneia do sono": 1,
  "12|Síndrome da fragilidade": 3
};

export interface SuggestedExamInfo {
  id: string;
  title: string;
  description: string;
  /** Aviso mostrado antes de começar e na primeira questão. */
  warning: string;
  count: number;
}

/** Simulados sugeridos, sem as questões (elas carregam junto com o banco). */
export const SUGERIDOS_INFO: SuggestedExamInfo[] = [
  {
    "id": "sugerido-enamed-1",
    "title": "ENAMED 1",
    "description": "Questões no formato do ENAMED, de todas as áreas, sempre na mesma ordem.",
    "warning": "O gabarito deste simulado é o oficial, divulgado pelos organizadores. Onde ele é discutível, a alternativa contestada aparece em amarelo na correção (sem contar como acerto) e o comentário explica a controvérsia.",
    "count": 100
  }
];

/** Amostra para a questão de exemplo da página inicial. */
export const SAMPLE_QUESTIONS: Question[] = [
  {
    "id": "tp2024-42",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Menina com 1 ano e 6 meses de idade apresenta desenvolvimento de pilificação em região genital há 2 meses, associado a acne e odor axilar. Ao exame físico, há pelos grossos escuros e encaracolados em região de grandes lábios e pube, além de hipertrofia de clítoris; não há tecido mamário palpável. Qual o melhor exame a ser solicitado para a principal hipótese dessa paciente?",
    "options": [
      "(A) LH e FSH",
      "(B) Tomografia da glândula adrenal",
      "(C) Ultrassom pélvico",
      "(D) Idade óssea"
    ],
    "correctAnswer": 1,
    "explanation": "Pelos pubianos grossos, acne, odor axilar e aumento do clitóris em uma menina de 1 ano e meio, sem mamas, indicam excesso de andrógenos (virilização), e não puberdade verdadeira: se o eixo hipotálamo-hipófise-gônadas estivesse ativado, haveria telarca.\n\nA instalação rápida (2 meses) e a virilização intensa nessa idade levantam a suspeita de tumor adrenal produtor de andrógenos (carcinoma adrenocortical é o principal). Por isso o exame que investiga a principal hipótese é a imagem da adrenal, como a tomografia.",
    "commentary": "LH e FSH (A): servem para avaliar puberdade precoce central, que começa com telarca nas meninas — aqui não há tecido mamário.\n\nUltrassom pélvico (C): procura tumor ovariano ou sinais de estímulo estrogênico no útero e ovários; não é o exame da hipótese principal, que é adrenal.\n\nIdade óssea (D): mostra o quanto os andrógenos aceleraram a maturação e ajuda no prognóstico de altura, mas não identifica a causa.",
    "tip": "Virilização rápida sem mamas na lactente: pense em tumor de adrenal e peça imagem da adrenal.",
    "reference": "Tratado de pediatria / organização Sociedade Brasileira de Pediatria. - 5. ed. - Barueri [SP]: Manole, 2022. Seção 16 endocrinologia. Endocrinologia pediátrica / Crésio de Aragão Dantas Alves. - 1. ed. - Barueri [SP]: Manole, 2019.",
    "tags": [
      "endocrinologia"
    ]
  },
  {
    "id": "tp2026-42",
    "topography": "3.1",
    "topic": "Constipação intestinal",
    "module": "Pediatria",
    "text": "Criança de 8 anos dá entrada no hospital com queixa de evacuações dolorosas há 4 meses. A mãe relata que a criança evacua cerca de duas vezes por semana, fezes endurecidas e de grande volume, além de apresentar episódios ocasionais de escape fecal. Refere dor abdominal associada à evacuação, que se intensificou nas últimas 24 horas. Considerando esse quadro clínico, o diagnóstico mais provável é:",
    "options": [
      "(A) Doença orgânica intestinal",
      "(B) Síndrome do intestino irritável",
      "(C) Constipação funcional",
      "(D) Adenite mesentérica"
    ],
    "correctAnswer": 2,
    "explanation": "O quadro é compatível com constipação funcional segundo os critérios de Roma IV (frequência evacuatória reduzida, fezes endurecidas, dor e escape fecal na ausência de sinais de doença orgânica).",
    "commentary": "Comentários sobre a resposta correta:\n(C) A constipação funcional é diagnosticada clinicamente pelos critérios de Roma IV. A paciente apresenta frequência de evacuações ≤ 2 vezes por semana, fezes endurecidas e volumosas, dor à evacuação e episódios de escape fecal (incontinência fecal por transbordamento), sem sinais de alerta que sugiram causas orgânicas.\n\nComentários sobre os distratores:\n(A) Não há sinais de alerta (perda de peso, febre, sangramento retal macroscópico ativo, atraso no desenvolvimento pôndero-estatural) que justifiquem suspeitar de causa orgânica intestinal primária.\n(B) A Síndrome do Intestino Irritável (SII) exige dor abdominal recorrente relacionada à alteração do hábito intestinal por pelo menos 2 meses, o que não descreve o padrão clínico de retenção voluntária e escape fecal apresentados.\n(D) A adenite mesentérica cursa tipicamente com dor abdominal aguda, frequentemente associada a infecção de vias aéreas superiores recente, não se relacionando à queixa crônica de constipação e escape fecal.",
    "reference": "PEDIATRIA, Sociedade Brasileira de. Tratado de pediatria. 6. ed. Barueri: Manole, 2024.",
    "tags": [
      "gastroenterologia"
    ]
  },
  {
    "id": "tp2021-29",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Homem, 60 anos, diabético e dislipidêmico foi atendido na Unidade Básica de Saúde com PA = 170 x 110 mmHg, aferidas em três medidas em dias e horários distintos. Após uma semana, o paciente é reavaliado e apresenta os mesmos níveis pressóricos. Além de mudanças no estilo de vida, o tratamento mais apropriado consiste em iniciar de imediato:",
    "options": [
      "(A) Hidroclorotiazida em monoterapia.",
      "(B) Metoprolol em monoterapia.",
      "(C) Enalapril + espironolactona.",
      "(D) Losartana + anlodipino."
    ],
    "correctAnswer": 3,
    "explanation": "O paciente apresenta hipertensão estágio 2 (PA diastólica ≥ 110 mmHg) em meio a perfil de risco cardiovascular muito alto (diabético, idoso e obeso/dislipidêmico). O tratamento de escolha envolve combinação precoce de fármacos de classes sinérgicas. Pelo diabetes, a preferência recai sobre a associação de um BRA (Losartana) com antagonista de canal de cálcio (Anlodipino).",
    "commentary": "Diante de hipertensão estágio 2 de alto risco, a diretriz consolidada recomenda o início direto de terapia farmacológica combinada. Diuréticos tiazídicos de forma isolada ou betabloqueadores em monoterapia devem ser preteridos em diabéticos em favor de agentes bloqueadores do sistema renina-angiotensina aliados a bloqueadores de canais de cálcio, oferecendo melhor sensibilidade insulínica, excelente poder de controle tensional e nefroproteção prolongada.",
    "reference": "Barroso WKS, Rodrigues CIS, Bortolotto LA, Mota-Gomes MA, Brandão AA, Feitosa ADM, et al. Diretrizes Brasileiras de Hipertensão Arterial – 2020. Arq Bras Cardiol. 2021;116(3):516-658.",
    "tags": [
      "cardiologia",
      "endocrinologia"
    ]
  },
  {
    "id": "tp2022-63",
    "topography": "3.3",
    "topic": "Colecistite aguda",
    "module": "Cirurgia",
    "text": "Paciente de 45 anos, obesa, com dor em hipocôndrio direito, Murphy positivo e febre (38,2ºC). Qual a conduta recomendada?",
    "options": [
      "(A) Tomografia com contraste e tratamento clínico apenas.",
      "(B) Exames laboratoriais, ultrassom para confirmação e indicação cirúrgica laparoscópica.",
      "(C) Laparotomia exploradora urgente imediata.",
      "(D) Colangiorressonância e CPRE conservadora."
    ],
    "correctAnswer": 1,
    "explanation": "Mulher de 45 anos, obesa, com dor em hipocôndrio direito há 2 dias, náuseas, vômitos, febre, taquicardia e sinal de Murphy positivo: a principal hipótese é colecistite aguda, inflamação da vesícula geralmente por cálculo impactado no infundíbulo.\n\nA investigação inclui exames laboratoriais (leucograma, PCR, bilirrubinas, enzimas hepáticas, amilase ou lipase) e ultrassonografia de abdome, exame de escolha para confirmar (cálculos, parede espessada, líquido perivesicular, Murphy ultrassonográfico). Confirmado o diagnóstico, o tratamento definitivo é a colecistectomia videolaparoscópica, de preferência precoce, junto com hidratação, analgesia e antibiótico.",
    "commentary": "Tomografia e só tratamento clínico (A): a TC não é o exame inicial para doença da vesícula (o ultrassom é mais sensível para cálculos), e manter apenas suporte adia a cirurgia, que é o tratamento.\n\nLaparotomia exploradora urgente (C): não há peritonite difusa nem instabilidade que justifiquem cirurgia aberta sem diagnóstico; a via de escolha é a laparoscópica, após confirmação.\n\nColangiorressonância e CPRE (D): servem para suspeita de cálculo no colédoco (icterícia, colangite, dilatação da via biliar), o que não é descrito; e obesidade não contraindica a laparoscopia.",
    "tip": "Febre + dor em hipocôndrio direito + Murphy: ultrassom confirma colecistite; trate com colecistectomia laparoscópica precoce.",
    "reference": "Coelho, Júlio Cezar - Aparelho Digestivo - 4ª Ed.",
    "tags": [
      "gastroenterologia",
      "cirurgia biliar"
    ]
  },
  {
    "id": "tp2020-116",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Paciente de 15 anos de idade apresenta quadro de dor inguinal direita há 3 dias, com piora do quadro nas últimas 24 horas. Apresenta parada de eliminação de gases e fezes há um dia e febre. Ao exame físico apresenta tumoração inguinal com dor à palpação e eritema importante da pele.\n\nQual o diagnóstico mais provável e a conduta?",
    "options": [
      "(A) Hérnia inguinal estrangulada. Tentar reduzir manualmente.",
      "(B) Hérnia inguinal encarcerada. Tentar reduzir manualmente.",
      "(C) Hérnia inguinal estrangulada. Antibioticoterapia e cirurgia imediata.",
      "(D) Hérnia inguinal encarcerada. Observação e analgesia."
    ],
    "correctAnswer": 2,
    "explanation": "Hérnia inguinal com dor, obstrução intestinal, febre e eritema da pele: hérnia estrangulada, com sofrimento isquêmico da alça. A conduta é antibioticoterapia e cirurgia de urgência.",
    "commentary": "A redução manual é contraindicada na suspeita de estrangulamento (risco de reduzir alça necrótica). Observação e analgesia são inadequadas.",
    "reference": "Sabiston, Tratado de cirurgia, 17ª edição. Hérnias, pag. 1199-1217. Editora Elsevier. / Schwartz’s, Manual of Surgery, eighth edition, Inguinal hernias, pag. 920-942. Editora McGRAW-HILL.",
    "tags": [
      "cirurgia",
      "hérnias",
      "abdome agudo"
    ]
  },
  {
    "id": "tp2025-95",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, com última menstruação há oito semanas, procura o pronto atendimento com queixa de cólicas hipogástricas e relato de sangramento vaginal há dois dias. Ao exame físico, foi evidenciada consistência uterina amolecida e volume aumentado, compatível com o tempo de amenorreia, além de colo uterino fechado. Identifique a hipótese diagnóstica e o método propedêutico indicado para o esclarecimento do caso:",
    "options": [
      "(A) Abortamento completo – Dosagem de beta HCG",
      "(B) Gestação ectópica – Dosagem de beta HCG",
      "(C) Aborto incompleto – Ultrassom pélvico transvaginal",
      "(D) Ameaça de aborto – Ultrassom pélvico transvaginal"
    ],
    "correctAnswer": 3,
    "explanation": "Gestante de primeiro trimestre com queixa álgica tipo cólica abdominal baixa associada a hemorragias autolimitadas locais que preserva útero volumoso gravídico e colo impérvio fechado ao toque define a ameaça de aborto.",
    "commentary": "A ameaça de abortamento caracteriza-se classicamente por sangramento uterino discreto, dores pélvicas mecânicas, altura uterina em conformidade ao tempo provável de amenorreia e óstio cervical impérvio ao toque ginecológico. O pilar propedêutico ouro indispensável para assegurar e confirmar a vitalidade embriofetal e descartar desprendimentos ou perdas irreparáveis (como o abortamento consumado ou incompleto) consiste na realização do ultrassom pélvico transvaginal, identificando batimentos cardíacos fetais ativos.",
    "reference": "Tratado de Obstetrícia FEBRASGO, Elsevier, 2019.",
    "tags": [
      "obstetrícia",
      "sangramento 1º trimestre"
    ]
  },
  {
    "id": "tp2024-120",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Homem, 52 anos, hipertenso e tabagista assintomático. Quais exames de rastreio são adequados?",
    "options": [
      "PSA e Creatinina isolados.",
      "PA, Glicemia, Colesterol e abordagem de álcool/drogas.",
      "Hemograma completo e TGO/TGP.",
      "PSA, Urina tipo I e Potássio."
    ],
    "correctAnswer": 1,
    "explanation": "Rastreamento é procurar doença em quem não tem sintomas, e só faz sentido para condições em que há benefício comprovado. Para um homem de 52 anos, hipertenso e tabagista, o Caderno de Atenção Primária nº 29 (Rastreamento) apoia: aferição da pressão arterial, dosagem de colesterol (dislipidemia), glicemia (diabetes, indicada de forma especial em hipertensos) e abordagem do uso de álcool, tabaco e outras drogas.\n\nNessa idade também se inclui o rastreamento do câncer colorretal. Já o PSA não é recomendado pelo Ministério da Saúde para rastreio populacional, e exames como hemograma e transaminases não rastreiam nenhuma condição com benefício estabelecido. Creatinina, potássio e urina tipo I fazem parte do acompanhamento da hipertensão já diagnosticada, e não do rastreamento.",
    "commentary": "PSA e creatinina (A): o PSA não é recomendado para rastreamento populacional do câncer de próstata pelo Ministério da Saúde, e a creatinina é exame de avaliação do hipertenso, não de rastreio.\n\nHemograma e TGO/TGP (C): não há evidência de benefício em pedi-los de rotina em pessoa assintomática.\n\nPSA, urina tipo I e potássio (D): o PSA não é indicado para rastrear, e urina e potássio servem para acompanhar a hipertensão, não para rastrear doenças.",
    "tip": "Rastreio no adulto: PA, colesterol, glicemia, álcool/tabaco e câncer colorretal a partir dos 50. PSA de rotina, não.",
    "reference": "https://bvsms.saude.gov.br/bvs/publicacoes/caderno_atencao_primaria_29_rastreamento.pdf",
    "tags": [
      "rastreamento",
      "saúde do homem",
      "prevenção"
    ]
  },
  {
    "id": "tp2019-103",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "No Brasil, o perfil de morbimortalidade passou do predomínio de doenças infectocontagiosas para o predomínio de doenças crônicas não transmissíveis.\n\nEsse fenômeno é denominado:",
    "options": [
      "(A) Falácia ecológica",
      "(B) Perfil de morbimortalidade da população",
      "(C) Transição epidemiológica",
      "(D) Evolução natural das doenças"
    ],
    "correctAnswer": 2,
    "explanation": "A transição epidemiológica é a mudança, a longo prazo, dos padrões de morbimortalidade de uma população — no Brasil, o predomínio passou das doenças infecciosas para as doenças crônicas não transmissíveis, acompanhando a transição demográfica.",
    "commentary": "A falácia ecológica é um erro de inferência em estudos ecológicos. 'Perfil de morbimortalidade' e 'evolução natural das doenças' não nomeiam o fenômeno.",
    "reference": "Medronho RA, Carvalho DM, Bloch KV, Luiz RR, Werneck GL. Epidemiologia. São Paulo: Atheneu, 2006. / Rouquayrol MZ, Gurgel M. Epidemiologia e saúde. 8ª Ed. Rio de Janeiro: MedBook, 2018.",
    "tags": [
      "saúde coletiva",
      "epidemiologia",
      "transição epidemiológica"
    ]
  },
  {
    "id": "tp2019-1",
    "module": "Ciências Básicas",
    "text": "Paciente alcoolista e sem-teto queixa-se que seus dentes estão soltos e as gengivas sangram com facilidade. Suspeita-se que ele tenha uma dieta pobre e que pode ter escorbuto (deficiência de vitamina C). O escorbuto é caracterizado por um defeito na hidroxilação de prolina.\n\nDos componentes químicos abaixo, o relacionado com esta condição é:",
    "options": [
      "(A) Fibronectina",
      "(B) Elastina",
      "(C) Ácido hialurônico",
      "(D) Colágeno"
    ],
    "correctAnswer": 3,
    "explanation": "A vitamina C é cofator das enzimas prolil e lisil-hidroxilases, essenciais para a hidroxilação dos resíduos de prolina e lisina do colágeno. Sem ela, a tripla hélice fica instável e o colágeno, frágil.\n\nIsso explica os sinais do escorbuto: sangramento gengival, perda dentária, hemorragias perifoliculares e má cicatrização.",
    "commentary": "Fibronectina, elastina e ácido hialurônico são componentes da matriz extracelular, mas não dependem da hidroxilação de prolina mediada pela vitamina C.",
    "reference": "Junqueira LC & Carneiro J. Biologia Celular e Molecular - Biologia da Interação Célula-Matriz Extracelular. 8 ed. Guanabara Koogan, 2005, pag. 229-238.",
    "tags": [
      "bioquímica",
      "vitaminas",
      "colágeno"
    ]
  },
  {
    "id": "enamed-2026-42",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Lactente de 5 meses, prematuro de 32 semanas, com antecedente de displasia broncopulmonar, é levado pela mãe a uma Unidade de Pronto Atendimento, com relato de que, há 3 dias, iniciou quadro de coriza e tosse, com piora progressiva do estado geral e dificuldade para mamar nas últimas 24 horas. O exame físico mostra: FR 65 irpm; tiragem subcostal, sibilos e roncos à ausculta; SpO₂ 90% em ar ambiente.\n\nA conduta inicial nesse caso consiste em",
    "options": [
      "(A) oxigenoterapia e amoxicilina oral.",
      "(B) hidratação endovenosa e suporte ventilatório.",
      "(C) salbutamol inalatório e corticoide sistêmico.",
      "(D) fisioterapia respiratória e dexametasona intramuscular."
    ],
    "correctAnswer": 1,
    "explanation": "Bronquiolite viral aguda grave em lactente de alto risco (prematuro com displasia broncopulmonar): taquipneia importante, tiragem, SatO₂ 90% e dificuldade para mamar.\n\nO tratamento é de suporte: oxigenoterapia/suporte ventilatório conforme a gravidade e hidratação adequada (endovenosa ou por sonda quando a alimentação oral não é possível).",
    "commentary": "Antibióticos não tratam infecção viral sem sinais de bacteriana. Broncodilatadores e corticoides não são recomendados de rotina na bronquiolite. A fisioterapia respiratória não tem benefício comprovado. (Gabarito preliminar do INEP.)",
    "reference": "Sociedade Brasileira de Pediatria. Diretrizes para o manejo da bronquiolite viral aguda / AAP 2014",
    "tags": [
      "pediatria",
      "bronquiolite",
      "pneumologia"
    ]
  },
  {
    "id": "unifesp2025-67",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 44 anos de idade, multípara, realizou a primeira mamografia da vida (quatro incidências básicas) que mostrou mamas lipossubstituídas com presença de calcificações heterogêneas localizadas na região retroareolar da mama esquerda, BI-RADS 0.\n\nQual é o complemento mamográfico adicional necessário para a classificação adequada?",
    "options": [
      "(A) Compressão localizada",
      "(B) Incidência craniocaudal exagerada",
      "(C) Ampliação",
      "(D) Incidência em perfil absoluto"
    ],
    "correctAnswer": 2,
    "explanation": "Calcificações classificadas como BI-RADS 0 precisam de avaliação adicional da morfologia e da distribuição para serem categorizadas (benignas, suspeitas ou altamente suspeitas).\n\nO complemento específico para calcificações é a magnificação (ampliação), em geral associada a compressão localizada, que mostra o formato, o número e a distribuição das partículas.",
    "commentary": "Compressão localizada (A): indicada principalmente para assimetrias e nódulos, para diferenciar sobreposição de tecido de lesão real.\n\nCraniocaudal exagerada (B): usada para lesões nas porções lateral ou medial posteriores não incluídas na CC padrão.\n\nPerfil absoluto (D): ajuda a localizar a lesão e a identificar calcificações em 'leite de cálcio', mas não substitui a ampliação para estudar a morfologia.",
    "reference": "ACR BI-RADS Atlas, 5ª ed. / Colégio Brasileiro de Radiologia",
    "tags": [
      "mastologia",
      "mamografia",
      "BI-RADS",
      "microcalcificações"
    ]
  },
  {
    "id": "hosbos2025-21",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Principais efeitos colaterais em relação ao uso de nitroprussiato de sódio são:",
    "options": [
      "(A) náusea e vômitos.",
      "(B) fraqueza e cefaleia.",
      "(C) tosse e rouquidão.",
      "(D) aumento da pressão intraocular e zumbido.",
      "(E) bradicardia e taquicardia."
    ],
    "correctAnswer": 4,
    "explanation": "O nitroprussiato é um vasodilatador arterial e venoso direto, de ação imediata, usado em emergências hipertensivas. A queda brusca da resistência vascular dispara taquicardia reflexa; em pacientes com pouca pré-carga, a queda abrupta do retorno venoso pode provocar bradicardia paradoxal (reflexo de Bezold-Jarisch). A banca escolheu essas alterações de frequência cardíaca como resposta.\n\nOs efeitos mais temidos, porém, são hipotensão excessiva e intoxicação por cianeto/tiocianato em infusões prolongadas, doses altas ou insuficiência renal/hepática.",
    "commentary": "Náusea e vômitos (A): constam nas bulas e nos manuais como efeitos adversos frequentes, em geral ligados à queda rápida da pressão. Por isso a questão é discutível.\n\nFraqueza e cefaleia (B): podem ocorrer com vasodilatadores, mas são inespecíficas.\n\nTosse e rouquidão (C): tosse é efeito típico dos IECA.\n\nPressão intraocular e zumbido (D): o nitroprussiato pode aumentar a pressão INTRACRANIANA; pressão intraocular e zumbido não fazem parte do seu perfil.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial (SBC, 2020) — Emergências hipertensivas",
    "tags": [
      "nitroprussiato de sódio",
      "emergência hipertensiva",
      "farmacologia",
      "efeitos adversos"
    ],
    "alert": "Gabarito oficial discutível: náuseas e vômitos (A) também são efeitos adversos descritos do nitroprussiato; a alternativa A também foi aceita aqui.",
    "alsoAccepted": [
      0
    ]
  },
  {
    "id": "usprp2025-88",
    "topography": "7.2",
    "topic": "Carcinoma basocelular",
    "module": "Cirurgia",
    "text": "Mulher de 85 anos apresenta tumoração eritematosa de cerca de 1 cm de diâmetro, bordos perolados e presença de teleangiectasias há 1 ano na ponta nasal.\n\nQual o diagnóstico mais provável e a conduta mais adequada?",
    "options": [
      "(A) Melanoma amelanótico; biópsia excisional com margem de 2 mm.",
      "(B) Carcinoma espinocelular; crioterapia.",
      "(C) Ceratoacantoma; biópsia incisional.",
      "(D) Carcinoma basocelular; biópsia excisional com margem de 4 mm."
    ],
    "correctAnswer": 3,
    "explanation": "Lesão nodular de 1 cm em área fotoexposta de idosa, com bordos perolados, telangiectasias e crescimento lento: carcinoma basocelular nodular, o câncer de pele mais comum.\n\nPara lesões pequenas e bem delimitadas, a excisão com margem de 4 mm é adequada e já serve como diagnóstico e tratamento. Em áreas de alto risco (nariz) pode-se considerar a cirurgia micrográfica de Mohs.",
    "commentary": "Melanoma amelanótico com margem de 2 mm (A): o quadro clássico é de CBC, e a biópsia excisional de melanoma usa margem de 1–3 mm apenas para diagnóstico.\n\nCEC com crioterapia (B): o CEC tem lesão queratósica ou ulcerada, sem bordos perolados, e a crioterapia não permite avaliar margens.\n\nCeratoacantoma (C): lesão de crescimento rápido em semanas, com cratera central queratótica.",
    "reference": "NCCN Guidelines — Basal Cell Skin Cancer / Consenso da SBD",
    "tags": [
      "dermatologia",
      "carcinoma basocelular",
      "câncer de pele"
    ]
  },
  {
    "id": "revalida-2025-1-63",
    "topography": "3.1",
    "topic": "Constipação intestinal",
    "module": "Pediatria",
    "text": "Menino de 4 anos é levado a uma unidade de pronto atendimento (UPA) devido a dor abdominal e constipação. A mãe relata que a criança vem apresentando constipação importante desde o desfralde, que foi realizado antes dos dois anos de idade, com evacuações a cada 4 dias, fezes em cíbalos, esforço evacuatório e dor. O exame físico revela massa palpável em fossa ilíaca esquerda e dor abdominal difusa.\n\nNesse caso, a conduta inicial adequada é",
    "options": [
      "(A) solicitar radiografia de abdome e coprológico funcional.",
      "(B) indicar desimpactação retal com lactulose e óleo mineral.",
      "(C) orientar sobre alimentação, ingesta hídrica e treinamento de toalete.",
      "(D) indicar desimpactação fecal com enema retal ou polietilenoglicol por via oral."
    ],
    "correctAnswer": 3,
    "explanation": "Constipação funcional com fecaloma (massa em fossa ilíaca esquerda). Antes da manutenção, é preciso desimpactar: polietilenoglicol oral em dose alta (1–1,5 g/kg/dia por 3–6 dias) ou enema retal. Depois vem a manutenção com PEG, dieta, água e treinamento de toalete.",
    "commentary": "Radiografia e coprológico (A): o diagnóstico é clínico; não são necessários.\n\nLactulose e óleo mineral para desimpactar (B): são laxativos de manutenção, não de desimpactação.\n\nSó orientação (C): é parte da manutenção, mas não resolve o fecaloma.",
    "reference": "NASPGHAN/ESPGHAN — Constipação funcional na criança (2014) / SBP",
    "tags": [
      "gastroenterologia pediátrica",
      "constipação funcional",
      "fecaloma",
      "polietilenoglicol"
    ],
    "tip": "Fecaloma: primeiro desimpacta (PEG em dose alta ou enema), depois mantém."
  },
  {
    "id": "sespe2026-47",
    "topography": "5.2",
    "topic": "Rotura prematura de membranas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual dos testes abaixo NÃO pode ser utilizado no diagnóstico diferencial da rotura prematura das membranas?",
    "options": [
      "Fern test",
      "Alfa-1 microglobulina placentária",
      "Fibronectina fetal",
      "Manobra de Turnier",
      "Fator de crescimento placentário"
    ],
    "correctAnswer": 4,
    "explanation": "O diagnóstico de rotura de membranas é clínico (saída de líquido pelo colo ao exame especular, eventualmente com manobra de Tarnier) e pode ser apoiado por testes: cristalização em samambaia (Fern test), PAMG-1 (alfa-1 microglobulina placentária, AmniSure) e fibronectina fetal no conteúdo vaginal. O PlGF (fator de crescimento placentário) é um marcador angiogênico usado no rastreio e diagnóstico de pré-eclâmpsia, não de rotura de membranas.",
    "commentary": "Teste da samambaia (A): o líquido amniótico cristaliza em folhas de samambaia ao secar.\n\nPAMG-1 (B): proteína abundante no líquido amniótico; teste rápido de alta acurácia.\n\nFibronectina fetal (C): presente no líquido amniótico; tem alta sensibilidade (o negativo afasta a rotura), embora seja mais usada para predizer parto prematuro.\n\nManobra de Tarnier (D): pressão no fundo uterino ou elevação da apresentação durante o exame especular para ver a saída de líquido.",
    "reference": "FEBRASGO — Rotura prematura das membranas ovulares / ACOG Practice Bulletin 217",
    "tags": [
      "obstetrícia",
      "rotura prematura de membranas",
      "diagnóstico",
      "PlGF"
    ],
    "tip": "PlGF é marcador de pré-eclâmpsia, não de rotura de membranas."
  },
  {
    "id": "hpp2026-59",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Um lactente de 6 meses é levado ao pronto-socorro devido a um quadro de tosse persistente, sibilância e dificuldade respiratória que se iniciou há três dias. Os pais relatam que a criança teve febre baixa e secreção nasal antes do início dos sintomas respiratórios. Ao exame físico, nota-se taquipneia, uso de músculos acessórios da respiração e estertores e sibilos difusos à ausculta pulmonar. Qual é o diagnóstico mais provável para essa criança?",
    "options": [
      "Pneumonia Viral",
      "Asma",
      "Bronquiolite viral aguda",
      "Laringite"
    ],
    "correctAnswer": 2,
    "explanation": "Lactente de 6 meses (menor de 2 anos) com pródromo viral (febre baixa e coriza) seguido de tosse, sibilância, taquipneia, tiragem e estertores e sibilos difusos: bronquiolite viral aguda, primeiro episódio de sibilância, causada principalmente pelo vírus sincicial respiratório.\n\nO tratamento é de suporte (oxigênio se SpO₂ < 90–92%, hidratação, lavagem nasal); broncodilatadores e corticoides não estão indicados de rotina.",
    "commentary": "Pneumonia viral (A): pode ter estertores, mas o padrão de sibilância difusa após coriza em lactente define bronquiolite.\n\nAsma (B): o diagnóstico exige episódios recorrentes de sibilância; um primeiro episódio viral em lactente de 6 meses é bronquiolite.\n\nLaringite (D): estridor inspiratório, tosse ladrante e rouquidão, sem sibilos difusos.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo VSR / AAP 2014 — Bronchiolitis",
    "tags": [
      "bronquiolite viral aguda",
      "vírus sincicial respiratório",
      "sibilância"
    ],
    "tip": "Menor de 2 anos + coriza → primeira sibilância = bronquiolite. Tratamento é suporte."
  },
  {
    "id": "famema2025-21",
    "topography": "3.1",
    "topic": "Constipação intestinal",
    "module": "Clínica Médica",
    "text": "Uma mulher de 60 anos com histórico de diabetes mellitus apresenta obstipação grave. Ao realizar manometria anorretal, foi identificado um padrão de dissinergia do assoalho pélvico. A melhor opção de tratamento a ser considerada é:",
    "options": [
      "início de metformina.",
      "biofeedback.",
      "cirurgia para ressecção intestinal.",
      "suplementação de fibras."
    ],
    "correctAnswer": 1,
    "explanation": "Constipação por dissinergia do assoalho pélvico (defecação dissinérgica) é um distúrbio funcional: ao fazer força para evacuar, o paciente contrai paradoxalmente, ou não relaxa, o esfíncter anal e o puborretal. A manometria anorretal confirma o diagnóstico.\n\nO tratamento de escolha é o biofeedback, um treinamento com fisioterapeuta que ensina a coordenar a prensa abdominal com o relaxamento do assoalho pélvico. É superior a laxantes e tem eficácia em torno de 70%.",
    "commentary": "Metformina (A): não tem papel; o diabetes pode alterar a motilidade, mas o problema identificado é funcional do assoalho.\n\nRessecção intestinal (C): colectomia é exceção para inércia colônica grave refratária e não trata dissinergia, que persistiria.\n\nFibras (D): aumentam o volume fecal, mas não corrigem a falta de coordenação; podem até piorar o esforço.",
    "tip": "Constipação + manometria com dissinergia do assoalho pélvico = biofeedback.",
    "reference": "Rao SSC et al. ACG Clinical Guideline: Management of Benign Anorectal Disorders. Am J Gastroenterol, 2021.",
    "tags": [
      "constipação",
      "dissinergia do assoalho pélvico",
      "biofeedback"
    ]
  },
  {
    "id": "famema2026-71",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Uma explosão em um restaurante matou duas pessoas que trabalhavam na cozinha, feriu uma pessoa, que fazia uma entrega de alimento, e uma criança de 5 anos que passava na rua com sua mãe. Quais desses casos devem ser notificados no SINAN como acidentes de trabalho?",
    "options": [
      "Todos os casos devem ser notificados como acidentes de trabalho no SINAN.",
      "Os casos devem ser notificados como acidentes de trabalho se a explosão for decorrente de negligência dos proprietários.",
      "Todos, com exceção da criança, devem ser notificados como acidentes de trabalho no SINAN.",
      "Com exceção da criança, devem ser notificados os casos em que houver vínculo empregatício formal."
    ],
    "correctAnswer": 2,
    "explanation": "Os dois trabalhadores da cozinha (mortos) e o entregador (ferido durante uma entrega) sofreram acidentes no exercício do trabalho, e acidentes de trabalho graves ou fatais são de notificação compulsória no SINAN para qualquer trabalhador, com vínculo formal ou não (o entregador pode ser autônomo ou de aplicativo). A criança, que passava na rua com a mãe, não estava trabalhando: é vítima de acidente, mas não de acidente de trabalho.",
    "commentary": "Todos, inclusive a criança (A): a criança não estava em atividade de trabalho.\n\nSó se houver negligência (B): a notificação independe de culpa; basta a relação com o trabalho.\n\nSó com vínculo formal (D): o SINAN notifica acidentes de trabalho de todos os trabalhadores, formais e informais.",
    "tip": "Acidente de trabalho grave/fatal: notificação no SINAN para todo trabalhador, formal ou informal, independente de culpa.",
    "reference": "Ministério da Saúde. Portaria de Consolidação nº 4/2017 – Lista Nacional de Notificação Compulsória. Ficha de notificação de acidente de trabalho – SINAN.",
    "tags": [
      "acidente de trabalho",
      "SINAN",
      "saúde do trabalhador"
    ]
  },
  {
    "id": "famerp2026-31",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 18 anos, gestação de 24 semanas, em consulta na UBS devido lesões na região vulvar. Feito diagnóstico de herpes genital, sendo tratada com Aciclovir por via oral. A paciente deseja realizar parto por via vaginal.\n\nPara evitar a transmissão vertical, em qual fase da gestação deve ser realizada a terapia supressiva com aciclovir?",
    "options": [
      "Da 20ª semana até a 36ª semana.",
      "Da 28ª semana até a 36ª semana.",
      "Da 28ª semana até o momento do parto.",
      "Da 36ª semana até o momento do parto."
    ],
    "correctAnswer": 3,
    "explanation": "Primeiro episódio de herpes genital na gestação. Para reduzir a recorrência no termo, a excreção viral assintomática e a necessidade de cesárea, recomenda-se terapia supressiva com aciclovir (400 mg 3x/dia) ou valaciclovir a partir de 36 semanas até o parto. No trabalho de parto, se houver lesões ativas ou pródromos, a cesárea está indicada.",
    "commentary": "Da 20ª à 36ª semana (A), da 28ª à 36ª (B) e da 28ª até o parto (C): a supressão é feita a partir de 36 semanas, período que importa para a transmissão no parto; começar antes não traz benefício comprovado.",
    "tip": "Herpes genital na gestação: aciclovir supressivo de 36 semanas até o parto; lesão ativa no parto = cesárea.",
    "reference": "Ministério da Saúde. PCDT para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis, 2022. ACOG Practice Bulletin nº 220 — Management of genital herpes in pregnancy, 2020.",
    "tags": [
      "herpes genital",
      "aciclovir",
      "terapia supressiva",
      "transmissão vertical"
    ]
  },
  {
    "id": "amp2026-24",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 22 anos, G1P0, com 10 semanas de gestação, traz sorologia com IgG e IgM reagentes para Toxoplasma gondii. Ela está assintomática e sem alterações no exame físico. Não há exames prévios disponíveis. Assinale a alternativa que considera o diagnóstico mais provável e a conduta inicial, respectivamente, para essa paciente.",
    "options": [
      "Infecção antiga: manter pré-natal habitual e repetir sorologia no terceiro trimestre.",
      "Sorologia falsa-positiva: solicitar PCR para toxoplasma no sangue materno e repetir IgM em 2 semanas.",
      "Infecção recente: indicar esquema triplo com sulfadiazina, pirimetamina e ácido folínico por 6 semanas.",
      "Infecção recente: iniciar espiramicina imediatamente e encaminhar para ultrassonografia morfológica precoce.",
      "Infecção de data indeterminada: solicitar teste de avidez da IgG e iniciar espiramicina enquanto aguarda resultado."
    ],
    "correctAnswer": 4,
    "explanation": "IgG e IgM reagentes no primeiro trimestre, sem exames anteriores: a IgM pode persistir por meses ou anos, então não se sabe se a infecção é recente ou antiga — data indeterminada.\n\nA conduta é pedir o teste de avidez de IgG (avidez alta antes de 16 semanas indica infecção há mais de 3–4 meses, anterior à gestação) e iniciar espiramicina enquanto se aguarda, para reduzir a transmissão vertical.",
    "commentary": "Infecção antiga e pré-natal habitual (A): sem avidez não se pode afirmar que é antiga.\n\nFalso-positivo e PCR materna (B): a PCR no sangue materno não é o exame de escolha; a avidez esclarece a data.\n\nInfecção recente com esquema tríplice (C): o esquema tríplice é para infecção fetal confirmada (PCR no líquido amniótico) ou após 16–18 semanas em casos selecionados; e não está provado que a infecção seja recente.\n\nInfecção recente com espiramicina (D): a espiramicina está correta, mas não se pode afirmar que a infecção é recente.",
    "reference": "Ministério da Saúde — Protocolo de toxoplasmose gestacional e congênita (2022) / FEBRASGO",
    "tags": [
      "toxoplasmose na gestação",
      "teste de avidez",
      "espiramicina"
    ],
    "tip": "IgG + IgM no 1º trimestre: avidez de IgG e espiramicina enquanto espera."
  },
  {
    "id": "amrigs2025-74",
    "module": "Pediatria",
    "text": "Escolar, 6 anos, há 2 dias com dor abdominal difusa, há 1 dia com náuseas e vômitos e há 12h com febre e piora da dor, associadas à diarreia aguda, sem restos patológicos. Após ultrassonografia (US) abdominal, é encaminhado para apendicectomia de urgência. No transoperatório, evidencia-se secreção purulenta em cavidade abdominal. Considerando a situação clínica apresentada, é correto afirmar que:",
    "options": [
      "A clínica é mais sugestiva de diarreia viral com adenite mesentérica.",
      "A US abdominal é o exame de escolha para diagnosticar apendicite.",
      "Trata-se de um caso de apendicite aguda complicada.",
      "O início dos sintomas com dor abdominal é uma manifestação infrequente na apendicite."
    ],
    "correctAnswer": 2,
    "explanation": "Dor abdominal seguida de náuseas e vômitos e, depois, febre, com evolução de 2 dias e secreção purulenta na cavidade, caracteriza apendicite aguda complicada (perfurada, com peritonite). Em crianças, o diagnóstico costuma ser mais tardio, e a perfuração, mais frequente.",
    "commentary": "Diarreia viral com adenite mesentérica (A): o achado de pus na cirurgia confirma processo bacteriano complicado.\n\nUltrassom como exame de escolha (B): o diagnóstico é essencialmente clínico; o ultrassom é o exame de imagem preferido em crianças quando há dúvida, mas não é o \"exame de escolha para diagnosticar\" em todos os casos — e ele não confirma a complicação.\n\nDor como manifestação infrequente (D): a dor abdominal é o primeiro sintoma da apendicite na grande maioria dos casos.",
    "reference": "SBP — Abdome agudo na criança / WSES Jerusalem guidelines (2020)",
    "tags": [
      "apendicite aguda",
      "apendicite complicada",
      "abdome agudo",
      "pediatria"
    ],
    "tip": "Na apendicite, a dor vem antes dos vômitos e da febre."
  },
  {
    "id": "cerman2025-18",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Em um paciente com tuberculose pulmonar e hepatotoxicidade ao esquema básico sem hepatopatia prévia, a reintrodução dos fármacos após a normalização da função hepática deve ser iniciada com a seguinte associação:",
    "options": [
      "(A) Rifampicina e etambutol.",
      "(B) Rifampicina e isoniazida.",
      "(C) Rifampicina e pirazinamida.",
      "(D) Isoniazida e pirazinamida."
    ],
    "correctAnswer": 0,
    "explanation": "Na hepatotoxicidade pelo esquema básico (RHZE), suspendem-se os fármacos até as transaminases caírem abaixo de 2 vezes o limite superior e os sintomas melhorarem. A reintrodução é sequencial: começa com rifampicina + etambutol, depois isoniazida e, por último, pirazinamida (a mais hepatotóxica), com controle das enzimas a cada etapa.",
    "commentary": "Rifampicina e isoniazida (B): a isoniazida entra depois, para identificar o fármaco responsável.\n\nRifampicina e pirazinamida (C): a pirazinamida é a última a ser reintroduzida.\n\nIsoniazida e pirazinamida (D): são duas das drogas mais hepatotóxicas; não se reintroduzem juntas.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. (2019)",
    "tags": [
      "tuberculose",
      "hepatotoxicidade",
      "esquema básico",
      "reintrodução"
    ]
  },
  {
    "id": "cerman2026-41",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "De acordo com os critérios de elegibilidade da OMS (2015), o uso de métodos contraceptivos injetáveis mensais NÃO deve ser indicado em mulheres que fazem uso de:",
    "options": [
      "(A) rifampicina.",
      "(B) lamotrigina.",
      "(C) cetoconazol.",
      "(D) zidovudina."
    ],
    "correctAnswer": 0,
    "explanation": "A rifampicina é um potente indutor enzimático hepático e acelera o metabolismo dos estrogênios e progestagênios, reduzindo a eficácia de métodos hormonais combinados. Pelos critérios da OMS (2015), seu uso classifica o injetável mensal (combinado) como categoria 3 — o método não deve ser indicado. Prefere-se DIU de cobre, DIU hormonal ou acetato de medroxiprogesterona trimestral.",
    "commentary": "Lamotrigina (B): os combinados reduzem o nível da lamotrigina, mas o anticonvulsivante não reduz a eficácia do contraceptivo; para o injetável mensal é categoria 2/3 conforme a fonte, menos restritivo que a rifampicina.\n\nCetoconazol (C): antifúngicos não reduzem a eficácia dos contraceptivos (categoria 1).\n\nZidovudina (D): os ITRN não interagem de forma relevante (categoria 1).",
    "reference": "OMS — Critérios Médicos de Elegibilidade para Uso de Métodos Anticoncepcionais, 5ª ed. (2015)",
    "tags": [
      "contracepção",
      "critérios de elegibilidade da OMS",
      "rifampicina",
      "interação medicamentosa"
    ]
  },
  {
    "id": "enare2025-55",
    "module": "Clínica Médica",
    "text": "Um jovem de 18 anos foi atendido em uma unidade básica de saúde com um quadro de segundo episódio de uretrite gonocócica em 3 meses.\n\nApós aconselhamento pela equipe, o tratamento instituído foi:",
    "options": [
      "doxiciclina 100 mg, 1 comprimido via oral, 12/12h por 30 dias",
      "ceftriaxona 1g, intramuscular, dose única",
      "ceftriaxona 500 mg, intramuscular, dose única + azitromicina 500 mg, 4 comprimidos via oral, dose única",
      "ciprofloxacino 500 mg, via oral, 12/12h por 7 dias",
      "azitromicina 500 mg, via oral, por 10 dias"
    ],
    "correctAnswer": 2,
    "explanation": "O tratamento da uretrite gonocócica pelo PCDT-IST do Ministério da Saúde é ceftriaxona 500 mg IM em dose única associada a azitromicina via oral em dose única (para cobrir clamídia coinfectante e reduzir a seleção de resistência do gonococo). O gabarito oficial é a alternativa C, que traz a ceftriaxona correta associada à azitromicina.\n\nNote que o PCDT usa azitromicina 1 g (2 comprimidos de 500 mg); a dose de 2 g citada na alternativa corresponde a esquemas alternativos. Mesmo assim, é a única opção que contempla a terapia dupla recomendada. Em episódio recorrente, investigar reinfecção (tratar parcerias), adesão e, se possível, colher cultura com antibiograma.",
    "commentary": "Doxiciclina por 30 dias (A): doxiciclina trata clamídia (7 dias), não gonorreia, e a duração é excessiva.\n\nCeftriaxona 1 g isolada (B): a recomendação brasileira é a terapia dupla, cobrindo clamídia.\n\nCiprofloxacino (D): não é mais recomendado pela alta resistência do gonococo às quinolonas no Brasil.\n\nAzitromicina por 10 dias (E): esquema inexistente; azitromicina isolada favorece resistência.\n\nGabarito oficial do ENARE 2025.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "gonorreia",
      "uretrite",
      "infecções sexualmente transmissíveis",
      "ceftriaxona",
      "azitromicina"
    ],
    "alert": "O PCDT-IST recomenda azitromicina 1 g (2 comprimidos de 500 mg); a alternativa oficial traz 2 g (4 comprimidos). Ainda assim, é a única que contempla a terapia dupla com ceftriaxona 500 mg.",
    "tip": "Uretrite gonocócica: ceftriaxona 500 mg IM + azitromicina VO, dose única, e tratar parcerias."
  },
  {
    "id": "fubog2025-49",
    "module": "Cirurgia",
    "text": "Sobre o esôfago de Barrett, é CORRETO afirmar que:",
    "options": [
      "Ocorre devido à infecção por Helicobacter pylori no esôfago",
      "É uma condição benigna sem risco de malignidade",
      "É caracterizado pela presença de epitélio colunar especializado no esôfago",
      "É mais comum em mulheres jovens"
    ],
    "correctAnswer": 2,
    "explanation": "O esôfago de Barrett é a substituição do epitélio escamoso do esôfago distal por epitélio colunar com metaplasia intestinal especializada (células caliciformes), consequência do refluxo gastroesofágico crônico. É lesão pré-maligna do adenocarcinoma de esôfago e é mais comum em homens brancos acima de 50 anos, obesos e tabagistas.",
    "commentary": "Infecção pelo H. pylori (A): a causa é o refluxo crônico; o H. pylori não está implicado (pode até ter associação inversa).\n\nSem risco de malignidade (B): é precursor do adenocarcinoma (risco de cerca de 0,1–0,3% ao ano sem displasia).\n\nMais comum em mulheres jovens (D): predomina em homens de meia-idade e idosos.",
    "reference": "ACG Clinical Guideline: Diagnosis and Management of Barrett's Esophagus (2022)",
    "tags": [
      "esôfago de Barrett",
      "doença do refluxo gastroesofágico",
      "metaplasia intestinal",
      "adenocarcinoma de esôfago"
    ],
    "tip": "Barrett: metaplasia intestinal no esôfago distal → risco de adenocarcinoma."
  },
  {
    "id": "viv2026-14",
    "module": "Clínica Médica",
    "text": "Paciente com insuficiência renal crônica em hemodiálise apresenta parada cardiorrespiratória. O monitor mostra ritmo de assistolia. A gasometria revela potássio de 8,5 mEq/L. Além das manobras de reanimação cardiopulmonar, a medida medicamentosa prioritária para estabilização de membrana é:",
    "options": [
      "Gluconato de cálcio intravenoso",
      "Bicarbonato de sódio",
      "Insulina regular com glicose",
      "Poliestireno sulfonato de cálcio (Sorcal)"
    ],
    "correctAnswer": 0,
    "explanation": "Parada cardiorrespiratória em paciente dialítico com potássio de 8,5 mEq/L: a hipercalemia é causa reversível (um dos “Hs”). Além da RCP, administra-se gluconato de cálcio (ou cloreto de cálcio) IV para estabilizar a membrana do miocárdio, seguido de medidas que deslocam o potássio para as células (insulina com glicose, bicarbonato na acidose) e de sua remoção (diálise).",
    "commentary": "Bicarbonato de sódio (B): ajuda a deslocar potássio, especialmente com acidose, mas não estabiliza a membrana.\n\nInsulina com glicose (C): desloca o potássio para dentro das células, em 15–30 minutos; não estabiliza a membrana.\n\nPoliestireno sulfonato de cálcio (D): remove potássio lentamente, em horas; não tem papel na parada.",
    "reference": "American Heart Association – ACLS (2020); UK Kidney Association – Hyperkalaemia guideline",
    "tags": [
      "hipercalemia",
      "parada cardiorrespiratória",
      "gluconato de cálcio",
      "nefrologia"
    ],
    "tip": "Hipercalemia: cálcio estabiliza; insulina, β2 e bicarbonato deslocam; resina e diálise removem."
  },
  {
    "id": "viv2026-74",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 22 anos, refere dor pélvica crônica, dispareunia de profundidade e dismenorreia progressiva. Ao exame, nota-se nodularidade no ligamento uterossacro e útero com mobilidade reduzida. A principal hipótese diagnóstica é:",
    "options": [
      "Doença Inflamatória Pélvica crônica",
      "Endometriose",
      "Síndrome dos Ovários Policísticos",
      "Leiomiomatose uterina"
    ],
    "correctAnswer": 1,
    "explanation": "Mulher jovem com dor pélvica crônica, dispareunia de profundidade, dismenorreia progressiva, nodularidade em ligamento uterossacro e útero com mobilidade reduzida: endometriose (provavelmente profunda). A investigação é com ultrassom transvaginal com preparo intestinal ou ressonância, e o tratamento inicial pode ser clínico (progestagênios, contraceptivos).",
    "commentary": "DIP crônica (A): história de infecção, corrimento e febre; não costuma causar dismenorreia progressiva e nódulos uterossacros.\n\nSOP (C): irregularidade menstrual e hiperandrogenismo, sem dor pélvica.\n\nLeiomiomatose (D): útero aumentado e irregular com sangramento aumentado; não explica nódulos em uterossacros.",
    "reference": "ESHRE Guideline: Endometriosis (2022); Febrasgo – Endometriose",
    "tags": [
      "endometriose",
      "dor pélvica crônica",
      "dispareunia",
      "ginecologia"
    ],
    "tip": "Dismenorreia progressiva + dispareunia profunda + nódulo uterossacro = endometriose."
  },
  {
    "id": "fmj2026-85",
    "module": "Saúde Coletiva",
    "text": "Uma mulher de 77 anos de idade, acometida por diabetes mellitus tipo 2 há 8 anos, buscou atendimento na unidade básica de saúde (UBS) por demanda espontânea referindo tosse há 2 meses e perda ponderal não intencional de 7 kg.\n\nCom base nesse caso clínico hipotético, assinale a opção que apresenta a conduta adequada para a situação.",
    "options": [
      "avaliação médica imediata para a solicitação de radiografia de tórax e prescrição de três dias de azitromicina 500 mg",
      "referenciar para a especialidade pneumologia",
      "agendamento de consulta médica na UBS para investigação da perda de peso não intencional",
      "avaliação médica imediata para solicitação de broncoscopia e exame de escarro tipo baciloscopia",
      "avaliação médica imediata para solicitação de exame de escarro tipo teste rápido molecular – PCR"
    ],
    "correctAnswer": 4,
    "explanation": "Tosse por mais de 3 semanas com emagrecimento em pessoa com diabetes (grupo com maior risco de tuberculose): sintomática respiratória com forte suspeita de TB. A conduta é avaliação imediata e coleta de escarro para teste rápido molecular (TRM-TB, GeneXpert), exame de escolha para o diagnóstico na rede pública, que também detecta resistência à rifampicina; associam-se cultura e radiografia de tórax.",
    "commentary": "Radiografia e azitromicina (A): antibiótico empírico mascararia o quadro e não trata TB.\n\nEncaminhar ao pneumologista (B): o diagnóstico de TB é feito na atenção primária.\n\nAgendar consulta futura (C): sintomático respiratório deve ser avaliado de imediato, pelo risco de transmissão.\n\nBroncoscopia e baciloscopia (D): a broncoscopia não é exame inicial; o TRM é preferível à baciloscopia onde disponível.",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. atualizada (2024)",
    "tags": [
      "tuberculose",
      "teste rápido molecular",
      "diabetes mellitus",
      "atenção primária à saúde"
    ],
    "tip": "Tosse ≥ 3 semanas: escarro para TRM-TB no mesmo dia."
  },
  {
    "id": "hecihifa2026-11",
    "module": "Clínica Médica",
    "text": "Uma mulher de 45 anos de idade procura atendimento por palpitações, intolerância ao calor e perda de 5 kg nos últimos 2 meses, apesar de apetite aumentado. Ao exame físico: frequência cardíaca de 116 bpm, tremor fino de extremidades, bócio difuso e exoftalmia discreta. Os exames laboratoriais mostram TSH suprimido e T4 livre elevado.\n\nNesse caso, o diagnóstico MAIS provável é de:",
    "options": [
      "(A) Tireoidite de Hashimoto em fase inicial.",
      "(B) Doença de Graves.",
      "(C) Adenoma tóxico solitário.",
      "(D) Carcinoma papilífero da tireoide."
    ],
    "correctAnswer": 1,
    "explanation": "Hipertireoidismo primário (TSH suprimido, T4 livre elevado) com bócio difuso e oftalmopatia (exoftalmia) é a apresentação clássica da doença de Graves, causada por anticorpos estimuladores do receptor de TSH (TRAb). A oftalmopatia — assim como o mixedema pré-tibial — é específica de Graves entre as causas de tireotoxicose.",
    "commentary": "Hashimoto em fase inicial (A): pode haver tireotoxicose transitória (hashitoxicose), mas sem exoftalmia; o curso típico é de hipotireoidismo.\n\nAdenoma tóxico (C): produz nódulo único palpável, não bócio difuso, e não causa oftalmopatia.\n\nCarcinoma papilífero (D): apresenta-se como nódulo, quase sempre com função tireoidiana normal.",
    "reference": "Consenso Brasileiro para o Diagnóstico e Tratamento do Hipertireoidismo (SBEM, 2013); Diretriz da ATA para hipertireoidismo (2016)",
    "tags": [
      "hipertireoidismo",
      "doença de Graves",
      "oftalmopatia",
      "tireoide"
    ],
    "tip": "Tireotoxicose + bócio difuso + exoftalmia = Graves."
  },
  {
    "id": "hiae2026-44",
    "module": "Pediatria",
    "text": "Um bebê de 1 mês está mamando no seio materno quando, de repente, apresenta engasgo com tosse e cianose perioral, mantendo-se consciente. A mãe chama ajuda.\n\nQual conduta imediata está indicada?",
    "options": [
      "(A) Fazer manobra de Heimlich comprimindo a região superior do abdome.",
      "(B) Levantar o bebê, remover o excesso de leite visível e fazer estímulo tátil nas costas.",
      "(C) Fazer a manobra dos cinco golpes entre as escápulas e cinco compressões torácicas.",
      "(D) Iniciar manobras de ressuscitação cardiopulmonar (RCP)."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente consciente com obstrução de via aérea por corpo estranho com sinais de ineficácia (cianose): a manobra indicada é a desobstrução do lactente — bebê apoiado no antebraço com a cabeça mais baixa, 5 golpes firmes no dorso entre as escápulas, seguidos de 5 compressões torácicas no terço inferior do esterno, repetindo até desobstruir ou o bebê perder a consciência (quando se inicia a RCP).",
    "commentary": "Heimlich (A): compressões abdominais são contraindicadas em menores de 1 ano, pelo risco de lesão de vísceras (fígado e baço desprotegidos).\n\nEstímulo tátil e limpar o leite (B): servem para tosse eficaz sem sinais de gravidade; com cianose, a obstrução é significativa e exige manobras de desobstrução.\n\nRCP imediata (D): só quando o lactente fica inconsciente/irresponsivo.",
    "reference": "AHA — Pediatric Basic Life Support (2020); SBP — Manobras de desobstrução de vias aéreas em lactentes",
    "tags": [
      "obstrução de via aérea por corpo estranho",
      "engasgo",
      "suporte básico de vida",
      "emergência pediátrica"
    ]
  }
];
