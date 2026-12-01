// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 4794;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 921,
  "Clínica Médica": 1007,
  "Cirurgia": 896,
  "Ginecologia e Obstetrícia": 929,
  "Saúde Coletiva": 880,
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
    "label": "HUSE 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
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
    "key": "HUSE",
    "label": "HUSE",
    "kind": "Residência",
    "years": "2026",
    "count": 100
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
  "Saúde Coletiva|HABM": 13,
  "Cirurgia|HUSE": 20,
  "Clínica Médica|HUSE": 20,
  "Pediatria|HUSE": 20,
  "Saúde Coletiva|HUSE": 20,
  "Ginecologia e Obstetrícia|HUSE": 20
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
    "id": "tp2019-56",
    "topography": "11",
    "topic": "ITU pediátrica",
    "module": "Pediatria",
    "text": "Lactente, sexo masculino, 6 meses de idade, inicia quadro de febre intermitente, inapetência e pouco ganho ponderal, apresentando exame qualitativo de urina com nitritos (++), esterases leucocitárias (++) e urocultura com mais de 100.000 colônias de Escherichia coli. Inicia prontamente o tratamento com antimicrobiano.\n\nA seguir, deve-se solicitar:",
    "options": [
      "(A) Ultrassonografia de vias urinárias",
      "(B) Urografia excretora",
      "(C) Uretrocistografia miccional",
      "(D) Tomografia computadorizada de abdome"
    ],
    "correctAnswer": 0,
    "explanation": "Após a primeira infecção urinária febril em lactente, a investigação inicial é a ultrassonografia de rins e vias urinárias, que é não invasiva e identifica malformações, hidronefrose e alterações do parênquima.",
    "commentary": "A uretrocistografia miccional é reservada a casos com alteração na ultrassonografia ou ITU de repetição. A urografia excretora caiu em desuso. A tomografia expõe à radiação sem indicação.",
    "reference": "Tratado de Pediatria: Sociedade Brasileira de Pediatria, 4ª. Ed. Manole: Barueri-SP. 2017. Pg 1109.",
    "tags": [
      "pediatria",
      "nefrologia",
      "infecção urinária"
    ]
  },
  {
    "id": "tp2019-38",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Homem, 56 anos, com diabetes mellitus há 12 anos, está em uso de metformina 2g de liberação prolongada e gliclazida 120mg por dia. Exames laboratoriais: Hb glicada = 10,2%; glicemia de jejum = 190 mg/dL.\n\nA melhor conduta para esse caso é:",
    "options": [
      "(A) Substituir a gliclazida por insulina regular no jantar.",
      "(B) Aumentar a metformina para 3g/dia.",
      "(C) Introduzir insulina NPH ao deitar.",
      "(D) Reforçar modificação do estilo de vida e reavaliar em seis meses."
    ],
    "correctAnswer": 2,
    "explanation": "Diabético tipo 2 com HbA1c de 10,2% apesar de metformina e sulfonilureia em doses plenas: está muito acima da meta e precisa de intensificação.\n\nA conduta clássica é iniciar insulina basal (NPH ao deitar), mantendo os orais, e titular pela glicemia de jejum.",
    "commentary": "Trocar a gliclazida por insulina regular no jantar não é o esquema inicial. A dose de 2 g/dia já é a máxima efetiva da metformina. Apenas reforçar o estilo de vida e reavaliar em 6 meses atrasaria o controle.",
    "reference": "Qaseem A, Wilt TJ, Kansagara D, Horwitch C, Barry MJ, Forciea MA, et al. Hemoglobin A1c Targets for Glycemic Control With Pharmacologic Therapy for Non pregnant Adults With Type 2. / Diabetes Mellitus: A Guidance Statement Update From the American College of Physicians. Ann Intern Med. [Epubahead of print 6 March 2018]168:569–576. doi: 10.7326/M17-0939. / Diretrizes da Sociedade Brasileira de Diabetes 2017-2018 /Organização José Egídio Paulo de Oliveira, Renan Magalhães Montenegro Junior, Sérgio Vencio. -- São Paulo: Editora Clannad, 2017. / Netto, A P. Conduta terapêutica no Diabetes tipo 2: Algoritmo SBD 2017. 9 9",
    "tags": [
      "endocrinologia",
      "diabetes",
      "insulinoterapia"
    ]
  },
  {
    "id": "tp2026-66",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Homem de 32 anos sofreu queda de 3 metros de altura. No pronto-socorro, referiu intensa dor torácica. Ao exame: vias aéreas pérvias; ausência de turgência jugular; FC 112bpm; PA 90x50mmHg; FR 28irpm e saturando 90% com máscara nasal de O2 a 15L/min. Expansão torácica assimétrica. Hemitórax esquerdo: M.V. abolido, som maciço à percussão, crepitação de costelas à palpação. Hemitórax direito: murmúrio vesicular presente. Qual o diagnóstico?",
    "options": [
      "(A) Contusão pulmonar.",
      "(B) Lesão miocárdica com tamponamento.",
      "(C) Pneumotórax hipertensivo à esquerda.",
      "(D) Hemotórax maciço à esquerda."
    ],
    "correctAnswer": 3,
    "explanation": "A presença de trauma torácico unilateral associado a choque (hipotensão e taquicardia), abolição do murmúrio vesicular e maciez à percussão (indicando líquido/sangue no espaço pleural) é diagnóstica de hemotórax maciço à esquerda.",
    "commentary": "O diagnóstico de hemotórax maciço é fundamentado na anamnese de trauma torácico associada ao choque hipovolêmico (hipotensão, taquicardia, ausência de turgência jugular devido à hipovolemia) e no exame físico do tórax: murmúrio vesicular abolido ipsilateralmente e macicez à percussão (sangue livre no espaço pleural). Sobre os distratores: (A) A contusão pulmonar não se apresenta com macicez pleural significativa e choque imediato. (B) No tamponamento cardíaco há turgência jugular e bulhas abafadas, sem abolição de murmúrio vesicular. (C) No pneumotórax hipertensivo a percussão seria hipertimpânica e haveria turgência jugular pelo desvio mediastinal.",
    "reference": "Sabiston Textbook of Surgery. Philadelphia: Elsevier; 2021. ATLS – Advanced Trauma Life Support, 11ª ed., American College of Surgeons",
    "tags": [
      "trauma",
      "tórax",
      "hemotórax"
    ]
  },
  {
    "id": "tp2022-96",
    "module": "Ginecologia e Obstetrícia",
    "text": "Após a ovulação, o corpo lúteo produz progesterona. Na evolução da gestação, qual estrutura assume essa produção a partir da 12ª semana?",
    "options": [
      "(A) Ovário.",
      "(B) Placenta.",
      "(C) Cordão umbilical.",
      "(D) Colo uterino."
    ],
    "correctAnswer": 1,
    "explanation": "A placenta torna-se o principal local de produção de progesterona após o primeiro trimestre (transição lúteo-placentária).",
    "commentary": "A partir da 12ª semana, a placenta assume a produção hormonal necessária para a manutenção da gravidez.",
    "reference": "Febrasgo.",
    "tags": [
      "obstetrícia",
      "fisiologia"
    ]
  },
  {
    "id": "tp2023-102",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "O Serviço Médico de uma empresa quer calcular a prevalência de lesão sugestiva de câncer de pele entre funcionários que trabalham expostos aos raios solares em via pública e, para isso, criou um protocolo clínico. Qual é o tipo de desenho mais adequado para essa pesquisa?",
    "options": [
      "(A) Relato de casos",
      "(B) Transversal",
      "(C) Ecológico",
      "(D) Caso-controle"
    ],
    "correctAnswer": 1,
    "explanation": "A pergunta pede a prevalência, isto é, a proporção de pessoas que têm a lesão em um determinado momento. Para isso, basta examinar todos os funcionários expostos uma única vez e contar quem apresenta lesão suspeita.\n\nEsse é o estudo transversal (ou seccional): exposição e desfecho são medidos ao mesmo tempo, como uma fotografia da população. É o desenho típico para estimar prevalência; a limitação é não permitir afirmar o que veio antes, a exposição ou a doença.",
    "commentary": "Relato de casos (A): descreve um ou poucos pacientes, sem denominador populacional; não calcula prevalência.\n\nEcológico (C): usa dados agregados de grupos ou regiões, e não de cada funcionário examinado.\n\nCaso-controle (D): parte de doentes e não doentes para comparar exposições passadas; serve para estudar associação, não para medir prevalência, porque a proporção de casos é definida pelo pesquisador.",
    "tip": "Pediu prevalência? Pense em estudo transversal: exposição e desfecho medidos no mesmo momento.",
    "reference": "PEREIRA, M. G. Epidemiologia: teoria e prática. Rio de Janeiro: Guanabara Koogan, 2013.",
    "tags": [
      "epidemiologia",
      "bioestatística"
    ]
  },
  {
    "id": "tp2023-9",
    "module": "Ciências Básicas",
    "text": "A paciente mencionada no texto (rainha da maisena) tem deficiência genética de uma proteína envolvida no metabolismo do glicogênio, a enzima fosforilase quinase hepática. Considerando a deficiência desta enzima, a principal finalidade terapêutica do consumo de amido com alta frequência pela paciente é:",
    "options": [
      "(A) Garantir a manutenção da glicemia.",
      "(B) Promover a síntese de glicogênio muscular.",
      "(C) Estimular a quebra do glicogênio hepático.",
      "(D) Inibir a síntese de glicogênio hepático."
    ],
    "correctAnswer": 0,
    "explanation": "A fosforilase quinase ativa a glicogênio fosforilase, enzima que quebra o glicogênio. Na deficiência hepática dessa enzima (glicogenose tipo IX), o fígado acumula glicogênio, mas não consegue liberá-lo como glicose entre as refeições, e a paciente tende à hipoglicemia de jejum.\n\nO amido de milho cru é digerido devagar e libera glicose de forma contínua no intestino. Tomado em intervalos curtos, ele substitui a glicogenólise hepática que falta e mantém a glicemia estável, inclusive à noite.",
    "commentary": "Síntese de glicogênio muscular (B): o músculo não tem glicose-6-fosfatase e não libera glicose para o sangue; aumentar seu glicogênio não corrige a hipoglicemia, que é o problema da paciente.\n\nEstimular a quebra do glicogênio hepático (C): a quebra está bloqueada pela própria deficiência, e a refeição com amido, ao elevar a insulina, ainda inibe a glicogenólise.\n\nInibir a síntese de glicogênio hepático (D): não é esse o objetivo; a insulina liberada após a ingestão até favorece a síntese, e o alvo terapêutico é evitar a hipoglicemia.",
    "tip": "Glicogenose hepática: o fígado não solta glicose. Amido de milho cru frequente = glicemia mantida.",
    "reference": "Harvey RA, Ferrier DR - Bioquímica Ilustrada 5ª. ed. Artmed, 2012. Marzzoco A, Torres BB - Bioquímica Básica. 3ª ed. Ed. Guanabara Koogan, 2007. Nelson DL, Cox MM - Princípios de Bioquímica de Lehninger 5ª ed. Artmed, 2011.",
    "tags": [
      "bioquímica",
      "erros inatos do metabolismo"
    ]
  },
  {
    "id": "enamed-2025-49",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Nulípara de 30 anos, com diagnóstico de lúpus eritematoso sistêmico e história recente de trombose venosa, apresenta ciclos menstruais prolongados de 8 a 10 dias, com intenso sangramento e cólicas fortes, buscando orientação sobre métodos contraceptivos.\n\nConsiderando os critérios de elegibilidade para uso de anticoncepção e o quadro clínico, qual é a melhor opção de contracepção?",
    "options": [
      "(A) DIU de cobre.",
      "(B) DIU de levonorgestrel.",
      "(C) Anticoncepcional injetável mensal.",
      "(D) Pílula anticoncepcional combinada contínua."
    ],
    "correctAnswer": 1,
    "explanation": "Pacientes com lúpus eritematoso sistêmico e antecedente de tromboembolismo venoso apresentam contraindicação formal ao uso de contraceptivos contendo estrogênio devido ao aumento acentuado do risco trombótico. O DIU liberador de levonorgestrel (SIU-LNG) constitui excelente opção nestes casos, pois apresenta elevada eficácia contraceptiva e reduz drasticamente o fluxo menstrual e as cólicas, tratando de forma ideal o sangramento abundante e a dismenorreia.",
    "commentary": "O DIU de cobre (A) pode agravar o fluxo menstrual e as cólicas intensas já relatadas pela paciente. Os anticoncepcionais combinados (C e D) contêm estrogênios e são contraindicados (Categoria 4 dos critérios da OMS) devido ao histórico de trombose.",
    "reference": "OMS e CDC. Medical Eligibility Criteria for Contraceptive Use.",
    "tags": [
      "ginecologia",
      "obstetrícia",
      "contracepção",
      "lúpus",
      "trombose"
    ]
  },
  {
    "id": "unifesp2025-28",
    "topography": "14",
    "topic": "Choque",
    "module": "Clínica Médica",
    "text": "Homem, 27 anos de idade, previamente hígido, foi vítima de acidente automobilístico com sangramentos. Apresenta, à avaliação, PA = 94/52 mmHg, oligúria, creatinina = 1,9 mg/dL (VR 0,7 a 1,3 mg/dL), ureia = 96 mg/dL (VR 20 a 50 mg/dL), K = 6,1 mEq/L (VR 3,5 a 5,1 mEq/L), densidade urinária = 1036 (VR 1005 a 1030), fração de excreção de ureia = 27% e urina I com presença de cilindros hialinos abundantes.\n\nQual é o tratamento mais adequado neste momento?",
    "options": [
      "(A) Diálise de urgência.",
      "(B) Reposição de volume.",
      "(C) Droga inotrópica.",
      "(D) Furosemida intravenosa."
    ],
    "correctAnswer": 1,
    "explanation": "Lesão renal aguda em politraumatizado hipotenso por sangramento, com urina concentrada (densidade 1036), fração de excreção de ureia de 27% (< 35% sugere causa pré-renal) e cilindros hialinos (sedimento 'inocente'): LRA pré-renal por hipovolemia.\n\nO tratamento é a reposição volêmica (com controle do sangramento), que deve reverter a azotemia. O K de 6,1 sem descrição de alterações eletrocardiográficas não justifica, por si só, diálise de urgência.",
    "commentary": "Diálise de urgência (A): indicada para hipercalemia refratária, acidose grave, hipervolemia refratária ou uremia sintomática, ausentes aqui.\n\nInotrópico (C): o choque é hipovolêmico; a primeira medida é repor volume.\n\nFurosemida (D): agrava a hipovolemia e piora a lesão pré-renal.",
    "reference": "KDIGO Clinical Practice Guideline for Acute Kidney Injury",
    "tags": [
      "nefrologia",
      "lesão renal aguda",
      "pré-renal",
      "fração de excreção de ureia"
    ]
  },
  {
    "id": "hosbos2025-7",
    "topography": "14",
    "topic": "Choque",
    "module": "Cirurgia",
    "text": "De acordo com os preceitos da 10ª edição do Advanced Trauma Life Support (ATLS®), a necessidade de reposição volêmica inicial no choque classificado como IV é de",
    "options": [
      "(A) 2000 mL de solução cristaloide + 2000 mL de hemocomponentes.",
      "(B) 3000 mL de sangue total + 500 mL de solução hipertônica 7,5%.",
      "(C) 1000 mL de solução cristaloide e observação dos sinais vitais.",
      "(D) 1000 mL de Ringer Lactato e protocolo de transfusão maciça.",
      "(E) reposição maciça com 4000 mL de solução cristaloide e vasoconstritores."
    ],
    "correctAnswer": 3,
    "explanation": "Choque classe IV (perda > 40% da volemia) exige reposição imediata de sangue. Pelo ATLS 10ª edição, a infusão inicial de cristaloide aquecido é de 1 litro no adulto, e a perda maciça com instabilidade indica o protocolo de transfusão maciça (concentrado de hemácias, plasma e plaquetas em proporção balanceada), com controle cirúrgico precoce do sangramento.",
    "commentary": "2 L de cristaloide + 2 L de hemocomponentes (A): o ATLS 10 abandonou os 2 litros de cristaloide; volumes grandes causam coagulopatia dilucional.\n\nSangue total e salina hipertônica (B): não é a recomendação do ATLS.\n\n1 L de cristaloide e observação (C): na classe IV não se observa — é preciso transfusão imediata.\n\n4 L de cristaloide com vasoconstritores (E): reposição agressiva com cristaloide e vasopressor piora a coagulopatia e não trata a hemorragia.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed. (American College of Surgeons) — Choque",
    "tags": [
      "choque hemorrágico",
      "ATLS",
      "transfusão maciça",
      "trauma"
    ]
  },
  {
    "id": "usprp2025-92",
    "topography": "7.1",
    "topic": "Trombose venosa profunda",
    "module": "Cirurgia",
    "text": "Mulher, 60 anos com história de câncer de mama, submetida a mastectomia há 3 semanas e em inicio tratamento quimioterápico complementar. Na consulta ambulatorial observou-se edema súbito em perna direita, associada a dor local.\n\nQual a conduta mais adequada, considerando o diagnóstico mais provável?",
    "options": [
      "(A) Prescrever heparina de baixo peso molecular em dose terapêutica.",
      "(B) Implante de filtro de veia cava inferior.",
      "(C) Indicar uso de meia elástica e dose profilática de anticoagulante.",
      "(D) Internação para uso de heparina não fracionada subcutânea."
    ],
    "correctAnswer": 0,
    "explanation": "Paciente oncológica (câncer de mama), em pós-operatório recente e em quimioterapia, com edema súbito e dor na perna: trombose venosa profunda é o diagnóstico mais provável (alta probabilidade pré-teste), a ser confirmada por ultrassonografia Doppler.\n\nO tratamento do TEV associado ao câncer é a anticoagulação plena. A HBPM em dose terapêutica é tradicionalmente o padrão; os DOAC (apixabana, rivaroxabana, edoxabana) são alternativas, conforme o risco de sangramento.",
    "commentary": "Filtro de veia cava (B): só com contraindicação absoluta à anticoagulação.\n\nMeia e dose profilática (C): dose profilática não trata TVP estabelecida.\n\nInternação com HNF subcutânea (D): pode ser tratada ambulatorialmente; HBPM é preferível no câncer.",
    "reference": "ASCO Guideline — VTE Prophylaxis and Treatment in Patients with Cancer (2023) / ITAC",
    "tags": [
      "cirurgia vascular",
      "trombose venosa profunda",
      "câncer",
      "anticoagulação"
    ]
  },
  {
    "id": "unimedpb2026-11",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "Criança de 4 anos apresenta diarreia com sangue há 2 dias, febre de 39ºC, dor abdominal, tenesmo e prostração. Ao exame apresenta palidez, tempo de enchimento capilar de 2 segundos, PA normal para idade, mas extremidades frias. Segundo o Ministério da Saúde, com base no manejo da diarreia com sangue, a conduta inicial correta é:",
    "options": [
      "Fazer expansão com SF 0.9% e administrar albendazol por 5 dias.",
      "Solicitar coprocultura antes de iniciar antibiótico.",
      "Iniciar antibiótico imediatamente, sendo a escolha para o caso Azitromicina.",
      "Oferecer apenas SRO, pois pode ser um quadro viral.",
      "Prescrever metronidazol empírico."
    ],
    "correctAnswer": 2,
    "explanation": "Criança com disenteria (diarreia com sangue), febre alta, tenesmo e prostração: o quadro sugere shigelose. Pelo manejo do Ministério da Saúde, diarreia com sangue com comprometimento do estado geral deve receber antibiótico desde o início, sem esperar exames, junto com a hidratação conforme o plano indicado.\n\nO antibiótico recomendado pelo Ministério da Saúde para crianças é a azitromicina (ciprofloxacino é alternativa). O TEC de 2 s e a PA normal, com extremidades frias, indicam que a criança precisa de avaliação cuidadosa da hidratação, mas não mudam a necessidade de antibiótico.",
    "commentary": "Expansão com albendazol (A): a disenteria aguda febril não é causada por helmintos; albendazol não tem papel aqui.\n\nCoprocultura antes do antibiótico (B): a cultura pode ser colhida, mas não deve atrasar o tratamento de um quadro com toxemia.\n\nSó SRO (D): a presença de sangue com febre e prostração indica etiologia bacteriana invasiva, que pede antibiótico.\n\nMetronidazol (E): é usado na amebíase ou giardíase, não como primeira escolha na disenteria bacteriana.",
    "reference": "Ministério da Saúde — Manejo do paciente com diarreia (cartaz) / SBP — Diarreia aguda",
    "tags": [
      "diarreia aguda",
      "disenteria",
      "shigelose",
      "azitromicina"
    ],
    "tip": "Diarreia com sangue + toxemia na criança: antibiótico já (azitromicina)."
  },
  {
    "id": "sespe2026-99",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A estratégia Consultório na Rua, instituída pela Política Nacional de Atenção Básica, visa ampliar o acesso da população em situação de rua aos serviços de saúde, ofertando, de maneira mais oportuna, atenção integral à saúde para esse grupo populacional.\n\nSobre a organização das equipes dos Consultórios na Rua, assinale a alternativa CORRETA.",
    "options": [
      "São organizadas em 4 modalidades (I, II, III e IV).",
      "A Modalidade I é formada minimamente por 6 (seis) profissionais.",
      "A Modalidade II é formada minimamente por 8 (oito) profissionais.",
      "A Modalidade III é formada minimamente por 6 (seis) profissionais, acrescida de um profissional médico.",
      "A presença do Agente Social é obrigatória em todas as modalidades."
    ],
    "correctAnswer": 3,
    "explanation": "Pela Portaria GM/MS nº 122/2011 (equipes de Consultório na Rua), existem três modalidades:\n\n• Modalidade I: mínimo de 4 profissionais (2 de nível superior e 2 de nível médio).\n• Modalidade II: mínimo de 6 profissionais (3 de nível superior e 3 de nível médio).\n• Modalidade III: a modalidade II acrescida de um médico.\n\nA alternativa D (modalidade III com 6 profissionais mais um médico) está correta.",
    "commentary": "4 modalidades (A): são três.\n\nModalidade I com 6 profissionais (B): são 4.\n\nModalidade II com 8 profissionais (C): são 6.\n\nAgente social obrigatório em todas (E): o agente social é uma das categorias possíveis, não obrigatória em todas as modalidades.",
    "reference": "Ministério da Saúde — Portaria GM/MS nº 122/2011 / PNAB 2017",
    "tags": [
      "atenção primária",
      "consultório na rua",
      "população em situação de rua",
      "equidade"
    ],
    "tip": "Consultório na Rua: I = 4 profissionais, II = 6, III = II + médico."
  },
  {
    "id": "dante2026-53",
    "topography": "15",
    "topic": "Saúde da mulher",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em agosto de 2025 entrou em vigor a Lei nº 15.139/2025, que institui a Política Nacional de Humanização do Luto Materno e Parental. A lei garante acolhimento humanizado nos serviços de saúde para famílias que vivenciaram perda gestacional, óbito fetal ou óbito neonatal.\n\nConsiderando as disposições legais, qual das ações abaixo envolvendo mulheres que enfrentaram perda gestacional, por óbito fetal ou neonatal, mais se adequa aos termos desta lei?",
    "options": [
      "É garantida licença médica de 30 dias a partir da data da alta hospitalar após o parto.",
      "A puérpera pode ser alocada no alojamento conjunto, desde que em quarto separado das demais puérperas.",
      "É garantido o registro do recém-nascido natimorto incluindo nome e, se possível, impressões plantares e digitais.",
      "A alta precoce deve ser priorizada para evitar o contato prolongado da mãe com o ambiente hospitalar após o óbito fetal."
    ],
    "correctAnswer": 2,
    "explanation": "A Lei nº 15.139/2025 criou a Política Nacional de Humanização do Luto Materno e Parental. Entre os direitos que garante às famílias que vivem perda gestacional, óbito fetal ou neonatal estão:\n\n• Acomodação da mãe em ala separada das demais parturientes e puérperas com bebês.\n• Possibilidade de ver o bebê, despedir-se e ter acompanhante.\n• Registro do natimorto com nome, se a família desejar, e guarda de lembranças (impressões plantar e digital, mecha de cabelo, fotos).\n• Acompanhamento psicológico e investigação da causa do óbito.",
    "commentary": "Licença médica de 30 dias (A): a lei não cria esse prazo; os direitos trabalhistas seguem as regras próprias (licença-maternidade para natimorto após 23 semanas, por exemplo).\n\nAlojamento conjunto em quarto separado (B): a lei garante acomodação em ala separada das puérperas com recém-nascidos, não no alojamento conjunto.\n\nPriorizar a alta precoce (D): a lei busca acolhimento e tempo para o luto, não apressar a saída da mãe.",
    "tip": "Luto materno (Lei 15.139/2025): ala separada, despedida, nome do natimorto, lembranças (impressões, fotos) e apoio psicológico.",
    "reference": "Brasil. Lei nº 15.139/2025. Política Nacional de Humanização do Luto Materno e Parental.",
    "tags": [
      "luto materno",
      "óbito fetal",
      "humanização",
      "legislação"
    ]
  },
  {
    "id": "famema2026-53",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente de 16 anos pretende iniciar vida sexual e procura um médico para orientação contraceptiva. Sabe que deverá fazer uso de preservativo, porém não se sente segura somente com ele.\n\nCom base na história clínica descrita, assinale a alternativa correta sobre os métodos contraceptivos reversíveis de longa duração (LARC).",
    "options": [
      "Associam estrogênios e progestagênios.",
      "Os injetáveis trimestrais são os mais escolhidos.",
      "Não são considerados boas opções para a paciente referida.",
      "Devem ser incentivados entre as adolescentes."
    ],
    "correctAnswer": 3,
    "explanation": "Os métodos contraceptivos reversíveis de longa duração (LARC) são o DIU de cobre, o DIU hormonal (levonorgestrel) e o implante de etonogestrel. São os métodos mais eficazes (falha < 1% ao ano), pois não dependem da usuária, e podem ser usados por adolescentes, inclusive nulíparas (categoria 2 dos critérios da OMS, em que os benefícios superam os riscos). Por isso devem ser incentivados entre as adolescentes, sempre associados ao preservativo para prevenção de IST.",
    "commentary": "Associam estrogênio e progestagênio (A): nenhum LARC contém estrogênio; os hormonais têm só progestagênio.\n\nInjetáveis trimestrais são os mais escolhidos (B): o injetável trimestral não é LARC, porque precisa de aplicações frequentes.\n\nNão são boas opções para adolescentes (C): é o contrário; as sociedades recomendam LARC como primeira opção para adolescentes.",
    "tip": "LARC = DIU de cobre, DIU de levonorgestrel e implante. Primeira linha para adolescentes, inclusive nulíparas, sempre com preservativo.",
    "reference": "FEBRASGO. Anticoncepção na adolescência, 2021. World Health Organization. Medical Eligibility Criteria for Contraceptive Use, 5ª ed., 2015. ACOG Committee Opinion nº 735, 2018.",
    "tags": [
      "contracepção",
      "LARC",
      "adolescência"
    ]
  },
  {
    "id": "famerp2026-35",
    "topography": "11",
    "topic": "Prematuridade",
    "module": "Pediatria",
    "text": "Recém-nascido (Rn) de 36 1/7 semanas, nascido de parto normal, sem intercorrências, pesando 2110g percent 5 da curva de peso/estatura - Intergrow21).\n\nQuais as classificações corretas deste paciente:",
    "options": [
      "Rn pretermo tardio, adequado para idade gestacional e baixo peso",
      "Rn pretermo tardio, pequeno para a idade gestacional e baixo peso",
      "Rn pretermo, pequeno para a idade gestacional e muito baixo peso",
      "Rn pretermo, pequeno para a idade gestacional e baixo peso"
    ],
    "correctAnswer": 3,
    "explanation": "Classificação em três eixos:\n• Idade gestacional: 36 1/7 semanas é pré-termo (< 37 semanas); mais especificamente pré-termo tardio (34 0/7 a 36 6/7).\n• Peso para a idade gestacional: percentil 5 (Intergrowth-21st) = pequeno para a idade gestacional (< p10).\n• Peso absoluto: 2.110 g = baixo peso (< 2.500 g).\n\nO gabarito oficial marcou D (\"pré-termo, PIG e baixo peso\"). A alternativa B traz a mesma classificação com o termo mais específico (\"pré-termo tardio\"), também correta.",
    "commentary": "Pré-termo tardio, AIG e baixo peso (A): no percentil 5, o RN é PIG, não AIG.\n\nPré-termo tardio, PIG e baixo peso (B): classificação correta e mais precisa; aceita aqui também como certa.\n\nMuito baixo peso (C): muito baixo peso é < 1.500 g.",
    "alert": "Gabarito discutível: \"pré-termo tardio, PIG e baixo peso\" (B) é tão correta quanto D, e mais específica. As duas contam como certas aqui; o gabarito oficial é D.",
    "alsoAccepted": [
      1
    ],
    "tip": "Pré-termo tardio = 34 0/7 a 36 6/7. PIG < p10. Baixo peso < 2.500 g; muito baixo < 1.500 g; extremo < 1.000 g.",
    "reference": "Sociedade Brasileira de Pediatria. Classificação do recém-nascido — Tratado de Pediatria, 5ª ed. Villar J et al. INTERGROWTH-21st newborn size standards. Lancet, 2014.",
    "tags": [
      "prematuridade",
      "pequeno para a idade gestacional",
      "baixo peso ao nascer",
      "Intergrowth-21st"
    ]
  },
  {
    "id": "amp2026-76",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Caso Clinico: Homem de 25 anos, chega ao Pronto Atendimento após sofrer colisão automobilística frontal. O exame físico apresenta PA 120/80 mmHg, dor em hipocôndrio direito. FAST será realizado. Assinale a alternativa correta.",
    "options": [
      "Avaliar pericárdio, estômago, retroperitônio e pelve.",
      "Avaliar apenas esplenorrenal e pelve para reduzir tempo de exame.",
      "Avaliar apenas o espaço hepatorrenal; demais janelas só se instável.",
      "Avaliar pericárdio e hepatorrenal; demais janelas não são obrigatórias.",
      "Avaliar pericárdio, espaço hepatorrenal, espaço esplenorrenal e fundo de saco pélvico."
    ],
    "correctAnswer": 4,
    "explanation": "O FAST (Focused Assessment with Sonography for Trauma) avalia quatro janelas para líquido livre: pericárdica (subxifoide), hepatorrenal (espaço de Morison), esplenorrenal e pélvica (fundo de saco). O FAST estendido (e-FAST) acrescenta as janelas torácicas para pneumotórax e hemotórax.",
    "commentary": "Pericárdio, estômago, retroperitônio e pelve (A): o FAST não avalia estômago nem retroperitônio, que é mal visto pelo ultrassom.\n\nApenas esplenorrenal e pelve (B), apenas hepatorrenal (C) ou pericárdio e hepatorrenal (D): o exame completo inclui sempre as quatro janelas.",
    "reference": "ATLS — 11ª edição: Trauma abdominal e pélvico",
    "tags": [
      "FAST",
      "trauma abdominal",
      "ultrassonografia no trauma"
    ],
    "tip": "FAST: pericárdio, hepatorrenal, esplenorrenal e pelve. e-FAST: + tórax."
  },
  {
    "id": "amrigs2026-39",
    "module": "Cirurgia",
    "text": "Assinale a alternativa que apresenta o fator favorável ao fechamento espontâneo de fístula enterocutânea.",
    "options": [
      "Trajeto <2 cm.",
      "Trajeto epitelizado.",
      "Fístula lateral.",
      "Débito elevado."
    ],
    "correctAnswer": 2,
    "explanation": "Fístula lateral (com continuidade intestinal preservada) favorece o fechamento espontâneo. Outros fatores favoráveis: trajeto longo (>2 cm), baixo débito, boa nutrição, ausência de obstrução distal, de infecção, de neoplasia, de doença inflamatória intestinal e de corpo estranho.",
    "commentary": "Trajeto <2 cm (A): trajeto curto desfavorece o fechamento.\n\nTrajeto epitelizado (B): epitelização impede o fechamento.\n\nDébito elevado (D): fístula de alto débito (>500 mL/dia) fecha com menos frequência.",
    "reference": "Sabiston — Tratado de Cirurgia (fístulas enterocutâneas)",
    "tags": [
      "fístula enterocutânea",
      "fechamento espontâneo"
    ],
    "tip": "Fístula que não fecha (FRIENDS): corpo estranho, radiação, inflamação/infecção, epitelização, neoplasia, obstrução distal, esteroides."
  },
  {
    "id": "cerman2025-95",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O programa HIPERDIA é uma iniciativa do Sistema Único de Saúde (SUS) que visa o controle e a prevenção de doenças crônicas, especialmente diabetes e hipertensão. Qual das alternativas a seguir descreve CORRETAMENTE um dos principais objetivos do programa HIPERDIA na Atenção Primária à Saúde?",
    "options": [
      "(A) Realizar campanhas de vacinação para a população.",
      "(B) Focar no tratamento farmacológico das doenças crônicas.",
      "(C) Promover a internação hospitalar de pacientes com doenças crônicas.",
      "(D) Oferecer acompanhamento e monitoramento contínuo de pacientes com hipertensão e diabetes."
    ],
    "correctAnswer": 3,
    "explanation": "O HIPERDIA (Plano de Reorganização da Atenção à Hipertensão Arterial e ao Diabetes Mellitus, 2002) organizou o cadastro e o acompanhamento contínuo de hipertensos e diabéticos na atenção básica, com vinculação à unidade de saúde, fornecimento de medicamentos e monitoramento.",
    "commentary": "Campanhas de vacinação (A): não é objetivo do programa.\n\nFoco no tratamento farmacológico (B): o programa inclui medicamentos, mas o foco é o cuidado integral (mudança de estilo de vida, educação, acompanhamento).\n\nInternação hospitalar (C): o objetivo é justamente evitar internações por complicações.",
    "reference": "Ministério da Saúde — Plano de Reorganização da Atenção à Hipertensão Arterial e ao Diabetes Mellitus (HIPERDIA, 2002)",
    "tags": [
      "HIPERDIA",
      "hipertensão",
      "diabetes",
      "atenção primária"
    ]
  },
  {
    "id": "enare2025-43",
    "module": "Pediatria",
    "text": "Um lactente de 10 meses apresentou febre alta (39 °C) e coriza hialina por 3 dias. No quarto dia de doença, 12 horas após o último pico febril, surge exantema maculopapular em tronco que se dissemina para os membros. Ao exame, apresenta discreta hiperemia de orofaringe, linfonodos cervicais sem características inflamatórias e exantema maculopapular eritematoso difuso.\n\nDiante desse quadro, o diagnóstico correto é:",
    "options": [
      "escarlatina",
      "sarampo",
      "varicela",
      "rubéola",
      "exantema súbito"
    ],
    "correctAnswer": 4,
    "explanation": "Lactente de 10 meses com febre alta por 3 dias, bom estado geral e exantema maculopapular que surge após o desaparecimento da febre, começando no tronco: quadro clássico do exantema súbito (roséola infantum), causado pelo herpesvírus humano 6 (e 7), típico de crianças entre 6 meses e 2 anos. O tratamento é sintomático.",
    "commentary": "Escarlatina (A): exantema micropapular áspero (“lixa”), com febre concomitante, faringoamigdalite, língua em framboesa e sinal de Pastia, mais comum em escolares.\n\nSarampo (B): exantema surge com a febre ainda alta, precedido por tosse, coriza, conjuntivite e manchas de Koplik; progride craniocaudalmente.\n\nVaricela (C): exantema vesicular polimórfico e pruriginoso.\n\nRubéola (D): exantema róseo craniocaudal com febre baixa e linfadenopatia retroauricular e occipital.\n\nGabarito oficial do ENARE 2025.",
    "reference": "Sociedade Brasileira de Pediatria – Tratado de Pediatria, 5ª ed. (doenças exantemáticas)",
    "tags": [
      "exantema súbito",
      "roséola",
      "herpesvírus humano 6",
      "doenças exantemáticas",
      "infectologia pediátrica"
    ],
    "tip": "Febre alta 3 dias → some a febre → aparece o exantema = exantema súbito."
  },
  {
    "id": "fubog2025-53",
    "module": "Cirurgia",
    "text": "Paciente, 35 anos, que chega ao pronto-socorro após um acidente de carro, com dificuldade respiratória e sinais de enfisema subcutâneo. Nesse caso, a conduta inicial para garantir a via aérea pérvia é:",
    "options": [
      "Realizar intubação orotraqueal imediatamente",
      "Realizar manobra de Jaw Thrust e aspirar secreções",
      "Administrar ventilação mecânica invasiva",
      "Aplicar máscara não reinalante de O2 e observar"
    ],
    "correctAnswer": 1,
    "explanation": "Na avaliação primária do trauma (ABCDE), o primeiro passo na via aérea é verificar sua permeabilidade e realizar manobras básicas: elevação da mandíbula (jaw thrust), mantendo a proteção da coluna cervical, e aspiração de secreções e sangue. Se essas medidas não forem suficientes ou houver indicação de via aérea definitiva, procede-se à intubação. O enfisema subcutâneo sugere pneumotórax ou lesão de via aérea, a ser avaliado no B.",
    "commentary": "Intubação imediata (A): a via aérea definitiva é indicada se as manobras básicas falharem, houver Glasgow ≤ 8, risco de obstrução ou insuficiência respiratória; não é o primeiro passo em todo paciente.\n\nVentilação mecânica invasiva (C): pressupõe via aérea definitiva e, com possível pneumotórax, pode agravá-lo sem drenagem.\n\nMáscara não reinalante e observar (D): oxigênio é indicado, mas antes é preciso garantir a permeabilidade da via aérea.",
    "reference": "ATLS – Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "via aérea",
      "trauma",
      "jaw thrust",
      "ATLS"
    ],
    "alert": "O enfisema subcutâneo com dificuldade respiratória levanta suspeita de pneumotórax ou lesão de via aérea; se houver lesão laringotraqueal ou deterioração, a via aérea definitiva deve ser precoce.",
    "tip": "Trauma: A = permeabilidade (jaw thrust, aspiração) com proteção cervical."
  },
  {
    "id": "viv2026-31",
    "module": "Pediatria",
    "text": "Recém-nascido prematuro apresenta sopro contínuo na região infraclavicular esquerda, pulsos amplos e precórdio hiperdinâmico. A cardiopatia e o tratamento farmacológico inicial são:",
    "options": [
      "Comunicação Interatrial; Furosemida",
      "Persistência do Canal Arterial; Ibuprofeno ou Indometacina",
      "Estenose Pulmonar; Prostaglandina E1",
      "Coarctação da Aorta; Prostaglandina E1"
    ],
    "correctAnswer": 1,
    "explanation": "Prematuro com sopro contínuo (em maquinária) infraclavicular esquerdo, pulsos amplos e precórdio hiperdinâmico: persistência do canal arterial com shunt significativo. O tratamento farmacológico inicial é com inibidores da ciclo-oxigenase — ibuprofeno ou indometacina (ou paracetamol) —, que reduzem as prostaglandinas e favorecem o fechamento do canal.",
    "commentary": "CIA com furosemida (A): a CIA dá sopro sistólico pulmonar com desdobramento fixo de B2, não sopro contínuo.\n\nEstenose pulmonar ou coarctação com prostaglandina (C e D): a prostaglandina E1 mantém o canal aberto em cardiopatias dependentes do canal; e o quadro descrito é de PCA.",
    "reference": "Sociedade Brasileira de Pediatria – Persistência do canal arterial no prematuro; AAP Clinical Report (2016)",
    "tags": [
      "persistência do canal arterial",
      "prematuridade",
      "ibuprofeno",
      "neonatologia"
    ],
    "tip": "PCA no prematuro: ibuprofeno/indometacina fecham; prostaglandina mantém aberto."
  },
  {
    "id": "fmj2026-5",
    "module": "Cirurgia",
    "text": "Assinale a opção compatível com a imagem radiológica característica de fecaloma no RX simples de abdome.",
    "options": [
      "imagem em “grão de café”",
      "nível hidro aéreo",
      "pneumoperitônio",
      "presença de fecalito, principalmente no sigmoide e reto",
      "imagem em “miolo de pão”"
    ],
    "correctAnswer": 4,
    "explanation": "Na radiografia simples, o fecaloma aparece como massa de densidade heterogênea, com bolhas de gás entremeadas a material fecal, com aspecto em “miolo de pão”, geralmente no reto e no sigmoide, podendo causar dilatação a montante.",
    "commentary": "Grão de café (A): sinal do volvo de sigmoide.\n\nNível hidroaéreo (B): sinal inespecífico de obstrução intestinal ou íleo.\n\nPneumoperitônio (C): indica perfuração de víscera oca.\n\nFecalito (D): concreção pequena e calcificada, típica do apêndice; não descreve o fecaloma.",
    "reference": "Sociedade Brasileira de Coloproctologia; Radiologia do abdome agudo",
    "tags": [
      "fecaloma",
      "radiografia de abdome",
      "constipação",
      "coloproctologia"
    ],
    "tip": "Fecaloma: “miolo de pão”. Volvo de sigmoide: “grão de café”."
  },
  {
    "id": "hcpa2026-57",
    "module": "Cirurgia",
    "text": "Paciente masculino, de 47 anos, consultou por linfadenomegalia cervical. Informou ser tabagista moderado há 18 anos, não ter tosse, nem apresentar febre ou perda de peso. Ao exame físico, identificou-se nódulo palpável, firme, indolor, com aproximadamente 2,0 cm de diâmetro, na região cervical IIa (grupo jugular superior anterior). Qual a conduta mais adequada?",
    "options": [
      "Realizar punção-biópsia com agulha fina e solicitar exame citopatológico",
      "Realizar ultrassonografia para confirmar o diagnóstico diferencial de massa cervical",
      "Excluir causas infecciosas com exames sorológicos e avaliar cavidade oral, faringe e laringe",
      "Agendar biópsia do linfonodo e solicitar imunofenotipagem da peça"
    ],
    "correctAnswer": 2,
    "explanation": "Adulto tabagista com linfonodo cervical em nível IIa, firme, indolor, de 2 cm: deve-se suspeitar de metástase de carcinoma espinocelular de cabeça e pescoço. Pelo gabarito, o passo inicial é excluir causas infecciosas (sorologias) e examinar a cavidade oral, a faringe e a laringe (nasofibrolaringoscopia) em busca de tumor primário. A punção aspirativa por agulha fina guiada por ultrassom também faz parte da investigação inicial.",
    "commentary": "PAAF com citologia (A): também é etapa recomendada na investigação de massa cervical persistente em adulto, por isso é aceita aqui.\n\nUltrassom para o diferencial (B): ajuda a caracterizar a lesão, mas não substitui o exame das vias aerodigestivas e a PAAF.\n\nBiópsia excisional com imunofenotipagem (D): a biópsia aberta deve ser evitada antes de excluir carcinoma (pode comprometer o tratamento); é reservada à suspeita de linfoma após PAAF inconclusiva.",
    "reference": "AAO-HNS Clinical Practice Guideline: Evaluation of the Neck Mass in Adults (2017)",
    "tags": [
      "massa cervical",
      "linfadenopatia cervical",
      "câncer de cabeça e pescoço",
      "otorrinolaringologia"
    ],
    "alert": "Questão discutível: as diretrizes recomendam exame completo das vias aerodigestivas superiores e PAAF na avaliação inicial de massa cervical em adulto de risco. Mantido o gabarito oficial (C); A também é aceita aqui.",
    "alsoAccepted": [
      0
    ],
    "tip": "Massa cervical em adulto tabagista: examinar boca, faringe e laringe + PAAF; evitar biópsia aberta."
  },
  {
    "id": "hiae2026-35",
    "module": "Pediatria",
    "text": "Menino de 14 anos apresenta febre alta há 7 dias, dor de garganta e exantema maculopapular disseminado. Nega uso recente de antibióticos. Ao exame: exsudato amarelado em amígdalas, linfadenopatia generalizada, esplenomegalia e hepatomegalia discretas. O exantema acomete tronco, face e membros, sem prurido.\n\nConsiderando a principal hipótese diagnóstica, qual achado laboratorial é mais característico?",
    "options": [
      "(A) Anemia normocítica com reticulocitose.",
      "(B) Leucopenia intensa com neutropenia absoluta.",
      "(C) Eosinofilia periférica significativa.",
      "(D) Linfocitose com presença de linfócitos atípicos."
    ],
    "correctAnswer": 3,
    "explanation": "Adolescente com febre prolongada, faringoamigdalite exsudativa, linfadenopatia generalizada e hepatoesplenomegalia: mononucleose infecciosa pelo vírus Epstein-Barr. O achado laboratorial típico é linfocitose com linfócitos atípicos (> 10%), acompanhada de elevação leve de transaminases. A confirmação é por anticorpos heterófilos ou sorologia específica (anti-VCA IgM). O exantema aparece em parte dos casos e é muito frequente após amoxicilina.",
    "commentary": "Anemia com reticulocitose (A): sugere hemólise; anemia hemolítica autoimune é complicação rara da mononucleose, não achado característico.\n\nLeucopenia com neutropenia intensa (B): pode haver neutropenia leve e transitória, mas o padrão é de linfocitose.\n\nEosinofilia (C): sugere parasitose, alergia a fármacos (como DRESS) ou outras causas; não é típica.",
    "reference": "Nelson — Tratado de Pediatria (Epstein-Barr); Red Book (AAP) 2024",
    "tags": [
      "mononucleose infecciosa",
      "Epstein-Barr",
      "linfócitos atípicos",
      "infectologia pediátrica"
    ]
  },
  {
    "id": "hnmd2026-32",
    "module": "Saúde Coletiva",
    "text": "São exemplos de doenças de transmissão direta mediata, EXCETO:",
    "options": [
      "(A) sarampo, tuberculose pulmonar e hanseníase.",
      "(B) hepatite B, vírus da imunodeficiência humana e sarampo.",
      "(C) hepatite B, vírus da imunodeficiência humana e herpes genital.",
      "(D) vírus da imunodeficiência humana, herpes genital e esquistossomose mansônica.",
      "(E) doença de Chagas, cólera e esquistossomose mansônica."
    ],
    "correctAnswer": 4,
    "explanation": "Na transmissão direta, o agente passa do hospedeiro ao suscetível sem intermediários: de forma imediata (contato físico, como relação sexual) ou mediata (por gotículas e secreções em proximidade). Doença de Chagas (vetor), cólera (água e alimentos) e esquistossomose (caramujo e água) são de transmissão indireta, logo são a exceção.",
    "commentary": "Sarampo, tuberculose e hanseníase (A): transmitidos diretamente pelas vias respiratórias.\n\nHepatite B, HIV e sarampo (B): transmissão direta, sem vetor nem veículo ambiental.\n\nHepatite B, HIV e herpes genital (C): transmissão direta por contato com fluidos.\n\nHIV, herpes genital e esquistossomose (D): HIV e herpes são de transmissão direta; a esquistossomose é indireta, mas a única alternativa em que nenhuma das três doenças é de transmissão direta é a E.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "cadeia de transmissão",
      "modos de transmissão"
    ]
  },
  {
    "id": "hob2025-35",
    "module": "Pediatria",
    "text": "Criança, 5 anos, é levada ao consultório pediátrico pela mãe, que relata febre baixa por um dia, seguida por erupção cutânea que começou nas bochechas, dando à criança uma aparência de “face esbofeteada”, e se espalhou para os braços e tronco, com um padrão rendilhado, e sem queixas de sintomas respiratórios ou gastrointestinais. A característica clássica do Exantema associado ao Eritema Infeccioso é:",
    "options": [
      "(A) Exantema Escamoso que aparece primeiro no tronco.",
      "(B) Exantema Vesicular em todo o corpo.",
      "(C) Exantema Maculopapular com aspecto rendilhado nos membros e tronco.",
      "(D) Exantema Pápulo-urticário com prurido intenso."
    ],
    "correctAnswer": 2,
    "explanation": "O eritema infeccioso (quinta doença, parvovírus B19) começa com eritema intenso nas bochechas (face esbofeteada) e evolui com exantema maculopapular rendilhado (reticulado) em tronco e membros, que pode reaparecer com calor ou exercício.",
    "commentary": "Exantema escamoso no tronco (A): não descreve o eritema infeccioso.\n\nExantema vesicular (B): é o da varicela.\n\nPápulo-urticário com prurido intenso (D): sugere reações alérgicas ou estrófulo.",
    "reference": "SBP — Tratado de Pediatria / AAP Red Book (2024)",
    "tags": [
      "infectologia pediátrica",
      "eritema infeccioso",
      "parvovírus B19",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "silvestre2026-43",
    "module": "Pediatria",
    "text": "Um lactente de 4 meses é trazido ao pronto atendimento por aumento de volume intermitente na região inguinal direita, mais evidente quando chora. No exame físico, observa-se massa redutível e indolor no canal inguinal. Qual é a conduta mais adequada?",
    "options": [
      "(A) Aguardar até 1 ano para resolução espontânea",
      "(B) Solicitar ultrassom e acompanhar clinicamente por 6 meses",
      "(C) Realizar herniorrafia eletiva devido ao risco de encarceramento",
      "(D) Iniciar antibioticoterapia profilática",
      "(E) Indicar uso de faixa ou brinco inguinal para conter a protrusão"
    ],
    "correctAnswer": 2,
    "explanation": "Hérnia inguinal na criança (persistência do conduto peritoniovaginal) não regride espontaneamente e tem alto risco de encarceramento, maior nos lactentes. Por isso indica-se correção cirúrgica eletiva logo após o diagnóstico.",
    "commentary": "Aguardar até 1 ano (A): essa conduta vale para hérnia umbilical (até 4–5 anos) e hidrocele comunicante, não para hérnia inguinal.\n\nUSG e acompanhamento por 6 meses (B): o diagnóstico é clínico e esperar aumenta o risco de encarceramento.\n\nAntibiótico profilático (D): sem indicação.\n\nFaixa ou funda (E): não trata e pode lesar estruturas.",
    "reference": "Nelson — Tratado de Pediatria / SBP — Doenças cirúrgicas da criança",
    "tags": [
      "cirurgia pediátrica",
      "hérnia inguinal"
    ]
  },
  {
    "id": "vida2026-24",
    "module": "Cirurgia",
    "text": "Após drenagem pleural por pneumotórax, o acompanhamento revela piora clínica e imagem sugerindo falha do dispositivo. Aponte a complicação mais frequentemente relatada no procedimento:",
    "options": [
      "(A) Lesão do feixe neurovascular intercostal.",
      "(B) Fístula broncopleural tardia.",
      "(C) Empiema pleural imediato.",
      "(D) Posicionamento incorreto do dreno."
    ],
    "correctAnswer": 3,
    "explanation": "A complicação mais frequente da drenagem torácica é o mau posicionamento do dreno (subcutâneo, intrafissural, dobrado ou com orifício fora da cavidade), causa comum de falha na reexpansão.",
    "commentary": "Lesão do feixe intercostal (A): grave, mas menos comum; evitada passando o dreno pela borda superior da costela.\n\nFístula broncopleural tardia (B) e empiema imediato (C): são complicações menos frequentes.",
    "reference": "ATLS — 10ª edição / BTS — Pleural Disease Guideline (2023)",
    "tags": [
      "cirurgia torácica",
      "drenagem torácica",
      "pneumotórax"
    ]
  },
  {
    "id": "habm2026-75",
    "module": "Saúde Coletiva",
    "text": "Qual das situações abaixo não corresponde a uma atribuição típica da Vigilância Sanitária?",
    "options": [
      "(A) Controle de qualidade da água para consumo humano.",
      "(B) Fiscalização da produção e comercialização de medicamentos, alimentos e cosméticos.",
      "(C) Monitoramento de surtos de doenças transmissíveis em escolas e creches.",
      "(D) Inspeção de serviços de saúde, como hospitais e clínicas."
    ],
    "correctAnswer": 2,
    "explanation": "Monitorar surtos de doenças transmissíveis em escolas e creches é atribuição da vigilância epidemiológica, não da sanitária.",
    "commentary": "Qualidade da água (A): ação de vigilância sanitária/ambiental (VIGIAGUA).\n\nFiscalização de medicamentos, alimentos e cosméticos (B) e inspeção de serviços de saúde (D): atribuições típicas da vigilância sanitária.",
    "reference": "Lei 8.080/1990 (art. 6º) / Ministério da Saúde — Guia de Vigilância em Saúde",
    "tags": [
      "saúde coletiva",
      "vigilância sanitária",
      "vigilância epidemiológica"
    ]
  }
];
