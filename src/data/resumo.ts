// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5194;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 1003,
  "Clínica Médica": 1097,
  "Cirurgia": 973,
  "Ginecologia e Obstetrícia": 1013,
  "Saúde Coletiva": 941,
  "Ciências Básicas": 167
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
    "label": "IAMSPE 2025",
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
    "label": "IAMSPE 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
  },
  {
    "label": "ICC-I 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "ICC-II 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "IDOR 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 50
  },
  {
    "label": "INTO 2026",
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
    "key": "IAMSPE",
    "label": "IAMSPE",
    "kind": "Residência",
    "years": "2025–2026",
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
    "key": "ICC-I",
    "label": "ICC-I",
    "kind": "Residência",
    "years": "2026",
    "count": 50
  },
  {
    "key": "ICC-II",
    "label": "ICC-II",
    "kind": "Residência",
    "years": "2026",
    "count": 50
  },
  {
    "key": "IDOR",
    "label": "IDOR",
    "kind": "Residência",
    "years": "2026",
    "count": 50
  },
  {
    "key": "INTO",
    "label": "INTO",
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
  "Saúde Coletiva|HABM": 13,
  "Cirurgia|HUSE": 20,
  "Clínica Médica|HUSE": 20,
  "Pediatria|HUSE": 20,
  "Saúde Coletiva|HUSE": 20,
  "Ginecologia e Obstetrícia|HUSE": 20,
  "Clínica Médica|IAMSPE": 43,
  "Ciências Básicas|IAMSPE": 6,
  "Ginecologia e Obstetrícia|IAMSPE": 41,
  "Cirurgia|IAMSPE": 41,
  "Pediatria|IAMSPE": 42,
  "Saúde Coletiva|IAMSPE": 27,
  "Saúde Coletiva|ICC-I": 10,
  "Clínica Médica|ICC-I": 11,
  "Cirurgia|ICC-I": 8,
  "Ginecologia e Obstetrícia|ICC-I": 11,
  "Pediatria|ICC-I": 10,
  "Saúde Coletiva|ICC-II": 7,
  "Clínica Médica|ICC-II": 11,
  "Ginecologia e Obstetrícia|ICC-II": 12,
  "Cirurgia|ICC-II": 10,
  "Pediatria|ICC-II": 10,
  "Clínica Médica|IDOR": 10,
  "Cirurgia|IDOR": 10,
  "Ginecologia e Obstetrícia|IDOR": 10,
  "Pediatria|IDOR": 10,
  "Saúde Coletiva|IDOR": 10,
  "Clínica Médica|INTO": 15,
  "Cirurgia|INTO": 8,
  "Pediatria|INTO": 10,
  "Ginecologia e Obstetrícia|INTO": 10,
  "Saúde Coletiva|INTO": 7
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
    "id": "tp2020-80",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "Menor com 4 anos de idade é levada ao Pronto-Socoro devido a quadro de intensa dor abdominal, periumbilical e diarreia fétida há cerca de 7 dias. Mãe relata perda de apetite e muitos gases intestinais.\n\nApós exame físico normal, com ruídos hidroaéreos aumentados, sem visceromegalias, qual a hipótese diagnóstica mais provável?",
    "options": [
      "(A) Alergia à proteína do leite de vaca",
      "(B) Giardíase",
      "(C) Infecção urinária",
      "(D) Intoxicação alimentar"
    ],
    "correctAnswer": 1,
    "explanation": "Criança de 4 anos com dor abdominal periumbilical, diarreia fétida, flatulência e perda de apetite: giardíase, parasitose muito prevalente em crianças menores de 10 anos.",
    "commentary": "Alergia à proteína do leite de vaca é mais comum no lactente. Infecção urinária e intoxicação alimentar não explicam o quadro arrastado com má absorção.",
    "reference": "Projeto Diretrizes AMB - Abordagem das Parasitoses Intestinais mais Prevalentes na Infância. / Rev. APS, Juiz de Fora, v. 13, n. 2, p. 231-240, abr./jun. 2010. / Brasil - Secretaria de Vigilância em Saúde, 8. ed. rev. Brasília: Ministério da Saúde, 2010.",
    "tags": [
      "pediatria",
      "parasitoses intestinais"
    ]
  },
  {
    "id": "tp2024-72",
    "topography": "14",
    "topic": "Queimaduras",
    "module": "Cirurgia",
    "text": "Homem de 70kg, queimaduras de 2º e 3º graus (chama direta). Área: tórax frontal/abdome (18%), membro superior direito (9%), face anterior perna direita (9%) e área genital (1%). Extensão (SCQ) e volume em 24h?",
    "options": [
      "(A) 37% de área queimada e 6320mL de soro glicosado.",
      "(B) 37% de área queimada e 5180mL de Ringer Lactato.",
      "(C) 27% de área queimada e 9450mL de Ringer Lactato.",
      "(D) 27% de área queimada e 4305mL de soro glicosado."
    ],
    "correctAnswer": 1,
    "explanation": "Pela regra dos nove do adulto: tórax e abdome anteriores valem 18%, o membro superior inteiro 9%, a face anterior de um membro inferior 9% e o períneo/genitais 1%. A soma é 37% de superfície corporal queimada (contam apenas as queimaduras de segundo e terceiro graus).\n\nPara a reposição nas primeiras 24 horas, o ATLS (10ª edição) usa 2 mL x peso x % de SCQ no adulto, com Ringer lactato: 2 x 70 x 37 = 5180 mL. Metade é infundida nas primeiras 8 horas a partir do momento da queimadura e o restante nas 16 horas seguintes, ajustando pelo débito urinário (cerca de 0,5 mL/kg/h no adulto). A fórmula clássica de Parkland usa 4 mL, e a diretriz atual parte de 2 mL para reduzir a hiper-hidratação.",
    "commentary": "37% com 6320 mL de soro glicosado (A): a área está certa, mas o volume não corresponde à fórmula, e soro glicosado não repõe volume intravascular; o cristaloide indicado é o Ringer lactato.\n\n27% com 9450 mL de Ringer lactato (C): a soma das áreas foi feita errado, e o volume não corresponde a nenhuma das fórmulas com 27%.\n\n27% com 4305 mL de soro glicosado (D): erra a área e o tipo de fluido.",
    "tip": "Queimado adulto: 2 mL x kg x %SCQ de Ringer lactato em 24 h, metade nas primeiras 8 h; alvo de diurese 0,5 mL/kg/h.",
    "reference": "American College of Surgeons. Advanced Trauma Life Support: Student Course Manual. 10th ed. Chicago, IL: American College of Surgeons; 2018. Schaefer TJ, Omar Nunez Lopez. Burn Resuscitation And Management [Internet]. Nih.gov. StatPearls Publishing; 2019. Galvagno SM, Nahmias JT, Young DA. Advanced Trauma Life Support® Update 2019. Anesthesiology Clinics. 2019 Mar;37(1):13–32. Hudspith J, Rayatt S. First aid and treatment of minor burns. BMJ. 2004 Jun 17;328(7454):1487–9.",
    "tags": [
      "queimados",
      "emergência"
    ]
  },
  {
    "id": "tp2019-79",
    "topography": "4.2",
    "topic": "Câncer de próstata",
    "module": "Cirurgia",
    "text": "Homem, 60 anos, com sintomas miccionais leves, procurou atendimento ambulatorial para avaliação prostática. O toque retal mostrou próstata fibroelástica, sem nódulos e com peso estimado de 30 gramas. A dosagem do Antígeno Prostático Específico (PSA) total foi de 11,8 ng/mL (VR: até 4,0 ng/mL) e o exame de sedimento urinário foi normal.\n\nA melhor conduta é:",
    "options": [
      "(A) Tomografia computadorizada da pelve, para melhor avaliação prostática.",
      "(B) Dosagem de enzimas hepáticas que podem interferir com o valor do PSA.",
      "(C) Ultrassonografia transretal com biópsia prostática.",
      "(D) Reavaliação clínica e laboratorial em seis meses."
    ],
    "correctAnswer": 2,
    "explanation": "PSA de 11,8 ng/mL (acima de 10) com próstata pequena (30 g) e sedimento normal: a probabilidade de câncer é alta. Está indicada biópsia prostática guiada por ultrassonografia transretal.",
    "commentary": "Tomografia não diagnostica câncer de próstata. Enzimas hepáticas não interferem no PSA. Reavaliar em 6 meses atrasaria o diagnóstico. Observação: hoje, em muitos serviços, a ressonância multiparamétrica precede a biópsia.",
    "reference": "Campbell-Walsh, Urology, TenthEditionReview, 2012. 9 15",
    "tags": [
      "urologia",
      "câncer de próstata",
      "PSA"
    ]
  },
  {
    "id": "tp2021-92",
    "topography": "5.2",
    "topic": "Rotura prematura de membranas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 45 anos, com 32 semanas de gestação, procura maternidade com queixa de perda de líquido por via vaginal há 6 horas. Nega doenças ou intercorrências no pré-natal. Exame físico: sinais vitais normais, dinâmica uterina ausente; vitalidade fetal preservada; tônus uterino normal. Exame especular: visualização de perda de líquido amniótico claro por orifício cervical externo. A conduta inicial para essa gestante é:",
    "options": [
      "(A) Internação para antibioticoterapia e corticoterapia.",
      "(B) Internação para controle de hemograma e administração de tocolíticos orais.",
      "(C) Alta com orientações sobre abstinência sexual e retornos semanais.",
      "(D) Internação para antibioticoterapia e indução do trabalho de parto."
    ],
    "correctAnswer": 0,
    "explanation": "Diante do quadro de Rotura Prematura de Membranas Ovulares (RPMO) pré-termo (32 semanas) sem sinais associados de corioamnionite (febre, taquicardia materno-fetal, secreção purulenta com odor), a conduta imediata preconizada é a internação para instituição de corticoterapia (para amparo da maturidade pulmonar e cerebral fetal) e antibioticoterapia de latência.",
    "commentary": "Entre as 24 e 34 semanas de idade gestacional em pacientes com RPMO sem sinais de infecção ou sofrimento fetal agudo, adota-se conduta conservadora sob rigorosa vigilância de infecção ovular. A conduta inicial é a internação para administração de corticoides (betametasona ou dexametasona) e cursos antibióticos protetivos de latência (ampicilina, eritromicina/azitromicina), objetivando estender o período gestacional até as 34 semanas, quando se procede ao parto.",
    "reference": "Tratado de Obstetrícia FEBRASGO. Rio de Janeiro: Elsevier, 2018.",
    "tags": [
      "obstetrícia",
      "ruptura de membranas",
      "prematuridade"
    ]
  },
  {
    "id": "tp2025-113",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Durante uma semana, uma UBS identificou aumento expressivo de atendimentos com quadros de febre, mialgia, cefaleia e exantema em moradores do mesmo bairro, localizado próximo a um terreno baldio com histórico de acúmulo de lixo e água parada. Com base na suspeita epidemiológica, qual deve ser a principal hipótese diagnóstica e a primeira medida da investigação?",
    "options": [
      "(A) Surto de meningite meningocócica – Iniciar quimioprofilaxia em todos os casos suspeitos.",
      "(B) Surto de sarampo – Suspender atividades escolares e iniciar vacinação em bloqueio.",
      "(C) Surto de leptospirose – Coletar sorologia e aguardar confirmação laboratorial para ação de campo.",
      "(D) Surto de arbovirose (ex.: dengue) – Notificar imediatamente e realizar investigação entomológica e ambiental."
    ],
    "correctAnswer": 3,
    "explanation": "O padrão sintomático agudo típico (febre, cefaleia, mialgia e exantema) atrelado a nichos geográficos com acúmulo hídrico orienta o alerta de surto por arboviroses (dengue), exigindo pronta notificação e controle de vetores.",
    "commentary": "O acúmulo de detritos em terreno adjacente compõe criatório abundante para ovos do vetor Aedes aegypti. A hipótese primordial é arbovirose. A vigilância epidemiológica ágil proíbe postergar ações de eliminação ou bloqueio à espera de resultados laboratoriais tardios; impõe-se a emissão do alerta de surto e a varredura física entomológica territorial urbana de eliminação de nichos de reprodução do mosquito.",
    "reference": "Ministério da Saúde. Guia de Vigilância em Saúde. Brasília: MS, 2022; Investigação de surtos de arboviroses, OPAS, 2021.",
    "tags": [
      "vigilância epidemiológica",
      "infectologia"
    ]
  },
  {
    "id": "tp2026-11",
    "topography": "14",
    "topic": "Crise hipertensiva",
    "module": "Ciências Básicas",
    "text": "Um paciente de 55 anos é atendido no pronto-socorro com quadro de crise hipertensiva associada a taquicardia. Durante a avaliação, observa-se aumento do débito cardíaco como um dos principais determinantes da elevação pressórica. Qual receptor está mais diretamente envolvido nesse caso?",
    "options": [
      "(A) Receptor α1",
      "(B) Receptor α2",
      "(C) Receptor β1",
      "(D) Receptor β2"
    ],
    "correctAnswer": 2,
    "explanation": "Pressão arterial é débito cardíaco multiplicado pela resistência vascular periférica, e o débito é frequência cardíaca vezes volume sistólico. O enunciado diz que o aumento da pressão vem do débito, com taquicardia.\n\nO receptor que aumenta a frequência (efeito cronotrópico) e a força de contração (efeito inotrópico) é o β1, predominante no coração, estimulado pela noradrenalina e pela adrenalina. O β1 também está nas células justaglomerulares e estimula a liberação de renina. É o receptor bloqueado pelos betabloqueadores cardiosseletivos, como metoprolol e atenolol.",
    "commentary": "Receptor α1 (A): fica na musculatura lisa dos vasos e eleva a pressão por vasoconstrição, isto é, pelo aumento da resistência periférica, não do débito.\n\nReceptor α2 (B): atua sobretudo na terminação pré-sináptica e no sistema nervoso central, inibindo a liberação de noradrenalina; reduz a atividade simpática (base da ação da clonidina).\n\nReceptor β2 (D): causa broncodilatação e vasodilatação em alguns leitos, como o músculo esquelético; seu efeito cardíaco é pequeno.",
    "tip": "β1 = coração (FC e contratilidade) e renina; β2 = brônquios e vasodilatação; α1 = vasoconstrição; α2 = freio pré-sináptico.",
    "reference": "COSTANZO, L. S. Fisiologia. 6ª ed. Elsevier.",
    "tags": [
      "fisiologia",
      "farmacologia",
      "cardiologia"
    ]
  },
  {
    "id": "enamed-2026-83",
    "topography": "6.1",
    "topic": "Fibromialgia",
    "module": "Clínica Médica",
    "text": "Mulher de 48 anos procurou uma Unidade Básica de Saúde (UBS) devido a dor crônica generalizada persistente. Relata que, em consulta com outro médico, recebeu o diagnóstico de fibromialgia e que, desde então, tem feito diversos tratamentos, mas sem resultados. Diante disso, a paciente solicita a prescrição de Cannabis medicinal.\n\nQual é o papel do médico da UBS em relação ao uso da Cannabis medicinal nesse caso?",
    "options": [
      "(A) Prescrevê-la, visto que ela consta na relação nacional de medicamentos excepcionais do SUS.",
      "(B) Solicitar autorização do Conselho Regional de Medicina para sua prescrição no SUS.",
      "(C) Informar que faltam evidências que sustentem seu uso e sua prescrição no SUS.",
      "(D) Comunicar que seu uso e sua prescrição no SUS devem ocorrer mediante autorização judicial."
    ],
    "correctAnswer": 2,
    "explanation": "O canabidiol (e produtos de Cannabis) não integra a RENAME nem tem evidência de boa qualidade para o tratamento da fibromialgia, e não há protocolo no SUS para essa indicação.\n\nO papel do médico é informar com honestidade a falta de evidências e de previsão de prescrição no SUS, reforçando as medidas com evidência: exercício físico, educação em dor, abordagem psicológica e fármacos como amitriptilina ou duloxetina.",
    "commentary": "Não consta da relação de medicamentos excepcionais do SUS. A prescrição não depende de autorização do CRM. A via judicial não é o papel do médico na consulta. (Gabarito preliminar do INEP.)",
    "reference": "CONITEC / Diretrizes brasileiras para fibromialgia (SBR)",
    "tags": [
      "reumatologia",
      "ética médica",
      "dor crônica"
    ]
  },
  {
    "id": "hosbos2027-47",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 30 anos queixando-se de secreção amarelada, de odor fétido. O esfregaço do conteúdo vaginal demonstrou uma alta adesão entre as estruturas (clue cells), o Whiff test veio positivo.\n\nAssinale a alternativa que representa o diagnóstico e o provável valor de pH encontrado na secreção.",
    "options": [
      "(A) Vaginite descamativa; pH > 5.",
      "(B) Tricomoníase; pH > 5.",
      "(C) Candidíase; pH < 4,5.",
      "(D) Vaginose bacteriana; pH de 5.",
      "(E) Vaginose citolítica; pH 3,5."
    ],
    "correctAnswer": 3,
    "explanation": "Corrimento acinzentado ou amarelado com odor fétido, clue cells (células-alvo) e teste das aminas (Whiff) positivo preenchem os critérios de Amsel para vaginose bacteriana.\n\nO quarto critério é o pH vaginal acima de 4,5, compatível com o valor de 5. O tratamento é metronidazol.",
    "commentary": "Vaginite descamativa (A): inflamatória, com leucócitos e células parabasais, sem clue cells.\n\nTricomoníase (B): pode ter pH > 5 e Whiff positivo, mas o achado é o protozoário móvel, não as clue cells.\n\nCandidíase (C): pH < 4,5, corrimento grumoso e prurido; pseudo-hifas, sem odor.\n\nVaginose citolítica (E): excesso de lactobacilos com lise celular, pH ácido, sem clue cells nem odor.",
    "reference": "PCDT para Atenção Integral às Pessoas com IST — Ministério da Saúde, 2022 / Critérios de Amsel",
    "tags": [
      "ginecologia",
      "vaginose bacteriana",
      "critérios de Amsel",
      "corrimento vaginal"
    ]
  },
  {
    "id": "usprp2025-29",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Ao realizar o cadastro de uma pessoa na área de abrangência da Unidade de Saúde da Família, a agente comunitária de saúde (ACS) pergunta sobre a sua a sexualidade. Ela responde ter nascido mulher, mas se reconhece como homem e deseja sexualmente mulheres.\n\nComo a ACS deve registrar, no cadastro, a identidade de gênero e a orientação sexual desta pessoa?",
    "options": [
      "(A) Homem, transgênero, homossexual.",
      "(B) Homem, cisgênero, homossexual.",
      "(C) Homem, transgênero, heterossexual.",
      "(D) Homem, cisgênero, heterossexual."
    ],
    "correctAnswer": 2,
    "explanation": "A identidade de gênero é como a pessoa se reconhece: nasceu com sexo designado feminino e se reconhece como homem, portanto é um homem transgênero. A orientação sexual refere-se a quem se sente atraído: homem que deseja mulheres é heterossexual.\n\nO registro correto respeita a autodeclaração: homem, transgênero, heterossexual.",
    "commentary": "Homem transgênero homossexual (A): a orientação é pelo gênero dele (homem); atração por mulheres é heterossexual.\n\nHomem cisgênero homossexual (B): cisgênero é quem se identifica com o sexo designado ao nascer, e a orientação também está errada.\n\nHomem cisgênero heterossexual (D): ele não é cisgênero.",
    "reference": "Política Nacional de Saúde Integral LGBT (Ministério da Saúde) / e-SUS APS — Cadastro individual",
    "tags": [
      "saúde coletiva",
      "identidade de gênero",
      "orientação sexual",
      "saúde LGBT",
      "atenção primária"
    ]
  },
  {
    "id": "unimedpb2026-1",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Menina de 6 anos com história de febre alta há 3 dias, conjuntivite sem secreção purulenta, tosse seca e coriza. Nas últimas 24 horas surgiram manchas pequenas esbranquiçadas na mucosa jugal e, no dia seguinte, exantema maculopapular que iniciou na face e se espalhou de forma craniocaudal, confluentes no tronco e discretos nos membros. Calendário vacinal incompleto. Qual o diagnóstico mais provável?",
    "options": [
      "Exantema súbito (HHV-6)",
      "Rubéola",
      "Eritema infeccioso (Parvovírus B19)",
      "Sarampo",
      "Dengue"
    ],
    "correctAnswer": 3,
    "explanation": "Pródromo catarral intenso (febre alta, tosse, coriza e conjuntivite não purulenta) seguido de manchas esbranquiçadas na mucosa jugal — as manchas de Koplik, patognomônicas — e, um a dois dias depois, exantema maculopapular de progressão craniocaudal que conflui no tronco. Somado ao calendário vacinal incompleto (sem as duas doses de tríplice viral), o diagnóstico é sarampo.",
    "commentary": "Exantema súbito (A): acomete lactentes de 6 meses a 2 anos; a febre alta some de repente e só então aparece o exantema, sem pródromo catarral importante.\n\nRubéola (B): febre baixa, bom estado geral, linfonodos retroauriculares e occipitais; o exantema é rosado, pouco confluente e some em cerca de 3 dias.\n\nEritema infeccioso (C): face esbofeteada, depois exantema rendilhado em tronco e membros que reaparece com calor ou exercício; sem tríade catarral.\n\nDengue (E): febre, mialgia, dor retro-orbitária e exantema que costuma surgir na defervescência; não há manchas de Koplik.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (sarampo) / SBP — Doenças exantemáticas",
    "tags": [
      "doenças exantemáticas",
      "sarampo",
      "manchas de Koplik",
      "vacinação"
    ],
    "tip": "Tosse + coriza + conjuntivite + Koplik = sarampo. Exantema craniocaudal e confluente."
  },
  {
    "id": "hpp2026-1",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Homem, 59 anos, tabagista, hipertenso, apresenta dor torácica súbita há 90 minutos. O ECG mostra supradesnivelamento do segmento ST em parede anterior. Ele está em um hospital do interior, e o centro de referência mais próximo para angioplastia fica a 2 horas de distância de ambulância. Qual a conduta imediata mais adequada?",
    "options": [
      "Transferir o paciente para o centro de referência após administrar AAS e Clopidogrel.",
      "Administrar AAS, Clopidogrel, Enoxaparina e realizar trombólise imediata.",
      "Realizar trombólise imediata, evitando outras terapias antitrombóticas pelo risco de sangramento.",
      "Seriar troponina para definir necessidade de transporte para o centro de referência."
    ],
    "correctAnswer": 1,
    "explanation": "IAM com supra de ST anterior, 90 minutos de dor, num hospital sem hemodinâmica e a 2 horas do centro de referência só de transporte. Somando o tempo de chegada, preparo e abertura da artéria, o tempo porta-balão previsto passa com folga dos 120 minutos aceitos para angioplastia primária.\n\nNesse cenário a escolha é a estratégia fármaco-invasiva: fibrinólise no próprio hospital (meta porta-agulha ≤ 30 minutos), sempre acompanhada de dupla antiagregação (AAS + clopidogrel) e anticoagulação (enoxaparina), e depois transferência para cateterismo em 2–24 horas (ou resgate, se a trombólise falhar).",
    "commentary": "Transferir só com AAS e clopidogrel (A): o atraso previsto passa de 120 minutos; transferir sem trombolisar adia a reperfusão e aumenta a área de necrose.\n\nTrombólise sem outros antitrombóticos (C): o fibrinolítico isolado tem mais reoclusão; AAS, clopidogrel e anticoagulante reduzem mortalidade e reinfarto, com aumento aceitável de sangramento.\n\nSeriar troponina (D): no IAM com supra o diagnóstico é clínico-eletrocardiográfico; esperar marcador só atrasa a reperfusão.",
    "reference": "Diretriz da SBC sobre IAM com supradesnivelamento do segmento ST / ESC 2023 — Síndromes coronarianas agudas",
    "tags": [
      "infarto agudo do miocárdio",
      "IAMCSST",
      "trombólise",
      "estratégia fármaco-invasiva"
    ],
    "tip": "Angioplastia em > 120 min? Trombolisa na origem com AAS + clopidogrel + enoxaparina."
  },
  {
    "id": "famema2025-4",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Paciente de 24 anos chega à unidade de saúde com quadro sugestivo de TEP. É correto afirmar que é fator de risco alto a identificação de",
    "options": [
      "gestação.",
      "antecedente de trombose venosa profunda.",
      "varizes em membros inferiores.",
      "uso de anticoncepcional oral."
    ],
    "correctAnswer": 1,
    "explanation": "Entre os fatores de risco para tromboembolismo venoso, o antecedente de trombose venosa profunda ou TEP é um dos mais fortes: a recorrência é alta, sobretudo após evento não provocado. Nas tabelas de estratificação (ESC), TEV prévio aparece entre os fatores de risco fortes ou moderados, e ele pontua nos escores de Wells e Genebra.",
    "commentary": "Gestação (A): aumenta o risco de TEV, mas é classificada como fator de risco moderado/fraco, inferior ao antecedente de TVP.\n\nVarizes de membros inferiores (C): fator de risco fraco.\n\nAnticoncepcional oral (D): fator de risco moderado (estrogênio aumenta fatores pró-coagulantes), menos importante que o evento prévio.",
    "tip": "TEV prévio, fratura de membro inferior, artroplastia de quadril/joelho, trauma maior e lesão medular são fatores fortes; gestação, ACO e varizes pesam menos.",
    "reference": "Konstantinides SV et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J, 2020.",
    "tags": [
      "tromboembolismo pulmonar",
      "trombose venosa profunda",
      "fatores de risco"
    ]
  },
  {
    "id": "famema2026-86",
    "topography": "5.2",
    "topic": "Puerpério",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual característica distingue a depressão puerperal dos quadros depressivos fora do período de pós-parto?",
    "options": [
      "Baixa serotonina sérica em amostra sanguínea da artéria placentária.",
      "Alucinações auditivas envolvendo choro persistente do bebê.",
      "Comprometimento da relação mãe-bebê, com sentimento de incapacidade e medo de prejudicar ou agredir o bebê.",
      "Histórico familiar e pessoal de depressão e tentativa de suicídio."
    ],
    "correctAnswer": 2,
    "explanation": "O que mais distingue a depressão pós-parto é o impacto na relação mãe-bebê: a mãe se sente incapaz de cuidar, culpada por não sentir o que esperava pelo filho, ansiosa com a saúde dele e pode ter pensamentos intrusivos de causar dano ao bebê (geralmente egodistônicos, que ela rejeita e teme). Esse comprometimento do vínculo e do cuidado é o foco de atenção e de tratamento.",
    "commentary": "Serotonina baixa na artéria placentária (A): não há exame laboratorial diagnóstico de depressão pós-parto.\n\nAlucinações auditivas com choro do bebê (B): alucinações indicam psicose puerperal, emergência psiquiátrica, e não caracterizam a depressão pós-parto.\n\nHistória familiar e pessoal de depressão e suicídio (D): são fatores de risco, presentes também em depressão fora do puerpério; não distinguem os quadros.",
    "tip": "Depressão pós-parto: humor deprimido + culpa e incapacidade no cuidado do bebê, medo de machucá-lo. Rastreio: escala de Edimburgo (EPDS).",
    "reference": "American Psychiatric Association. DSM-5-TR, 2022. ACOG Clinical Practice Guideline nº 4 – Screening and Diagnosis of Mental Health Conditions During Pregnancy and Postpartum, 2023.",
    "tags": [
      "depressão pós-parto",
      "vínculo mãe-bebê",
      "puerpério"
    ]
  },
  {
    "id": "hsrc2026-14",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Uma menina de 3 anos de idade é avaliada com febre há dois dias, tosse produtiva e taquipneia leve, mas boa aceitação alimentar. Sem sinais de desconforto respiratório grave, o pediatra considera pneumonia adquirida na comunidade (PAC) não complicada. Nesse caso, a conduta diagnóstica mais adequada, segundo as diretrizes da SBP e Ministério da Saúde, é",
    "options": [
      "Solicitar hemocultura e radiografia de tórax para confirmação.",
      "Solicitar procalcitonina sérica para diferenciar infecção bacteriana.",
      "Aguardar resultados laboratoriais antes de prescrever antibióticos.",
      "Indicar internação para coleta de exames e suporte venoso",
      "Iniciar antibioticoterapia empírica e reavaliar em 48 a 72 h."
    ],
    "correctAnswer": 4,
    "explanation": "Criança com pneumonia comunitária não complicada, sem sinais de gravidade e com boa aceitação: o diagnóstico é clínico (febre, tosse e taquipneia) e o tratamento é ambulatorial.\n\nInicia-se antibiótico empírico (amoxicilina) e reavalia-se em 48–72 horas. Radiografia e exames laboratoriais não são necessários de rotina nesses casos.",
    "commentary": "Hemocultura e radiografia (A): não são necessárias para confirmar pneumonia não complicada tratada em ambulatório.\n\nProcalcitonina (B): não é exame de rotina para decidir o tratamento nesses casos.\n\nAguardar exames (C): atrasaria o tratamento sem benefício.\n\nInternação (D): reservada para sinais de gravidade (tiragem, hipoxemia, recusa alimentar, idade < 2 meses, complicações).",
    "reference": "SBP — Pneumonia adquirida na comunidade na infância / Ministério da Saúde (AIDPI)",
    "tags": [
      "pneumonia adquirida na comunidade",
      "pneumonia infantil",
      "tratamento ambulatorial"
    ],
    "tip": "PAC infantil sem gravidade: diagnóstico clínico, amoxicilina e reavaliar em 48–72 h."
  },
  {
    "id": "amrigs2025-37",
    "module": "Cirurgia",
    "text": "Sobre a hemorragia digestiva alta por úlcera péptica, assinale a alternativa que apresenta risco elevado de ressangramento.",
    "options": [
      "Úlcera Forrest IIc.",
      "Úlcera na grande curvatura gástrica.",
      "Úlcera na parede posterior do bulbo.",
      "Necessidade de transfusão de 3U de concentrado de hemácias."
    ],
    "correctAnswer": 2,
    "explanation": "Úlceras na parede posterior do bulbo duodenal ficam sobre a artéria gastroduodenal, vaso calibroso: têm alto risco de ressangramento e de falha do tratamento endoscópico. O mesmo vale para úlceras altas na pequena curvatura (artéria gástrica esquerda).",
    "commentary": "Forrest IIc (A): base com hematina (mancha plana), risco de ressangramento baixo (<10%).\n\nGrande curvatura (B): não é sítio de alto risco; a pequena curvatura alta é que preocupa.\n\nTransfusão de 3 U (D): a necessidade de transfusão entra nos escores de gravidade, mas não é um fator anatômico clássico de ressangramento como a parede posterior do bulbo.",
    "reference": "ESGE Guideline — Non-variceal upper GI hemorrhage (2021) / Sabiston",
    "tags": [
      "hemorragia digestiva alta",
      "úlcera péptica",
      "classificação de Forrest",
      "artéria gastroduodenal"
    ],
    "tip": "Úlcera de parede posterior do bulbo = artéria gastroduodenal = alto risco."
  },
  {
    "id": "cerman2025-44",
    "topography": "5.2",
    "topic": "Gravidez ectópica",
    "module": "Ginecologia e Obstetrícia",
    "text": "São fatores de risco para gravidez ectópica:",
    "options": [
      "(A) Endometriose, mioma submucoso.",
      "(B) Tabagismo, uso de pílula de progesterona.",
      "(C) Multiparidade, anticoncepção de emergência.",
      "(D) DIU, Anticoncepcional combinada de baixa dose."
    ],
    "correctAnswer": 1,
    "explanation": "Fatores de risco para gravidez ectópica: ectópica prévia, cirurgia tubária, doença inflamatória pélvica, infertilidade e reprodução assistida, tabagismo (altera a motilidade tubária), idade > 35 anos e contracepção que falha com mais frequência na tuba — DIU e pílula só de progestagênio (que reduz a motilidade tubária).",
    "commentary": "Endometriose e mioma submucoso (A): a endometriose pode aumentar o risco discretamente, mas o mioma submucoso não é fator.\n\nMultiparidade e contracepção de emergência (C): não são fatores de risco reconhecidos.\n\nDIU e anticoncepcional combinado (D): o DIU é fator (se falhar, a gestação tem maior chance de ser ectópica), mas o combinado inibe a ovulação e protege.",
    "reference": "FEBRASGO — Gravidez ectópica (Protocolo nº 22, 2021)",
    "tags": [
      "gravidez ectópica",
      "fatores de risco",
      "tabagismo",
      "progestagênio"
    ]
  },
  {
    "id": "cerman2026-80",
    "topography": "2.2",
    "topic": "Febre reumática",
    "module": "Pediatria",
    "text": "São critérios maiores para o diagnóstico de febre reumática, EXCETO:",
    "options": [
      "(A) Coreia.",
      "(B) Artralgia.",
      "(C) Cardite.",
      "(D) Poliartrite."
    ],
    "correctAnswer": 1,
    "explanation": "A pergunta pede a EXCEÇÃO. Critérios maiores de Jones: cardite, poliartrite (ou monoartrite/poliartralgia em populações de risco moderado/alto), coreia de Sydenham, eritema marginado e nódulos subcutâneos. A artralgia é critério menor (em populações de baixo risco).",
    "commentary": "Coreia (A): critério maior.\n\nCardite (C): critério maior (clínica ou subclínica, ao ecocardiograma).\n\nPoliartrite (D): critério maior.",
    "reference": "Critérios de Jones revisados (AHA, 2015) / Diretrizes Brasileiras para Diagnóstico, Tratamento e Prevenção da Febre Reumática (SBC)",
    "tags": [
      "febre reumática",
      "critérios de Jones",
      "artralgia"
    ]
  },
  {
    "id": "fubog2025-25",
    "module": "Pediatria",
    "text": "As áreas de avaliação do desenvolvimento neuropsicomotor segundo o teste de Gesell são:",
    "options": [
      "Motora grosseira, motora fina, pessoal-social e emocional",
      "Motora grosseira, motora fina, cognitiva e emocional",
      "Motora grosseira, cognitiva, social e linguagem",
      "Motora grosseira, motora fina, pessoal-social e linguagem"
    ],
    "correctAnswer": 3,
    "explanation": "Arnold Gesell descreveu quatro áreas (campos) do comportamento para avaliar o desenvolvimento neuropsicomotor: motora (grosseira e fina — em algumas versões, motora e adaptativa), linguagem e pessoal-social. A alternativa D traz as áreas usadas em instrumentos derivados (como o Denver II): motora grosseira, motora fina, pessoal-social e linguagem.",
    "commentary": "Com área emocional (A e B): a área emocional não é um dos domínios avaliados.\n\nSem motora fina e com área cognitiva (C): falta a motricidade fina, e a área cognitiva não é domínio separado nessa classificação.",
    "reference": "Gesell A, Amatruda CS. Diagnóstico do desenvolvimento; Sociedade Brasileira de Pediatria – Manual de Puericultura",
    "tags": [
      "desenvolvimento neuropsicomotor",
      "teste de Gesell",
      "puericultura"
    ],
    "tip": "Áreas do desenvolvimento: motora grosseira, motora fina/adaptativa, linguagem e pessoal-social."
  },
  {
    "id": "viv2026-12",
    "module": "Clínica Médica",
    "text": "A causa mais comum de hiponatremia euvolêmica na prática clínica, frequentemente associada a neoplasias ou doenças do sistema nervoso central, é:",
    "options": [
      "Insuficiência adrenal primária",
      "Síndrome da Secreção Inapropriada do Hormônio Antidiurético (SIADH)",
      "Uso de diuréticos tiazídicos",
      "Polidipsia psicogênica"
    ],
    "correctAnswer": 1,
    "explanation": "A síndrome da secreção inapropriada de ADH é a causa mais comum de hiponatremia euvolêmica. Associa-se a neoplasias (especialmente carcinoma de pequenas células de pulmão), doenças do SNC (AVC, meningite, trauma), doenças pulmonares, fármacos (ISRS, carbamazepina, ciclofosfamida) e dor/pós-operatório. Laboratorialmente: hiponatremia hipotônica, urina inapropriadamente concentrada (> 100 mOsm/kg) e sódio urinário > 30–40 mEq/L.",
    "commentary": "Insuficiência adrenal primária (A): cursa com hipovolemia (perda de sódio por falta de aldosterona).\n\nDiuréticos tiazídicos (C): causa frequente, mas classicamente associada a hipovolemia (ou euvolemia aparente), não a neoplasias e doenças do SNC.\n\nPolidipsia psicogênica (D): causa euvolêmica, mas com urina diluída (< 100 mOsm/kg) e bem menos frequente.",
    "reference": "European Clinical Practice Guideline on Hyponatraemia (2014)",
    "tags": [
      "hiponatremia",
      "SIADH",
      "distúrbios hidroeletrolíticos",
      "nefrologia"
    ],
    "tip": "Hiponatremia euvolêmica com urina concentrada: SIADH."
  },
  {
    "id": "viv2026-94",
    "module": "Saúde Coletiva",
    "text": "Paciente, sexo masculino, 45 anos, diabético e hipertenso, tem LDL-c de 160 mg/dL. A meta terapêutica e a conduta de prevenção secundária/primária de alto risco é:",
    "options": [
      "Apenas dieta e exercícios físicos por 6 meses",
      "Iniciar estatina de alta potência e mudanças no estilo de vida",
      "Iniciar fibrato para reduzir o LDL-c",
      "Não tratar, pois o paciente é assintomático"
    ],
    "correctAnswer": 1,
    "explanation": "Homem de 45 anos com diabetes e hipertensão e LDL-c de 160 mg/dL: pela Diretriz Brasileira de Dislipidemias, o diabético com fatores de risco ou estratificadores é de alto risco cardiovascular, com meta de LDL-c < 70 mg/dL (redução ≥ 50%). Indica-se estatina de alta potência (atorvastatina 40–80 mg ou rosuvastatina 20–40 mg), associada a mudanças no estilo de vida.",
    "commentary": "Apenas dieta e exercícios por 6 meses (A): no alto risco, a estatina é iniciada junto com as mudanças de estilo de vida.\n\nFibrato para reduzir LDL (C): fibratos agem sobre os triglicerídeos; o tratamento do LDL é estatina.\n\nNão tratar por ser assintomático (D): a prevenção é justamente para quem ainda não teve evento.",
    "reference": "Sociedade Brasileira de Cardiologia – Atualização da Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose (2017, atualização 2025)",
    "tags": [
      "dislipidemia",
      "estatina",
      "risco cardiovascular",
      "diabetes mellitus"
    ],
    "tip": "Diabético com fatores de risco: alto risco → estatina de alta potência, LDL < 70."
  },
  {
    "id": "hcpa2026-50",
    "module": "Cirurgia",
    "text": "Qual a causa mais provável de sangramento digestivo alto com instabilidade hemodinâmica em um paciente masculino, de 65 anos?",
    "options": [
      "Úlcera péptica sangrante",
      "Esofagite erosiva",
      "Neoplasia gástrica",
      "Laceração de Mallory-Weiss"
    ],
    "correctAnswer": 0,
    "explanation": "A causa mais comum de hemorragia digestiva alta, inclusive com instabilidade hemodinâmica, é a úlcera péptica (gástrica ou duodenal), sobretudo associada a AINE e H. pylori. Em cirróticos, as varizes esofágicas são causa importante.",
    "commentary": "Esofagite erosiva (B): causa sangramento geralmente leve e crônico.\n\nNeoplasia gástrica (C): costuma causar sangramento crônico e anemia, raramente instabilidade.\n\nMallory-Weiss (D): sangramento após vômitos, em geral autolimitado.",
    "reference": "ACG Clinical Guideline: Upper GI and Ulcer Bleeding (2021)",
    "tags": [
      "hemorragia digestiva alta",
      "úlcera péptica",
      "gastroenterologia"
    ],
    "tip": "HDA: úlcera péptica é a causa mais comum."
  },
  {
    "id": "hiae2026-38",
    "module": "Pediatria",
    "text": "Lactente de 5 meses é admitido com febre há 6 dias, conjuntivite bilateral não purulenta, língua em framboesa, exantema polimorfo e edema de mãos e pés. Exames: PCR 120 mg/L, plaquetas 600.000/mm³ e leucocitose. O ecocardiograma no 6º dia mostra escore-Z de 2,7 na artéria coronária direita.\n\nDe acordo com as diretrizes da American Heart Association (AHA) de 2024, qual terapêutica está indicada nos pacientes classificados como de alto risco nessa doença?",
    "options": [
      "(A) Imunoglobulina intravenosa 2 g/kg + corticoterapia ou agentes biológicos, associada ao ácido acetilsalicílico.",
      "(B) Imunoglobulina intravenosa 1 g/kg + corticoterapia ou agentes biológicos, associada ao ácido acetilsalicílico.",
      "(C) Imunoglobulina intravenosa 2 g/kg + ácido acetilsalicílico.",
      "(D) Imunoglobulina intravenosa 1 g/kg + ácido acetilsalicílico."
    ],
    "correctAnswer": 0,
    "explanation": "Doença de Kawasaki em lactente menor de 6 meses, já com dilatação coronariana (escore-Z ≥ 2,5) ao diagnóstico: grupo de alto risco para aneurismas e resistência à imunoglobulina. A AHA (2024) recomenda, além do tratamento padrão — imunoglobulina IV 2 g/kg em dose única e AAS —, terapia adjuvante primária com corticoide (ou, alternativamente, agentes biológicos como infliximabe) para reduzir a progressão coronariana.",
    "commentary": "Imunoglobulina 1 g/kg (B e D): a dose recomendada é 2 g/kg em infusão única; 1 g/kg é subdose.\n\nImunoglobulina 2 g/kg + AAS isoladamente (C): é o tratamento do paciente de baixo risco; no alto risco recomenda-se intensificar com corticoide ou biológico.",
    "reference": "AHA Scientific Statement — Update on Diagnosis and Management of Kawasaki Disease (Jone et al., Circulation 2024)",
    "tags": [
      "doença de Kawasaki",
      "imunoglobulina",
      "aneurisma coronariano",
      "reumatologia pediátrica"
    ]
  },
  {
    "id": "hnmd2026-44",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma pessoa de 17 anos é avaliada por amenorreia primária. Apresenta desenvolvimento mamário normal, pelos pubianos presentes e ausência de vagina ao exame físico. Ultrassonografia pélvica revela ausência de útero. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Síndrome de Kallmann.",
      "(B) Hiperplasia adrenal congênita.",
      "(C) Síndrome de Mayer-Rokitansky-Küster-Hauser.",
      "(D) Síndrome de Morris.",
      "(E) Disgenesia gonadal."
    ],
    "correctAnswer": 2,
    "explanation": "Amenorreia primária com mamas e pelos pubianos normais, ausência de vagina e de útero: agenesia mülleriana (síndrome de Mayer-Rokitansky-Küster-Hauser), com cariótipo 46,XX e ovários funcionantes.\n\nO principal diferencial é a insensibilidade completa aos androgênios, que tem pelos escassos.",
    "commentary": "Síndrome de Kallmann (A): hipogonadismo hipogonadotrófico, sem desenvolvimento mamário, com útero presente.\n\nHiperplasia adrenal congênita (B): virilização, com útero presente na mulher 46,XX.\n\nSíndrome de Morris (D): insensibilidade completa aos androgênios; tem mamas, mas os pelos pubianos são escassos ou ausentes (46,XY).\n\nDisgenesia gonadal (E): ausência de desenvolvimento puberal, com útero presente.",
    "reference": "Febrasgo — Tratado de Ginecologia / ACOG Committee Opinion 728: Müllerian Agenesis",
    "tags": [
      "ginecologia",
      "amenorreia primária",
      "síndrome de Mayer-Rokitansky-Küster-Hauser"
    ]
  },
  {
    "id": "hob2025-59",
    "module": "Cirurgia",
    "text": "As fístulas são comunicações anormais entre superfícies epitelizadas, podendo se formar entre órgãos do mesmo sistema ou entre sistemas diferentes. Elas são frequentemente adquiridas, resultado de traumas, intervenções cirúrgicas ou condições patológicas subjacentes. Um dos mais comuns predisponentes ao desenvolvimento de fístulas adquiridas é:",
    "options": [
      "(A) Presença de hemorragia ativa.",
      "(B) Doença intestinal intrínseca, como a Doença de Crohn.",
      "(C) Infecções de pele.",
      "(D) Exposição a altas temperaturas."
    ],
    "correctAnswer": 1,
    "explanation": "Entre os fatores que predispõem a fístulas adquiridas (especialmente enterocutâneas e entero-entéricas) estão doença intestinal intrínseca (doença de Crohn, por seu caráter transmural), radioterapia, neoplasia, infecção, desnutrição, obstrução distal e corpo estranho.",
    "commentary": "Hemorragia ativa (A): não é fator predisponente clássico de fístula.\n\nInfecções de pele (C): não predispõem a fístulas intestinais.\n\nAltas temperaturas (D): não é fator relacionado.",
    "reference": "Sabiston — Tratado de Cirurgia / Schwartz — Princípios de Cirurgia",
    "tags": [
      "cirurgia geral",
      "fístulas",
      "doença de Crohn"
    ]
  },
  {
    "id": "silvestre2026-67",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na vaginose bacteriana, a alternativa medicamentosa ao tratamento com metronidazol é o (a):",
    "options": [
      "(A) Secnidazol",
      "(B) Miconazol",
      "(C) Clindamicina",
      "(D) Fenticonazol",
      "(E) Clotrimazol"
    ],
    "correctAnswer": 2,
    "explanation": "Na vaginose bacteriana, o tratamento de escolha é metronidazol 500 mg VO de 12/12 h por 7 dias (ou gel vaginal). A alternativa indicada pelo Ministério da Saúde é a clindamicina (300 mg VO 12/12 h por 7 dias ou creme vaginal).",
    "commentary": "Secnidazol (A): usado em tricomoníase e, em outros países, para vaginose, mas não é a alternativa preconizada pelo PCDT brasileiro.\n\nMiconazol (B), fenticonazol (D) e clotrimazol (E): antifúngicos para candidíase.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "ginecologia",
      "vaginose bacteriana",
      "corrimento vaginal",
      "IST"
    ]
  },
  {
    "id": "vida2026-55",
    "module": "Saúde Coletiva",
    "text": "Para um gestor de saúde pública que precisa priorizar intervenções populacionais, a medida epidemiológica que estima a proporção de casos de uma doença na população que poderia ser evitada se uma exposição de risco fosse eliminada é a:",
    "options": [
      "(A) Fração Atribuível Populacional (FAP).",
      "(B) Fração Atribuível entre os Expostos (FAE).",
      "(C) Fração Preventiva Populacional (FPP).",
      "(D) Risco Atribuível (RA)."
    ],
    "correctAnswer": 0,
    "explanation": "A fração atribuível populacional estima a proporção dos casos da população que seria evitada se a exposição fosse eliminada; depende da força da associação e da prevalência da exposição. É a medida útil para o gestor priorizar intervenções.",
    "commentary": "Fração atribuível entre expostos (B): proporção evitável apenas entre os expostos.\n\nFração preventiva (C): usada para exposições protetoras (como vacinas).\n\nRisco atribuível (D): diferença absoluta de risco entre expostos e não expostos.",
    "reference": "Medronho — Epidemiologia / Rothman — Epidemiologia Moderna",
    "tags": [
      "epidemiologia",
      "fração atribuível populacional",
      "medidas de impacto"
    ]
  },
  {
    "id": "huse2026-50",
    "module": "Pediatria",
    "text": "É considerado atraso do desenvolvimento neuropsicomotor para um lactente de 4 meses:",
    "options": [
      "(A) Não engatinhar.",
      "(B) Não rolar no leito.",
      "(C) Não sustentar a cabeça.",
      "(D) Não sentar sem apoio.",
      "(E) Não engatinhar"
    ],
    "correctAnswer": 2,
    "explanation": "O sustento da cabeça deve estar presente até os 4 meses; sua ausência nessa idade é sinal de atraso do desenvolvimento motor que exige avaliação.",
    "commentary": "Não engatinhar (A e E): engatinhar ocorre por volta de 8–10 meses.\n\nNão rolar (B): rolar costuma surgir entre 4 e 6 meses; aos 4 meses ainda pode estar ausente.\n\nNão sentar sem apoio (D): esperado por volta de 6–8 meses.",
    "reference": "Ministério da Saúde — Caderneta da Criança (2024) / SBP",
    "tags": [
      "pediatria",
      "desenvolvimento neuropsicomotor",
      "atraso do desenvolvimento"
    ]
  },
  {
    "id": "iamspe2025-93",
    "module": "Saúde Coletiva",
    "text": "Na atenção primária em saúde, o método diagnóstico de escolha para confirmar a tuberculose pulmonar em pacientes com suspeita clínica é:",
    "options": [
      "Baciloscopia do escarro, evidenciando a presença de bacilos ácido-alcoólico resistentes (BAAR).",
      "Radiografia de tórax, mostrando alterações cavitárias típicas em lobos superiores.",
      "Teste tuberculínico (PPD), indicando infecção latente ou ativa pelo Mycobacterium tuberculosis.",
      "Tomografia computadorizada de tórax, identificando lesões pulmonares de alta resolução.",
      "Cultura do escarro para Mycobacterium tuberculosis, com crescimento em meio específico."
    ],
    "correctAnswer": 0,
    "explanation": "Na atenção primária, a confirmação de tuberculose pulmonar é feita por exame de escarro: baciloscopia (BAAR) ou, onde disponível, teste rápido molecular (TRM-TB), hoje preferencial no Brasil. Entre as opções, a baciloscopia é o método diagnóstico de escolha.",
    "commentary": "Radiografia (B): sugere, mas não confirma.\n\nPPD (C): indica infecção (latente), não doença ativa.\n\nTC (D): auxilia, mas não confirma.\n\nCultura (E): é o padrão-ouro, mas demora semanas; indicada em casos específicos (resistência, baciloscopia negativa, populações vulneráveis).",
    "tip": "Sintomático respiratório (tosse ≥ 3 semanas): duas amostras de escarro — TRM-TB ou baciloscopia.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil, 2019.",
    "tags": [
      "tuberculose",
      "baciloscopia",
      "atenção primária",
      "diagnóstico"
    ]
  },
  {
    "id": "iccii2026-2",
    "module": "Saúde Coletiva",
    "text": "A teoria miasmática na febre amarela sustentava que a doença era causada por emanações pútridas ou \"miasmas\" provenientes de matéria orgânica em decomposição e condições ambientais insalubres, e não pela transmissão por agentes específicos. Para contestar essa teoria, dois sanitaristas se deixaram picar pelo mosquito. Os médicos que fizeram tal experimento se chamavam",
    "options": [
      "Emilio Ribas e Adolfo Lutz.",
      "Oswaldo Cruz e Adolfo Lutz.",
      "Carlos Chagas e Vital Brazil.",
      "Emílio Ribas e Vital Brazil."
    ],
    "correctAnswer": 0,
    "explanation": "Em 1903, em São Paulo, Emílio Ribas e Adolfo Lutz, entre outros voluntários, deixaram-se picar por mosquitos Aedes (então Stegomyia) que haviam se alimentado de doentes, reproduzindo a experiência cubana de Finlay e Reed e demonstrando a transmissão vetorial da febre amarela.",
    "commentary": "Oswaldo Cruz e Adolfo Lutz (B): Oswaldo Cruz liderou o combate à febre amarela no Rio, mas não fez o experimento.\n\nCarlos Chagas e Vital Brazil (C): Chagas descreveu a tripanossomíase; Vital Brazil, os soros antiofídicos.\n\nEmílio Ribas e Vital Brazil (D): Vital Brazil não participou da experiência.",
    "tip": "Febre amarela + autoinoculação (1903) = Emílio Ribas e Adolfo Lutz.",
    "reference": "Benchimol JL. Febre amarela: a doença e a vacina, uma história inacabada. Fiocruz, 2001.",
    "tags": [
      "febre amarela",
      "teoria miasmática",
      "história da saúde pública",
      "saúde coletiva"
    ]
  }
];
