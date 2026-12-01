// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 4694;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 901,
  "Clínica Médica": 987,
  "Cirurgia": 876,
  "Ginecologia e Obstetrícia": 909,
  "Saúde Coletiva": 860,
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
    "label": "HOB 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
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
    "label": "HABM 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 80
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
    "label": "HOS-BOS 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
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
    "label": "SILVESTRE 2026",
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
    "label": "VIDA 2026",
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
    "key": "HOB",
    "label": "HOB",
    "kind": "Residência",
    "years": "2025",
    "count": 100
  },
  {
    "key": "HOS-BOS",
    "label": "HOS-BOS",
    "kind": "Residência",
    "years": "2025–2027",
    "count": 300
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
    "key": "HABM",
    "label": "HABM",
    "kind": "Residência",
    "years": "2026",
    "count": 80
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
    "key": "SILVESTRE",
    "label": "SILVESTRE",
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
    "key": "VIDA",
    "label": "VIDA",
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
  "Cirurgia|HOS-BOS": 61,
  "Clínica Médica|HOS-BOS": 59,
  "Ginecologia e Obstetrícia|HOS-BOS": 60,
  "Pediatria|HOS-BOS": 61,
  "Saúde Coletiva|HOS-BOS": 59,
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
  "Ginecologia e Obstetrícia|HNMD": 20,
  "Clínica Médica|HOB": 20,
  "Pediatria|HOB": 20,
  "Cirurgia|HOB": 20,
  "Ginecologia e Obstetrícia|HOB": 21,
  "Saúde Coletiva|HOB": 19,
  "Clínica Médica|SILVESTRE": 20,
  "Cirurgia|SILVESTRE": 20,
  "Pediatria|SILVESTRE": 20,
  "Ginecologia e Obstetrícia|SILVESTRE": 20,
  "Saúde Coletiva|SILVESTRE": 20,
  "Clínica Médica|VIDA": 22,
  "Cirurgia|VIDA": 6,
  "Saúde Coletiva|VIDA": 7,
  "Ginecologia e Obstetrícia|VIDA": 13,
  "Pediatria|VIDA": 12,
  "Clínica Médica|HABM": 16,
  "Cirurgia|HABM": 19,
  "Pediatria|HABM": 16,
  "Ginecologia e Obstetrícia|HABM": 16,
  "Saúde Coletiva|HABM": 13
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
    "id": "tp2019-52",
    "topography": "1.3",
    "topic": "Laringite",
    "module": "Pediatria",
    "text": "Menino, 1 ano e 6 meses, atendido no Pronto-Socorro, apresentando há dois dias disfonia, tosse seca de padrão irritativo, com aumento progressivo de intensidade e frequência, e temperatura corpórea subfebril. Exame físico: bom estado geral com presença de coriza hialina, estridor, taquidispneia, com retração intercostal e subdiafragmática, ausculta pulmonar sem alterações.\n\nO diagnóstico e conduta são:",
    "options": [
      "(A) Faringo-tonsilite; antibioticoterapia, hidratação, inalação com vasoconstritor e corticoterapia.",
      "(B) Rinossinusite; hidratação e aspiração de secreções em vias aéreas superiores.",
      "(C) Epiglotite; antibioticoterapia, corticoterapia, hidratação e aspiração de secreções em vias aéreas superiores.",
      "(D) Laringite aguda; hidratação, inalação com vasoconstritor e corticoterapia."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente com quadro gradual de rouquidão, tosse ladrante e estridor, febre baixa, coriza e bom estado geral: laringotraqueíte viral aguda (crupe).\n\nO tratamento inclui corticoide (dexametasona) e, nos casos com estridor em repouso ou desconforto, nebulização com adrenalina.",
    "commentary": "A epiglotite tem início súbito, toxemia, febre alta e sialorreia. Faringotonsilite e rinossinusite não causam estridor e disfonia.",
    "reference": "Pediatria – Diagnóstico e Tratamento. Morais, MB; Campos, SO; Hilario, MOE. FAP/UNIFESP Editora Manole, 2013. 1839p.",
    "tags": [
      "pediatria",
      "crupe",
      "via aérea"
    ]
  },
  {
    "id": "tp2026-36",
    "topography": "2.1",
    "topic": "Insuficiência respiratória",
    "module": "Clínica Médica",
    "text": "Homem de 62 anos, tabagista, com DPOC, chega ao pronto atendimento com dispneia, sonolência, FR 10irpm e uso de musculatura acessória. Gasometria: pH 7,28; PaCO₂ 62mmHg; PaO₂ 58mmHg. Após oxigênio suplementar, mantém rebaixamento do nível de consciência. Qual a melhor conduta inicial?",
    "options": [
      "(A) Indicar intubação orotraqueal e ventilação mecânica invasiva.",
      "(B) Iniciar ventilação mecânica não invasiva.",
      "(C) Manter apenas oxigenoterapia de baixo fluxo e reavaliar em 6 horas.",
      "(D) Instalar catéter nasal de alto fluxo."
    ],
    "correctAnswer": 0,
    "explanation": "O rebaixamento do nível de consciência e incapacidade de proteger vias aéreas associados à acidose respiratória severa em paciente com insuficiência respiratória hipercápnica por DPOC determinam indicação imediata de intubação orotraqueal (IOT) e ventilação mecânica invasiva.",
    "commentary": "Comentários sobre a resposta correta:\n(A) O paciente apresenta insuficiência respiratória hipercápnica descompensada (PaCO₂ 62 mmHg e pH 7,28) e sinais francos de fadiga respiratória severa associados a rebaixamento persistente do nível de consciência (sonolência). A incapacidade de proteger vias aéreas e cooperar contraindica formalmente a ventilação não invasiva (VNI), impondo a necessidade imediata de via aérea avançada (IOT) e ventilação mecânica invasiva.\n\nComentários sobre os distratores:\n(B) A ventilação mecânica não invasiva (VNI) é a escolha padrão ouro na DPOC exacerbada hipercápnica, porém sua contraindicação formal é o rebaixamento persistente da consciência pelo alto risco de broncoaspiração de secreções e insucesso ventilatório.\n(C, D) Apenas manter oxigênio (seja por baixo fluxo ou cateter de alto fluxo) sem suporte mecânico pressórico ventilatório ativo em paciente com hipoventilação alveolar (FR 10 rpm) agravará a narcose por CO₂ e poderá culminar em parada respiratória.",
    "reference": "Lagina M, Valley TS. Diagnosis and Management of Acute Respiratory Failure. Critical Care Clinics. 2024. | Munshi L, Mancebo J, Brochard LJ. Noninvasive Respiratory Support for Adults with Acute Respiratory Failure. N Engl J Med. 2022.",
    "tags": [
      "pneumologia",
      "emergência"
    ]
  },
  {
    "id": "tp2025-80",
    "module": "Cirurgia",
    "text": "Lactente, sexo masculino, primogênito, com 20 dias de vida, é levado ao pronto atendimento infantil devido a episódios frequentes de vômitos não biliosos, em jato, ocorrendo logo após as mamadas. A mãe refere que a criança permanece irritada e chorosa após os episódios, retornando ao seio materno a cada hora. Ao exame físico, notam-se hiperperistalse gástrica e massa palpável no quadrante superior direito do abdome. O diagnóstico mais provável é:",
    "options": [
      "(A) Atresia de esôfago",
      "(B) Refluxo gastroesofágico",
      "(C) Atresia duodenal",
      "(D) Estenose hipertrófica do piloro"
    ],
    "correctAnswer": 3,
    "explanation": "A tríade clássica de vômitos gástricos frequentes (em jato não bilioso), ondas de peristaltismo estomacal visíveis e palpação de oliva pilórica em lactente de poucas semanas é diagnóstica de Estenose Hipertrófica do Piloro.",
    "commentary": "A Estenose Hipertrófica do Piloro (EHP) é uma desordem de obstrução esvaziadora gástrica na infância (com predileção por primogênitos do sexo masculino na 2ª à 6ª semana). A clínica reside sob a expressão clássica de vômitos repetitivos profusos (não biliosos pela barreira pilórica pré-duodenal) e palpação da glândula pilórica hipertrofiada (\"oliva pilórica\") no epigástrio. O tratamento baseia-se na estabilização de distúrbio metabólico (alcalose hipoclorêmica e hipopotassêmica) seguido de cirurgia (piloromiotomia de Fredet-Ramstedt).",
    "reference": "Tratado de pediatria / organização Sociedade Brasileira de Pediatria. - 6. ed. - Barueri [SP] : Manole, 2025.",
    "tags": [
      "cirurgia pediátrica",
      "neonatologia"
    ]
  },
  {
    "id": "tp2022-84",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente de 15 anos busca contracepção hormonal. Qual a orientação correta sobre autonomia e métodos?",
    "options": [
      "(A) A escolha é de responsabilidade exclusiva do médico prescritor.",
      "(B) Uso hormonal interfere no amadurecimento do eixo gonadal.",
      "(C) DIUs e SIUs são contraindicados nesta idade.",
      "(D) Pode ser atendida sem responsável e tem direito ao sigilo e escolha informada."
    ],
    "correctAnswer": 3,
    "explanation": "A adolescente de 15 anos tem direito a ser atendida sozinha, com privacidade e sigilo, inclusive para receber orientação e prescrição de anticoncepção. O sigilo só é quebrado em situações de risco à vida ou à saúde dela ou de terceiros, como violência ou abuso. Para o exame ginecológico, se ela concordar, basta a presença de um auxiliar ou acompanhante de sala, sem precisar do responsável.\n\nA escolha do método é compartilhada: o médico apresenta as opções seguras para a idade (todas são, inclusive os métodos de longa duração), e ela decide de forma informada. Vale reforçar o uso do preservativo junto com o método hormonal, para prevenir infecções sexualmente transmissíveis (dupla proteção).",
    "commentary": "Escolha exclusiva do médico (A): contraria a autonomia e a decisão compartilhada; impor um método reduz a adesão e o vínculo.\n\nHormônio interfere no amadurecimento do eixo gonadal (B): não há essa interferência; os métodos hormonais são seguros após a menarca, e só o preservativo é pouco eficaz para evitar gravidez.\n\nDIU e SIU contraindicados nesta idade (C): os LARCs, métodos de longa ação e reversíveis (DIU de cobre, SIU de levonorgestrel e implante) são considerados de primeira linha para adolescentes, inclusive nulíparas, pela alta eficácia.",
    "tip": "Adolescente: atendimento sem responsável, com sigilo e escolha informada; LARC é ótima opção e preservativo sempre junto.",
    "reference": "Manual SOGESP de Assistência Ginecológica a Adolescentes, 2021.",
    "tags": [
      "ginecologia infanto-puberal",
      "ética"
    ]
  },
  {
    "id": "tp2024-104",
    "topography": "15",
    "topic": "Saúde do idoso",
    "module": "Saúde Coletiva",
    "text": "Sobre o instrumento de avaliação multidimensional do idoso na Atenção Primária, assinale a alternativa CORRETA:",
    "options": [
      "A dimensão psicossocial avalia exclusivamente a funcionalidade para o trabalho.",
      "Testes de visão e audição são restritos à atenção secundária (especialista).",
      "A saúde mental deve ser avaliada por psiquiatra, não pelo clínico da APS.",
      "Resume-se à checagem de funções-chave (visão, audição, cognição, mobilidade) que podem estar alteradas."
    ],
    "correctAnswer": 3,
    "explanation": "A avaliação multidimensional do idoso na Atenção Primária é um instrumento breve, aplicado na própria consulta e de forma oportunística, que complementa a anamnese e o exame físico. Ela verifica um conjunto pequeno de funções-chave que costumam estar alteradas no idoso e que passam despercebidas na consulta habitual.\n\nEntram na checagem a acuidade visual e auditiva, a força e a mobilidade de braços e pernas, a cognição, o humor, os riscos de queda no domicílio, as atividades básicas e instrumentais da vida diária, a continência urinária, o emagrecimento e a rede de apoio social. Encontrar alterações aumenta a detecção dos problemas que mais afetam a qualidade de vida e orienta a conduta e os encaminhamentos.",
    "commentary": "Dimensão psicossocial focada no trabalho (A): a funcionalidade é avaliada na dimensão funcional (atividades da vida diária); a psicossocial abrange fatores sociais, culturais e a saúde mental.\n\nVisão, audição e quedas na atenção secundária (B): esses testes são simples e fazem parte da avaliação na própria APS; só os casos alterados são encaminhados.\n\nSaúde mental exclusiva do especialista (C): o rastreio de cognição e de humor está dentro da avaliação multidimensional e é feito pelo médico da APS.",
    "tip": "Avaliação multidimensional do idoso: checagem rápida, na APS, de funções que ninguém pergunta (visão, audição, cognição, humor, quedas, AVD).",
    "reference": "Ministério da Saúde. Nota técnica 01/2019 – Esclarecimento aos gestores sobre a avaliação multidimensional do idoso. Disponível em: https://atencaobasica.saude.rs.gov.br/upload/arquivos/201904/ 25085725-nt-01-avaliacao-multi.pdf; GUSSO, Gustavo; LOPES, José M C.; DIAS, Lêda C. Tratado de medicina de família e comunidade - 2 volumes: princípios, formação e prática. Grupo A, 2019., Capítulo 89",
    "tags": [
      "geriatria",
      "APS",
      "saúde do idoso"
    ]
  },
  {
    "id": "tp2026-108",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Após identificar alta mortalidade materna em um bairro de extrema pobreza, o gestor municipal alocou equipes extras de saúde da família exclusivamente para esse local. Simultaneamente, pactuou com as prefeituras das cidades vizinhas a criação de um consórcio para garantir leitos de UTI neonatal no município polo da região. As duas ações tomadas pelo gestor representam, respectivamente, um princípio doutrinário e um organizativo do SUS. São eles:",
    "options": [
      "(A) Longitudinalidade e descentralização.",
      "(B) Integralidade e hierarquização.",
      "(C) Universalidade e participação social.",
      "(D) Equidade e regionalização."
    ],
    "correctAnswer": 3,
    "explanation": "Os princípios doutrinários do SUS são universalidade, integralidade e equidade; as diretrizes organizativas incluem descentralização, regionalização, hierarquização e participação social.\n\nColocar equipes extras só no bairro mais pobre, onde a mortalidade materna é maior, é equidade: tratar de forma desigual os desiguais, dando mais a quem tem mais necessidade. Pactuar com municípios vizinhos um consórcio para garantir leitos de UTI neonatal na cidade-polo é regionalização: articular os serviços de uma região de saúde para que todos tenham acesso a recursos de maior complexidade que um município sozinho não teria.",
    "commentary": "Longitudinalidade e descentralização (A): longitudinalidade é atributo da Atenção Primária, não princípio doutrinário do SUS; descentralização é a transferência de responsabilidades para estados e municípios, não o acordo entre municípios.\n\nIntegralidade e hierarquização (B): integralidade é ver a pessoa como um todo e articular prevenção, cura e reabilitação; a hierarquização organiza níveis de complexidade, mas o centro da ação descrita é o pacto regional entre municípios.\n\nUniversalidade e participação social (C): universalidade é acesso de todos, sem distinção, e a ação priorizou um grupo; participação social é o controle da comunidade nos conselhos e conferências, sem relação com o consórcio.",
    "tip": "Doutrinários: universalidade, integralidade, equidade. Priorizar o mais pobre = equidade; consórcio entre municípios = regionalização.",
    "reference": "FALK, J. W.; ROSA, R. S. O Sistema de Saúde no Brasil; Lei nº 8.080/1990.",
    "tags": [
      "SUS",
      "diretrizes do SUS",
      "princípios do SUS"
    ]
  },
  {
    "id": "tp2019-5",
    "topography": "2.2",
    "topic": "Valvopatias",
    "module": "Ciências Básicas",
    "text": "Homem, 40 anos, com antecedente de febre reumática, queixa-se de falta de ar e fraqueza aos esforços. Exame físico: sopro sistólico no 2º espaço intercostal paraesternal direito.\n\nCorrelacionando as queixas, a ausculta e a morfologia cardíaca, provavelmente o paciente é portador de:",
    "options": [
      "(A) Insuficiência mitral",
      "(B) Estenose aórtica",
      "(C) Insuficiência aórtica",
      "(D) Estenose mitral"
    ],
    "correctAnswer": 1,
    "explanation": "O 2º espaço intercostal paraesternal direito é o foco aórtico. Um sopro sistólico nesse foco indica fluxo turbulento pela valva aórtica durante a ejeção, isto é, estenose aórtica — compatível com a sequela reumática e os sintomas de baixo débito aos esforços.",
    "commentary": "A insuficiência aórtica produz sopro diastólico. A estenose mitral, sopro diastólico no foco mitral. A insuficiência mitral, sopro sistólico no foco mitral (ápice), irradiado para a axila.",
    "reference": "BICKLEY, LS. Propedêutica Médica. 11ª. Ed, Guanabara Koogan, Rio de Janeiro, 2015.",
    "tags": [
      "semiologia",
      "cardiologia",
      "valvopatias"
    ]
  },
  {
    "id": "enamed-2026-70",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Em reunião de equipe de saúde da família, discute-se o caso de uma idosa diabética, com locomoção reduzida, que apresenta episódios de hipoglicemia por dificuldade de compreensão do esquema de uso da insulina. A paciente tem 8 filhos, porém reside com apenas uma filha, que trabalha fora o dia todo.\n\nQual ação inicial a equipe deve desenvolver nesse caso?",
    "options": [
      "(A) Realizar aplicação diária da insulina, na unidade de saúde.",
      "(B) Solicitar vaga em instituição de longa permanência.",
      "(C) Realizar a articulação do cuidado com a comunidade.",
      "(D) Substituir a insulina por hipoglicemiante oral."
    ],
    "correctAnswer": 2,
    "explanation": "O problema central é de cuidado e suporte: a idosa tem limitação de locomoção e de compreensão do esquema terapêutico e passa o dia sozinha, embora tenha 8 filhos.\n\nA ação inicial é articular o cuidado com a família e a comunidade — vizinhos, outros filhos, cuidadores, rede de apoio —, com apoio dos agentes comunitários, para garantir a administração correta da insulina.",
    "commentary": "Aplicação diária na UBS é inviável por limitação de locomoção. Institucionalizar não é a primeira opção. Trocar a insulina por hipoglicemiante oral não resolve a falta de suporte e pode descompensar o diabetes. (Gabarito preliminar do INEP.)",
    "reference": "Ministério da Saúde. Caderno de Atenção Básica nº 19 — Envelhecimento e saúde da pessoa idosa",
    "tags": [
      "saúde coletiva",
      "geriatria",
      "atenção primária"
    ]
  },
  {
    "id": "hosbos2027-11",
    "topography": "1.5",
    "topic": "Câncer de tireoide",
    "module": "Cirurgia",
    "text": "Homem de 36 anos apresenta carcinoma medular da tireoide, hiperparatireoidismo primário e feocromocitoma, associados a uma variante patogênica germinativa no gene RET.\n\nEsse quadro é característico de qual síndrome genética?",
    "options": [
      "(A) Neoplasia Endócrina Múltipla tipo 1 (NEM 1).",
      "(B) Carcinoma medular da tireoide familiar isolado.",
      "(C) Neoplasia Endócrina Múltipla tipo 2B (NEM 2B).",
      "(D) Síndrome de von Hippel-Lindau.",
      "(E) Neoplasia Endócrina Múltipla tipo 2A (NEM 2A)."
    ],
    "correctAnswer": 4,
    "explanation": "Carcinoma medular de tireoide, feocromocitoma e hiperparatireoidismo primário com mutação germinativa no proto-oncogene RET formam a Neoplasia Endócrina Múltipla tipo 2A (síndrome de Sipple).\n\nA NEM 2B também tem carcinoma medular e feocromocitoma, mas não hiperparatireoidismo, e apresenta neuromas de mucosa e hábito marfanoide.",
    "commentary": "NEM 1 (A): hiperparatireoidismo, tumores hipofisários e pancreáticos (gene MEN1); não tem carcinoma medular nem relação com RET.\n\nCMT familiar isolado (B): hoje considerado variante da NEM 2A, mas por definição sem feocromocitoma nem hiperparatireoidismo.\n\nNEM 2B (C): não cursa com hiperparatireoidismo; tem neuromas mucosos e hábito marfanoide.\n\nVon Hippel-Lindau (D): feocromocitoma, hemangioblastomas, carcinoma renal de células claras; gene VHL.",
    "reference": "ATA Revised Guidelines for Medullary Thyroid Carcinoma (2015)",
    "tags": [
      "cirurgia de cabeça e pescoço",
      "NEM 2A",
      "carcinoma medular de tireoide",
      "RET"
    ]
  },
  {
    "id": "hosbos2025-59",
    "topography": "6.1",
    "topic": "Vasculites",
    "module": "Ginecologia e Obstetrícia",
    "text": "E.N.F., 27 anos de idade, vem ao pronto-socorro ginecológico queixando-se de úlcera genital dolorosa em lábio menor de cerca de 1 cm, sem padrão vesiculoso. Refere úlceras aftosas recorrentes no último ano, além de diagnóstico prévio de uveíte. De acordo com o caso clínico, assinale a alternativa que apresenta o provável diagnóstico",
    "options": [
      "(A) Cancro mole.",
      "(B) Donovanose.",
      "(C) Sífilis primária.",
      "(D) Úlcera de Lipschütz.",
      "(E) Doença de Behçet."
    ],
    "correctAnswer": 4,
    "explanation": "Úlcera genital dolorosa, aftas orais recorrentes e uveíte compõem a doença de Behçet, uma vasculite de vasos de calibre variável. Os critérios internacionais (ICBD) pontuam aftas orais, úlceras genitais e lesões oculares, além de lesões cutâneas, neurológicas, vasculares e patergia.",
    "commentary": "Cancro mole (A): úlceras múltiplas, dolorosas, com fundo purulento e linfonodo que fistuliza; sem aftas nem uveíte.\n\nDonovanose (B): úlcera indolor, crônica, vermelho-viva, que sangra fácil.\n\nSífilis primária (C): cancro duro, único e INDOLOR.\n\nÚlcera de Lipschütz (D): úlcera aguda em adolescentes, geralmente após infecção viral (EBV), sem recorrência nem uveíte.",
    "reference": "International Criteria for Behçet's Disease (ICBD, 2014) / EULAR recommendations for Behçet's syndrome (2018)",
    "tags": [
      "doença de Behçet",
      "úlcera genital",
      "uveíte",
      "vasculites"
    ]
  },
  {
    "id": "hiae2025-7",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Paciente, 59 anos, hipertenso, sedentário, obeso, em uso de enalapril 20 mg 12/12 horas, anlodipino 10 mg/dia, clortalidona 25 mg/dia, espironolactona 25 mg/dia e carvedilol 25 mg 12/12 horas. Apesar de ser aderente às medicações em uso, mantém pressão não controlada, com aferições acima de 140/90 mmHg. Com base no caso clínico, assinale a alternativa correta em relação ao manejo ambulatorial desse paciente.",
    "options": [
      "(A) Substituir a clortalidona por hidroclorotiazida, pois é o diurético de escolha em hipertensão resistente.",
      "(B) Associar diurético de alça, como a furosemida e encaminhar ao cardiologista.",
      "(C) Suspender a espironolactona pela falha terapêutica e associar hidralazina 50 mg 8/8 horas.",
      "(D) Solicitar exames para investigação de causas secundárias de hipertensão e associar clonidina."
    ],
    "correctAnswer": 3,
    "explanation": "Pressão não controlada com 5 classes em dose plena, incluindo diurético tiazídico-like e espironolactona, com boa adesão: hipertensão resistente (refratária). Deve-se investigar causas secundárias (hiperaldosteronismo, apneia do sono, doença renal, estenose de artéria renal) e associar outro fármaco, como clonidina (ou hidralazina, já que o betabloqueador está em uso).",
    "commentary": "Trocar por hidroclorotiazida (A): a clortalidona é mais potente e de ação mais longa; é o tiazídico preferido.\n\nDiurético de alça (B): só na doença renal crônica avançada (TFG < 30) ou na congestão.\n\nSuspender espironolactona (C): ela é o quarto fármaco mais eficaz na hipertensão resistente (estudo PATHWAY-2).",
    "reference": "Diretriz Brasileira de Hipertensão Arterial (2020/2025)",
    "tags": [
      "cardiologia",
      "hipertensão resistente",
      "hipertensão secundária",
      "clonidina"
    ],
    "tip": "Hipertensão resistente: confirme adesão e MAPA, investigue causa secundária e use espironolactona."
  },
  {
    "id": "sespe2026-3",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Mulher de 70 anos, diabética tipo 2, com infarto prévio há 2 anos, usa metformina 1000 mg/dia. Está assintomática, com HbA1c de 7,5%, TFG de 68 mL/min/1,73 m², LDL de 72 mg/dL, pressão bem controlada e IMC de 29 kg/m².\n\nSegundo as Diretrizes da SBD 2025, qual é a melhor estratégia para otimizar o controle metabólico e reduzir o risco cardiovascular?",
    "options": [
      "Aumentar metformina para 2000 mg/dia.",
      "Introduzir sulfonilureia.",
      "Associar insulina basal de ação prolongada.",
      "Adicionar inibidor de DPP-4.",
      "Adicionar agonista do receptor de GLP-1 com benefício cardiovascular comprovado."
    ],
    "correctAnswer": 4,
    "explanation": "Diabética tipo 2 com doença cardiovascular aterosclerótica estabelecida (IAM prévio) e HbA1c acima da meta. Pela SBD 2025, nesse perfil deve-se associar à metformina um fármaco com benefício cardiovascular comprovado — agonista do receptor de GLP-1 ou inibidor de SGLT2 —, independentemente da HbA1c. O GLP-1 também ajuda no peso (IMC 29).",
    "commentary": "Aumentar a metformina (A): melhora a glicemia, mas não traz a proteção cardiovascular adicional indicada para quem já teve infarto.\n\nSulfonilureia (B): risco de hipoglicemia e ganho de peso, sem benefício cardiovascular.\n\nInsulina basal (C): desnecessária com HbA1c de 7,5% e sem benefício cardiovascular.\n\nInibidor de DPP-4 (D): é neutro do ponto de vista cardiovascular.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes 2025 / ADA Standards of Care 2025",
    "tags": [
      "endocrinologia",
      "diabetes tipo 2",
      "agonistas de GLP-1",
      "risco cardiovascular"
    ],
    "tip": "DM2 com doença cardiovascular: GLP-1 ou SGLT2 com benefício comprovado, qualquer que seja a HbA1c."
  },
  {
    "id": "hpp2026-51",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Pediatria",
    "text": "Qual das alternativas abaixo não é necessário profilaxia pós abuso sexual na infância?",
    "options": [
      "Candidíase",
      "Trichomoníase",
      "Cervicite por Chlamydia trachomatis",
      "Sífilis"
    ],
    "correctAnswer": 0,
    "explanation": "Após violência sexual, a profilaxia antibiótica cobre as IST bacterianas e parasitárias mais comuns: sífilis (penicilina benzatina), gonorreia e clamídia (ceftriaxona + azitromicina) e tricomoníase (metronidazol), além da profilaxia do HIV e da hepatite B quando indicadas.\n\nA candidíase não é IST e não entra na profilaxia pós-exposição.",
    "commentary": "Tricomoníase (B): faz parte da profilaxia (metronidazol).\n\nClamídia (C): coberta pela azitromicina.\n\nSífilis (D): coberta pela penicilina benzatina.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022) / Norma técnica de atenção à violência sexual",
    "tags": [
      "violência sexual",
      "profilaxia pós-exposição",
      "infecções sexualmente transmissíveis",
      "maus-tratos infantis"
    ],
    "tip": "Profilaxia pós-violência sexual: sífilis, gonorreia, clamídia, tricomoníase (+ HIV e hepatite B)."
  },
  {
    "id": "famema2025-28",
    "module": "Cirurgia",
    "text": "Uma mulher de 45 anos apresenta dor moderada e persistente no quadrante superior direito há algumas semanas, e o ultrassom abdominal diagnostica um hemangioma hepático periférico de 12,0 cm, com restante do fígado e vias biliares sem alterações.\n\nA abordagem mais indicada para a paciente deverá ser:",
    "options": [
      "ressecção hepática.",
      "embolização arterial.",
      "terapia com radiofrequência.",
      "transplante hepático."
    ],
    "correctAnswer": 0,
    "explanation": "O hemangioma é o tumor hepático benigno mais comum e, em geral, só se acompanha. A intervenção é indicada quando há sintomas atribuíveis à lesão, crescimento importante, complicações (sangramento, síndrome de Kasabach-Merritt) ou dúvida diagnóstica.\n\nA paciente tem hemangioma gigante (12 cm), periférico, com dor persistente no hipocôndrio direito: tem indicação de tratamento, e o padrão é a ressecção cirúrgica (enucleação ou hepatectomia), facilitada pela localização periférica.",
    "commentary": "Embolização arterial (B): pode reduzir a lesão ou controlar sangramento antes da cirurgia, mas o efeito é temporário; não é o tratamento definitivo.\n\nRadiofrequência (C): opção para lesões menores; em 12 cm é pouco eficaz e mais arriscada.\n\nTransplante hepático (D): reservado a casos excepcionais, com lesões irressecáveis que acometem todo o fígado.",
    "tip": "Hemangioma hepático: só acompanhar. Opera se sintomático, crescendo, complicado ou dúvida diagnóstica.",
    "reference": "Marrero JA et al. ACG Clinical Guideline: The Diagnosis and Management of Focal Liver Lesions. Am J Gastroenterol, 2014. EASL Clinical Practice Guidelines on the management of benign liver tumours. J Hepatol, 2016.",
    "tags": [
      "hemangioma hepático",
      "tumores hepáticos benignos",
      "ressecção hepática"
    ]
  },
  {
    "id": "famema2026-95",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Clínica Médica",
    "text": "Considerando-se os quadros de hiperglicemia, assinale a alternativa correta.",
    "options": [
      "A bomba de infusão de insulina pode ser desligada no momento em que o valor do aníon gap esteja ≤ 11.",
      "Insulinoterapia pode ser iniciada uma vez que o valor do potássio esteja entre 3.3 e 3.1 mEq/L.",
      "Estado hiperosmolar representa menos do que 1% das internações por diabetes melito.",
      "Cetoacidose diabética é definida por: glicemia > 250 mg/dL, pH > 7.3 e cetonemia positiva."
    ],
    "correctAnswer": 0,
    "explanation": "A cetoacidose está resolvida quando a acidose e a cetose se corrigem: ânion gap ≤ 12 mEq/L (o valor de 11 cumpre), pH > 7,3 e bicarbonato ≥ 15–18 mEq/L (e, na diretriz de 2024, cetonemia < 0,6 mmol/L), com o paciente conseguindo comer. Nesse momento a infusão de insulina EV pode ser desligada, desde que a insulina subcutânea (basal) seja aplicada 1 a 2 horas antes, para evitar rebote da cetose.",
    "commentary": "Insulina com potássio entre 3,1 e 3,3 (B): a insulina só é iniciada com potássio ≥ 3,3 mEq/L; abaixo disso, repõe-se primeiro o potássio.\n\nEstado hiperosmolar < 1% das internações (C): a banca considerou o valor impreciso (estima-se cerca de 1%); a A é a afirmação mais correta.\n\nCAD com pH > 7,3 (D): o critério é pH < 7,3 (acidose); pH acima disso exclui CAD.",
    "tip": "Resolução da CAD: AG ≤ 12, pH > 7,3, HCO₃ ≥ 15–18. Insulina SC 1–2 h antes de desligar a bomba.",
    "reference": "Umpierrez GE et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report. Diabetes Care, 2024. Sociedade Brasileira de Diabetes. Diretriz 2024 – Crises hiperglicêmicas.",
    "tags": [
      "cetoacidose diabética",
      "ânion gap",
      "insulinoterapia"
    ]
  },
  {
    "id": "hsrc2026-12",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Pediatria",
    "text": "Uma adolescente de 13 anos de idade apresenta dor abdominal recorrente há quatro meses, associada à perda ponderal e febre. Nesse caso, a conduta inicial mais apropriada é",
    "options": [
      "Considerar distúrbio funcional e iniciar suporte psicológico.",
      "Conversar com os familiares e evitar exames complementares.",
      "Solicitar exames para investigação de causa orgânica.",
      "Iniciar dieta pobre em FODMAPs.",
      "Iniciar tratamento empírico com probióticos."
    ],
    "correctAnswer": 2,
    "explanation": "Dor abdominal recorrente em adolescente associada a perda de peso e febre: esses são sinais de alarme que sugerem causa orgânica (doença inflamatória intestinal, infecções, tuberculose, neoplasias) e afastam a hipótese de distúrbio funcional.\n\nA conduta inicial é investigar com exames (hemograma, provas inflamatórias, calprotectina fecal, parasitológico, imagem e, conforme o caso, endoscopia).",
    "commentary": "Distúrbio funcional e suporte psicológico (A): só pode ser considerado na ausência de sinais de alarme.\n\nEvitar exames (B): com sinais de alarme, os exames são obrigatórios.\n\nDieta pobre em FODMAPs (D): estratégia para síndrome do intestino irritável, após excluir causas orgânicas.\n\nProbióticos empíricos (E): não tratam nem esclarecem um quadro com sinais de alarme.",
    "reference": "SBP — Dor abdominal crônica na infância / Critérios de Roma IV",
    "tags": [
      "dor abdominal recorrente",
      "sinais de alarme",
      "doença inflamatória intestinal"
    ],
    "tip": "Dor abdominal + perda de peso ou febre = sinal de alarme. Investigue causa orgânica."
  },
  {
    "id": "amrigs2025-22",
    "module": "Cirurgia",
    "text": "A doença de Crohn é caracterizada por um processo inflamatório que compromete o intestino e pode causar dor abdominal, diarreia e perda de peso. Sobre a doença de Crohn, assinale a alternativa correta.",
    "options": [
      "O processo inflamatório limita-se à mucosa da parede intestinal.",
      "A etiologia está sempre associada a agentes infecciosos.",
      "Todas as camadas da parede intestinal são comprometidas pela inflamação.",
      "Compromete unicamente o íleo terminal."
    ],
    "correctAnswer": 2,
    "explanation": "A doença de Crohn causa inflamação transmural — acomete todas as camadas da parede intestinal. Isso explica suas complicações típicas: fístulas, abscessos e estenoses. Pode acometer qualquer segmento, da boca ao ânus, de forma salteada; o íleo terminal é a localização mais frequente.",
    "commentary": "Limitada à mucosa (A): isso descreve a retocolite ulcerativa.\n\nSempre associada a infecção (B): a etiologia é multifatorial (genética, microbiota, imunidade, ambiente); não há agente infeccioso definido.\n\nApenas íleo terminal (D): é o local mais comum, mas não o único; cólon, jejuno, região perianal e trato digestivo alto também podem ser acometidos.",
    "reference": "Consenso Brasileiro de Doença Inflamatória Intestinal (GEDIIB) / Sabiston",
    "tags": [
      "doença de Crohn",
      "doença inflamatória intestinal",
      "inflamação transmural"
    ],
    "tip": "Crohn: transmural e salteado; RCU: mucosa e contínua a partir do reto."
  },
  {
    "id": "amrigs2026-71",
    "module": "Pediatria",
    "text": "Adolescente, 13 anos, ingeriu uma cartela de 20 comprimidos de diazepam. Chega à emergência desacordado, eupneico, hipotenso e com escala de coma de Glasgow de 6. A conduta mais efetiva nesse momento, no que diz respeito à resolução do coma, é:",
    "options": [
      "Proceder à intubação orotraqueal.",
      "Administrar solução salina hipertônica intravenosa.",
      "Administrar flumazenil intravenoso.",
      "Administrar naloxone intravenoso."
    ],
    "correctAnswer": 2,
    "explanation": "A pergunta é sobre a medida mais efetiva para RESOLVER o coma por benzodiazepínico: o flumazenil, antagonista competitivo do receptor benzodiazepínico, reverte a sedação.",
    "commentary": "Intubação (A): protege a via aérea, mas não resolve o coma; o paciente está eupneico.\n\nSalina hipertônica (B): é para hipertensão intracraniana ou hiponatremia grave.\n\nNaloxona (D): antagonista opioide, sem efeito sobre benzodiazepínicos.",
    "reference": "SBP — Intoxicações agudas na infância / Goldfrank's Toxicologic Emergencies",
    "tags": [
      "intoxicação por benzodiazepínicos",
      "flumazenil",
      "antídotos",
      "toxicologia"
    ],
    "tip": "Benzodiazepínico: flumazenil. Opioide: naloxona.",
    "alert": "Gabarito discutível: o flumazenil reverte o coma por benzodiazepínico, mas pode precipitar convulsões (uso crônico, coingestão de tricíclicos) e, na prática, muitos priorizam suporte e via aérea (Glasgow 6). A banca manteve C porque a pergunta é sobre a resolução do coma."
  },
  {
    "id": "cerman2026-9",
    "topography": "12",
    "topic": "Síndrome da fragilidade",
    "module": "Clínica Médica",
    "text": "Qual das seguintes condições é considerada um componente fundamental do conceito de Fragilidade ou Síndrome da Fragilidade no idoso Critérios de Fried?",
    "options": [
      "(A) Depressão e Isolamento Social.",
      "(B) Incontinência Urinária e Constipação Intestinal.",
      "(C) Perda de Peso Não Intencional (≥4,5kg ou ≥5% no último ano).",
      "(D) Presença de Diabetes Mellitus e Hipertensão Arterial."
    ],
    "correctAnswer": 2,
    "explanation": "O fenótipo de fragilidade de Fried tem cinco critérios: perda de peso não intencional (≥ 4,5 kg ou ≥ 5% no último ano), exaustão autorreferida, fraqueza (força de preensão reduzida), lentidão da marcha e baixo nível de atividade física. Três ou mais critérios = frágil; um ou dois = pré-frágil.",
    "commentary": "Depressão e isolamento social (A): fazem parte de modelos multidimensionais de fragilidade, mas não do fenótipo de Fried.\n\nIncontinência e constipação (B): são síndromes geriátricas, não critérios de Fried.\n\nDiabetes e hipertensão (D): comorbidades não definem fragilidade.",
    "reference": "Fried LP et al. Frailty in older adults: evidence for a phenotype (J Gerontol, 2001)",
    "tags": [
      "síndrome da fragilidade",
      "critérios de Fried",
      "geriatria"
    ]
  },
  {
    "id": "enare2025-49",
    "module": "Pediatria",
    "text": "Uma adolescente com 11 anos é levada à emergência em pediatria por apresentar vômitos.\n\nReside com a avó, que informalmente assumiu a guarda e que frequentemente desvaloriza os genitores, pois a adolescente fora abandonada pela mãe por ser fruto de gestação não desejada e nunca teve contato com o pai. A avó está em tratamento de depressão, imputando seu sofrimento à adolescente.\n\nNesse caso, a notificação:",
    "options": [
      "deverá ser feita, pois existem fatos justificando a suspeita de violência",
      "somente será feita após a localização da mãe, que possui a guarda legal",
      "deve ser registrada após concordância de ambas as envolvidas no caso",
      "só poderá ser feita caso existam provas da violência contra a adolescente",
      "poderá ocorrer caso a adolescente manifeste o desejo de que haja denúncia"
    ],
    "correctAnswer": 0,
    "explanation": "Há elementos que configuram suspeita de violência psicológica e negligência contra a adolescente (abandono materno, desvalorização constante dos genitores, atribuição do sofrimento da avó à adolescente, guarda informal). Pelo ECA (art. 13) e pelas normas de vigilância, a suspeita ou confirmação de violência contra criança ou adolescente é de notificação compulsória ao Conselho Tutelar e no SINAN. A notificação não exige provas, autorização de responsáveis ou desejo da vítima.",
    "commentary": "Após localizar a mãe (B): a notificação não depende do responsável legal.\n\nCom concordância das envolvidas (C): a notificação é obrigatória e independe de autorização.\n\nSomente com provas (D): basta a suspeita.\n\nSe a adolescente desejar a denúncia (E): notificação não é denúncia policial, e não depende da vontade da vítima.\n\nGabarito oficial do ENARE 2025.",
    "reference": "Estatuto da Criança e do Adolescente (Lei 8.069/1990), arts. 13 e 245; Ministério da Saúde – Linha de cuidado para atenção integral à saúde de crianças, adolescentes e suas famílias em situação de violências",
    "tags": [
      "violência contra criança e adolescente",
      "notificação compulsória",
      "ECA",
      "violência psicológica"
    ],
    "tip": "Violência contra criança ou adolescente: suspeita já obriga a notificar."
  },
  {
    "id": "fubog2025-57",
    "module": "Cirurgia",
    "text": "Sobre a anatomia do reto e canal anal, é CORRETO afirmar:",
    "options": [
      "O esfíncter externo é composto por fibras lisas involuntárias",
      "A linha pectínea delimita a divisão entre o epitélio colunar simples proximal e o epitélio estratificado distal",
      "O epitélio colunar simples é encontrado distalmente à linha pectínea",
      "O plexo venoso superior é responsável pela drenagem sanguínea do canal anal"
    ],
    "correctAnswer": 1,
    "explanation": "A linha pectínea (denteada) marca a transição do epitélio colunar simples (glandular, de origem endodérmica) acima, para o epitélio escamoso estratificado (ectodérmico) abaixo, com mudança de inervação (visceral acima, somática e dolorosa abaixo), drenagem venosa e linfática.",
    "commentary": "Esfíncter externo com fibras lisas involuntárias (A): o esfíncter externo é estriado e voluntário; o interno é liso e involuntário.\n\nEpitélio colunar distal à linha pectínea (C): o colunar fica acima; abaixo há epitélio escamoso.\n\nPlexo venoso superior drenando o canal anal (D): o plexo hemorroidário superior drena para o sistema porta a porção acima da linha pectínea; o canal anal distal drena pelo plexo inferior para a cava.",
    "reference": "Netter – Atlas de Anatomia Humana; Sociedade Brasileira de Coloproctologia",
    "tags": [
      "anatomia do canal anal",
      "linha pectínea",
      "coloproctologia",
      "anatomia cirúrgica"
    ],
    "tip": "Acima da linha pectínea: colunar, indolor, drena para a porta. Abaixo: escamoso, doloroso, drena para a cava."
  },
  {
    "id": "viv2026-30",
    "module": "Pediatria",
    "text": "Criança de 8 anos apresenta cardite, poliartrite migratória e Coreia de Sydenham após faringite estreptocócica. A profilaxia secundária de escolha é:",
    "options": [
      "Penicilina G Benzatina intramuscular a cada 21 dias",
      "Amoxicilina oral diariamente",
      "Azitromicina oral semanalmente",
      "Eritromicina oral diariamente"
    ],
    "correctAnswer": 0,
    "explanation": "Febre reumática com cardite: a profilaxia secundária de escolha é penicilina G benzatina intramuscular a cada 21 dias (em geral 1.200.000 UI para ≥ 20 kg). A duração depende da cardite: sem cardite, até 21 anos ou 5 anos após o surto; cardite curada ou leve residual, até 25 anos ou 10 anos após o surto; lesão valvar moderada/grave, até 40 anos ou por toda a vida.",
    "commentary": "Amoxicilina oral diária (B) e azitromicina semanal (C): não são esquemas de profilaxia secundária recomendados.\n\nEritromicina oral diária (D): alternativa apenas para alérgicos à penicilina (assim como a sulfadiazina), com menor adesão e eficácia.",
    "reference": "Sociedade Brasileira de Cardiologia – Diretrizes Brasileiras para o Diagnóstico, Tratamento e Prevenção da Febre Reumática (2009)",
    "tags": [
      "febre reumática",
      "profilaxia secundária",
      "penicilina benzatina",
      "cardiologia pediátrica"
    ],
    "tip": "Profilaxia de febre reumática: benzatina a cada 21 dias."
  },
  {
    "id": "fmj2026-1",
    "module": "Cirurgia",
    "text": "Assinale a região que não é acometida pela hipertensão portal, decorrente da cirrose hepática.",
    "options": [
      "varizes de esôfago",
      "varizes gástricas",
      "plexo hemorroidário externo",
      "baço",
      "varizes retais"
    ],
    "correctAnswer": 2,
    "explanation": "A hipertensão portal abre colaterais portossistêmicas onde o sistema porta encontra o sistêmico: varizes esofágicas e gástricas (veia gástrica esquerda), varizes retais (veia retal superior × média/inferior), circulação colateral da parede abdominal (veias paraumbilicais) e esplenomegalia congestiva. O plexo hemorroidário externo, abaixo da linha pectínea, drena para o sistema cava (veias retais inferiores → pudendas internas) e não faz parte das varizes da hipertensão portal; hemorroidas não são mais frequentes no cirrótico.",
    "commentary": "Varizes de esôfago (A) e gástricas (B): são as colaterais mais importantes da hipertensão portal.\n\nBaço (D): a congestão causa esplenomegalia e hiperesplenismo.\n\nVarizes retais (E): são colaterais portossistêmicas verdadeiras, diferentes das hemorroidas.",
    "reference": "Baveno VII Consensus (2022); Sabiston – Tratado de Cirurgia",
    "tags": [
      "hipertensão portal",
      "cirrose",
      "varizes",
      "anatomia cirúrgica"
    ],
    "tip": "Hemorroida não é variz portal; varizes retais sim."
  },
  {
    "id": "hcpa2026-45",
    "module": "Cirurgia",
    "text": "Após check-up de rotina, paciente masculino, de 65 anos, assintomático, com história de tabagismo e hipertensão arterial, trouxe à consulta um eco doppler de carótidas e vertebrais, demonstrando espessamento parietal nas bifurcações carotídeas e fluxo reverso na artéria vertebral esquerda. À avaliação clínica do paciente, que achado, dentre os abaixo, é esperado?",
    "options": [
      "Sopro carotídeo à esquerda",
      "Redução dos pulsos periféricos no membro superior esquerdo",
      "Perda do pulso radial direito com abdução do membro superior ipsilateral e rotação cervical contralateral",
      "Pressão sistólica elevada no membro superior esquerdo em relação ao membro contralateral"
    ],
    "correctAnswer": 1,
    "explanation": "Fluxo reverso na artéria vertebral esquerda indica síndrome do roubo da subclávia: estenose ou oclusão da subclávia esquerda proximal à origem da vertebral, que passa a suprir o braço com fluxo retrógrado. Ao exame, esperam-se pulsos reduzidos e pressão sistólica menor (diferença > 15–20 mmHg) no membro superior esquerdo.",
    "commentary": "Sopro carotídeo à esquerda (A): pode ocorrer por aterosclerose, mas não é o achado específico do roubo da subclávia.\n\nPerda do pulso radial com manobra de abdução (C): é o teste de Adson, da síndrome do desfiladeiro torácico.\n\nPressão maior no membro esquerdo (D): a pressão é menor no lado da estenose.",
    "reference": "ESC 2024 Guidelines on Peripheral Arterial Diseases",
    "tags": [
      "síndrome do roubo da subclávia",
      "doença arterial periférica",
      "cirurgia vascular"
    ],
    "tip": "Fluxo reverso na vertebral = roubo da subclávia → braço desse lado com pulso e PA menores."
  },
  {
    "id": "hiae2026-6",
    "module": "Clínica Médica",
    "text": "Homem de 58 anos, com diabetes tipo 2 há 10 anos, apresenta pressão arterial de 150 × 92 mmHg na monitorização ambulatorial da pressão arterial (MAPA) de 24 horas. Não há história de doença cardiovascular. Função renal preservada (TFG > 60 mL/min/1,73 m²) e microalbuminúria positiva.\n\nQual a melhor conduta inicial, além de mudanças no estilo de vida, para o controle da hipertensão neste paciente?",
    "options": [
      "(A) Iniciar betabloqueador em monoterapia, pela proteção cardiovascular.",
      "(B) Iniciar diurético tiazídico em monoterapia, pela boa eficácia em idosos.",
      "(C) Iniciar um inibidor da ECA e um bloqueador de canal de cálcio.",
      "(D) Adiar o tratamento farmacológico e recomendar apenas mudanças no estilo de vida."
    ],
    "correctAnswer": 2,
    "explanation": "Hipertensão confirmada pela MAPA em diabético com albuminúria (lesão de órgão-alvo): alto risco cardiovascular. As diretrizes recomendam iniciar já com combinação de dois fármacos em dose fixa, de preferência incluindo um bloqueador do sistema renina-angiotensina (IECA ou BRA), que reduz a albuminúria e protege o rim, associado a bloqueador de canal de cálcio ou tiazídico. Meta: < 130/80 mmHg.",
    "commentary": "Betabloqueador em monoterapia (A): não é primeira linha sem indicação específica (pós-IAM, insuficiência cardíaca, controle de frequência) e não protege o rim.\n\nTiazídico em monoterapia (B): é droga de primeira linha, mas monoterapia é insuficiente nesse paciente de alto risco, e falta o bloqueio do SRAA para a albuminúria.\n\nSó estilo de vida (D): no diabético com albuminúria e PA acima da meta, o tratamento farmacológico deve começar imediatamente.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — SBC (2020, atualização 2025); ADA Standards of Care in Diabetes (2025)",
    "tags": [
      "hipertensão arterial",
      "diabetes",
      "albuminúria",
      "IECA",
      "terapia combinada"
    ]
  },
  {
    "id": "hnmd2026-17",
    "module": "Pediatria",
    "text": "A principal causa de parada cardiorrespiratória em crianças é a hipóxia tecidual levando à assistolia. Porém, existem ritmos em que é necessário o uso de desfibriladores. Assinale a alternativa que apresenta ritmos considerados chocáveis e a potência inicial mínima da carga a ser colocada no desfibrilador, em Joules (J) /Kilo (Kg).",
    "options": [
      "(A) Atividade elétrica sem pulso e Taquiventricular sem pulso, 2J/Kg.",
      "(B) Assistolia e Atividade elétrica sem pulso, 0,5J/Kg.",
      "(C) Fibrilação ventricular e Atividade elétrica sem pulso, 2J/Kg.",
      "(D) Fibrilação ventricular e Taquiventricular sem pulso, 2J/Kg.",
      "(E) Fibrilação ventricular e Taquiventricular sem pulso, 0,5J/Kg."
    ],
    "correctAnswer": 3,
    "explanation": "Os ritmos chocáveis são a fibrilação ventricular e a taquicardia ventricular sem pulso. Em pediatria, o primeiro choque é de 2 J/kg; o segundo, de 4 J/kg; os seguintes, ≥ 4 J/kg até 10 J/kg ou a dose de adulto.",
    "commentary": "Atividade elétrica sem pulso com TV (A): AESP não é chocável.\n\nAssistolia e AESP com 0,5 J/kg (B): ambos não chocáveis; 0,5–1 J/kg é a dose da cardioversão sincronizada.\n\nFV e AESP (C): AESP não é chocável.\n\nFV e TV com 0,5 J/kg (E): a dose inicial da desfibrilação é 2 J/kg.",
    "reference": "AHA Pediatric Advanced Life Support (PALS) Guidelines (2020) / SBP — Reanimação pediátrica",
    "tags": [
      "emergência pediátrica",
      "parada cardiorrespiratória",
      "desfibrilação",
      "PALS"
    ]
  },
  {
    "id": "hosbos2026-91",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que apresenta duas vacinas obrigatórias para recém-nascido.",
    "options": [
      "(A) Vacina BCG e vacina hepatite B.",
      "(B) Vacina BCG e vacina poliomielite inativada VIP.",
      "(C) Vacina hepatite A e primeira dose da vacina meningocócica C.",
      "(D) Vacina febre amarela e vacina BCG.",
      "(E) Vacina covid-19 e vacina hepatite B."
    ],
    "correctAnswer": 0,
    "explanation": "Pelo Calendário Nacional de Vacinação, o recém-nascido recebe a BCG (dose única, o mais cedo possível) e a primeira dose da vacina contra hepatite B, idealmente nas primeiras 12 a 24 horas de vida.",
    "commentary": "VIP (B): a primeira dose é aos 2 meses.\n\nHepatite A e meningocócica C (C): a hepatite A é aos 15 meses; a meningocócica (C ou ACWY) começa aos 3 meses.\n\nFebre amarela (D): a primeira dose é aos 9 meses.\n\nCOVID-19 (E): a vacinação começa aos 6 meses.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação (2025)",
    "tags": [
      "imunização",
      "calendário vacinal",
      "recém-nascido"
    ]
  },
  {
    "id": "silvestre2026-23",
    "module": "Cirurgia",
    "text": "Mulher 70 anos, em pos operatório de fratura de fêmur após queda da própria altura e uso de analgésicos regulares, evolui com dor abdominal, distensão importante com parada de eliminação de fezes. Nunca realizou colonoscopia e possui abdominoplastia prévia. A hipótese mais provável é:",
    "options": [
      "(A) Adenocarcinoma de colon",
      "(B) Síndrome de ogilve",
      "(C) Megacólin toxico",
      "(D) Obstrucao intestinal por brida",
      "(E) Colite pseudomembranosa"
    ],
    "correctAnswer": 1,
    "explanation": "Idosa em pós-operatório ortopédico, acamada, em uso de analgésicos (opioides), com distensão abdominal importante e parada de eliminação: pseudo-obstrução colônica aguda (síndrome de Ogilvie), dilatação do cólon sem obstrução mecânica.",
    "commentary": "Adenocarcinoma de cólon (A): obstrução progressiva, sem relação com o pós-operatório agudo.\n\nMegacólon tóxico (C): complica colite (inflamatória ou por C. difficile), com toxemia e diarreia.\n\nObstrução por brida (D): é de delgado, com cólicas e vômitos; a abdominoplastia não abre a cavidade peritoneal.\n\nColite pseudomembranosa (E): diarreia após antibiótico.",
    "reference": "ASCRS — Clinical Practice Guidelines for Colonic Volvulus and Acute Colonic Pseudo-Obstruction (2021)",
    "tags": [
      "cirurgia",
      "síndrome de Ogilvie",
      "pseudo-obstrução colônica",
      "pós-operatório"
    ]
  },
  {
    "id": "silvestre2026-99",
    "module": "Saúde Coletiva",
    "text": "Dentre os grandes grupos de causas de mortalidade, o que responde pelo maior número de anos potenciais de vida perdidos é o seguinte:",
    "options": [
      "(A) Neoplasias.",
      "(B) Doenças infecciosas e parasitárias.",
      "(C) Causas externas.",
      "(D) Doenças cardiovasculares.",
      "(E) Doenças crônicas não infecciosas."
    ],
    "correctAnswer": 2,
    "explanation": "Anos potenciais de vida perdidos dão mais peso às mortes precoces. As causas externas (homicídios, acidentes de trânsito, suicídios) atingem sobretudo jovens e por isso lideram os APVP no Brasil, mesmo não sendo a principal causa de óbito em números absolutos.",
    "commentary": "Neoplasias (A) e doenças cardiovasculares (D): matam mais em números absolutos, mas em idades mais avançadas.\n\nDoenças infecciosas e parasitárias (B): perderam importância com a transição epidemiológica.\n\nDoenças crônicas não infecciosas (E): grupo amplo e concentrado em idosos.",
    "reference": "Ministério da Saúde — Saúde Brasil / Medronho — Epidemiologia",
    "tags": [
      "saúde coletiva",
      "anos potenciais de vida perdidos",
      "causas externas",
      "mortalidade"
    ]
  }
];
