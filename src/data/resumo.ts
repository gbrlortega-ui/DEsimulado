// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5094;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 983,
  "Clínica Médica": 1072,
  "Cirurgia": 955,
  "Ginecologia e Obstetrícia": 993,
  "Saúde Coletiva": 924,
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
  "Pediatria|ICC-II": 10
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
    "id": "tp2020-77",
    "topography": "1.1",
    "topic": "Cefaleias",
    "module": "Pediatria",
    "text": "Escolar de 8 anos com queixa de cefaleia holocraniana há alguns meses. Mãe refere que a criança chora com a dor de cabeça e está muito preocupada. Nega obstrução nasal, coriza e febre. Não acompanhada de náuseas ou vômitos. Apresenta melhora com analgésico, como dipirona ou paracetamol, e melhora também com o sono.\n\nAssinale a alternativa correta em relação ao provável diagnóstico dessa criança:",
    "options": [
      "(A) Cefaleia tipo enxaqueca",
      "(B) Cefaleia tipo tensional",
      "(C) Cefaleia trigêmino-autonômica",
      "(D) Cefaleia por hipertensão intracraniana"
    ],
    "correctAnswer": 1,
    "explanation": "Cefaleia holocraniana crônica, sem náuseas ou vômitos, que melhora com analgésicos simples e com o sono: cefaleia do tipo tensional.",
    "commentary": "A enxaqueca na criança costuma ser pulsátil, com náuseas, foto/fonofobia e piora com atividade. A cefaleia trigêmino-autonômica tem sinais autonômicos. A hipertensão intracraniana causa cefaleia matinal com vômitos e não melhora com o sono.",
    "reference": "Pediatria Básica. Pediatria Geral e Neonatologia; Eduardo Marcondes, Flávio Adolfo Costa Vaz, José Lauro Araujo Ramos, Yassuhiko Okay. 9ª edição. Sarvier, 2003. / Pediatria: Diagnostico e Tratamento; Murahovschi, Jayme. 4.ed. / rev. Ampl. São Paulo: Sarvier, 1990. / Terapêutica em pediatria; Fábio Ancona Lopes. Flávio Giribela, Túlio Konstantyner. Manole, 2010.",
    "tags": [
      "pediatria",
      "neurologia",
      "cefaleias"
    ]
  },
  {
    "id": "tp2024-66",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Cirurgia",
    "text": "Mulher de 70 anos, 80kg, hipertensa controlada. Refere sangramento vivo nas fezes (\"tingindo o vaso\"). Exame físico: estável, descorada +/4, toque retal sem massas, sangue em dedo de luva. Qual a melhor conduta e principal suspeita?",
    "options": [
      "(A) Anuscopia – Fissura anal",
      "(B) Tomografia de abdome – Doença diverticular dos cólons",
      "(C) Retossigmoidoscopia – Doença hemorroidária",
      "(D) Colonoscopia – Doença diverticular dos cólons"
    ],
    "correctAnswer": 3,
    "explanation": "Idosa com sangramento vivo pelo reto, de volume considerável (tinge o vaso), mas estável (PA 110x60, FC 80), com toque retal sem massas: é hemorragia digestiva baixa sem instabilidade.\n\nA doença diverticular é a causa mais frequente de hemorragia digestiva baixa em idosos; o sangramento costuma ser volumoso, indolor e cessar sozinho na maior parte dos casos. No paciente estável, a colonoscopia (após preparo do cólon) é o exame de escolha: localiza a fonte, permite tratar pelo endoscópio e afasta tumores. Se o paciente estivesse instável, a investigação inicial seria angiotomografia e, conforme o caso, arteriografia com embolização.",
    "commentary": "Anuscopia por fissura anal (A): a fissura causa dor intensa ao evacuar e pouco sangue, que mancha o papel; a paciente não tem dor.\n\nTomografia para doença diverticular (B): tomografia comum serve para diverticulite (inflamação), não para sangramento; para sangramento ativo usa-se angiotomografia, reservada aos pacientes instáveis ou com sangramento contínuo.\n\nRetossigmoidoscopia por doença hemorroidária (C): hemorroidas sangram em geral pouco e de forma repetida; além disso, nessa idade é preciso examinar todo o cólon.",
    "tip": "Idoso com sangramento retal vivo, volumoso e indolor = divertículo; estável → colonoscopia, instável → angio-TC.",
    "reference": "Management of the Adult Patient with Acute Lower Gastrointestinal Bleeding. American College of Gastroenterology. Practice Parameters Committee. Zuccaro G Jr; Am J Gastroenterol. 1998;93(8):1202. Department of Gastroenterology, Cleveland Clinic Foundation, Ohio 44195, USA. PMID 9707037",
    "tags": [
      "coloproctologia",
      "HDB"
    ]
  },
  {
    "id": "tp2026-78",
    "topography": "3.1",
    "topic": "Doença hemorroidária",
    "module": "Cirurgia",
    "text": "Mulher de 65 anos refere sangramento às evacuações e exteriorização de massa anal durante o esforço evacuatório. Antecedente de três partos normais e obstipação intestinal. Exame proctológico: hemorroidas mistas com componente interno importante e prolapso à manobra de Valsalva, redutível ao toque. O mecanismo fisiopatológico envolvido no quadro é:",
    "options": [
      "(A) Hipertrofia progressiva dos plexos hemorroidários, por hiperplasia vascular local.",
      "(B) Aumento persistente da pressão venosa no plexo hemorroidário, decorrente do esforço evacuatório crônico.",
      "(C) Degeneração do tecido de sustentação dos coxins hemorroidários e dilatação dos plexos vasculares anorretais.",
      "(D) Inflamação crônica da mucosa perianal, com congestão vascular secundária."
    ],
    "correctAnswer": 2,
    "explanation": "A fisiopatologia da doença hemorroidária envolve a degeneração do tecido conjuntivo de sustentação dos coxins vasculares (como o ligamento de Parks) e a dilatação progressiva dos plexos venosos anorretais, promovendo o deslocamento e prolapso desses coxins através do canal anal.",
    "commentary": "A fisiopatologia mais aceita para a doença hemorroidária baseia-se na teoria do deslizamento/deslocamento dos coxins anales. Os coxins hemorroidários são estruturas anatômicas normais compostas por anastomoses arteriovenosas e tecido conjuntivo elástico de suporte (estroma de sustentação). Com o envelhecimento, gestações sucessivas, esforço evacuatório repetido e obstipação, ocorre a degeneração e frouxidão do colágeno e das fibras de sustentação muscular desses coxins (desintegração do tecido de suporte). Consequentemente, esses coxins dilatam-se e deslizam canal anal abaixo, manifestando-se como sangramento e prolapso hemorroidário. Sobre os distratores: (A) Não há hiperplasia celular verdadeira ou hipertrofia tumoral. (B) Embora a hipertensão venosa participe da congestão, estudos mostram que a constipação/esforço crônico não causa hemorroidas isoladamente na ausência de degeneração do tecido colágeno de suporte anal (muitos obstipados crônicos têm canal anal normal e vice-versa). (D) A inflamação local é um evento secundário ao trauma e engasgamento das hemorroidas prolapsadas, não a causa primária.",
    "reference": "Coelho, Júlio Cezar Uili. Aparelho digestivo: clínica e cirurgia/Júlio Coelho. 4a edição - São Paulo: Editora Atheneu, 2012.",
    "tags": [
      "coloproctologia",
      "hemorroidas",
      "fisiopatologia"
    ]
  },
  {
    "id": "tp2021-83",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Parturiente, 28 anos, 38 semanas de gestação, com diagnóstico de pré-eclâmpsia, está internada para iniciar indução do trabalho de parto. É realizada cardiotocografia de 20 minutos que apresenta traçado de frequência cardíaca fetal com linha de base de 140 bpm, variabilidade de 20 bpm, 2 acelerações transitórias e ausência de desacelerações. Baseando-se somente na descrição do traçado, a conduta é:",
    "options": [
      "(A) Iniciar indução do trabalho de parto.",
      "(B) Refazer exame e considerar cesárea se o traçado permanecer inalterado.",
      "(C) Resolver imediatamente a gestação por cesárea.",
      "(D) Oxigenar a mãe, e repetir o exame em decúbito lateral esquerdo."
    ],
    "correctAnswer": 0,
    "explanation": "A cardiotocografia descreve um traçado Categoria I (ativo/reativo e normal), com linha de base, variabilidade e acelerações normais, e sem desacelerações. Isso indica excelente bem-estar fetal e permite que se prossiga com a indução planejada do trabalho de parto.",
    "commentary": "O exame da paciente apresenta padrão normal (Categoria I), caracterizado por linha de base entre 110-160 bpm, variabilidade entre 6-25 bpm, reatividade presente (pelo menos 2 acelerações transitórias em 20 minutos) e ausência de desacelerações patológicas (DIPs). Sendo assim, não há sofrimento fetal agudo que contraindique a via vaginal, podendo ser iniciada com segurança a indução do trabalho de parto.",
    "reference": "Tratado de Obstetrícia FEBRASGO / editores Cesar Eduardo Fernandes, Marcos Felipe Silva de Sá; coordenação Coríntio Mariani Neto. – 1. ed. – Rio de Janeiro: Elsevier, 2018.",
    "tags": [
      "obstetrícia",
      "cardiotocografia",
      "indução do trabalho de parto"
    ]
  },
  {
    "id": "tp2022-112",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Saúde Coletiva",
    "text": "Família de paciente com hipótese de Esquizofrenia solicita segunda opinião médica. De acordo com o Código de Ética Médica, a médica deve:",
    "options": [
      "(A) Negar o pedido pois o paciente está em surto psicótico e oferece risco.",
      "(B) Acatar e solicitar matriciamento, pois é vedado ao médico opor-se à segunda opinião solicitada.",
      "(C) Negar pois é vedado ao médico modificar diagnóstico de colega.",
      "(D) Acatar mas não informar o diagnóstico ao paciente para evitar danos."
    ],
    "correctAnswer": 1,
    "explanation": "O Código de Ética Médica (2019) não permite que o médico impeça uma segunda opinião ou a avaliação por junta médica quando o paciente ou seu representante legal a solicita (artigo 39). Então a médica deve acolher o pedido.\n\nNa atenção primária, uma forma adequada de fazer isso é o matriciamento em saúde mental: a equipe especializada discute o caso com a equipe de saúde da família, ajuda a esclarecer o diagnóstico e o plano de cuidado, e o paciente continua vinculado à UBS. O paciente está colaborativo, aceita o tratamento e tem apoio da família, o que favorece o seguimento ambulatorial.",
    "commentary": "Negar e reinternar (A): o paciente está colaborativo, aceita o tratamento e tem suporte familiar; sintomas residuais não indicam por si só nova internação, e negar a segunda opinião fere o Código de Ética.\n\nVedado modificar diagnóstico de colega (C): o Código não proíbe reavaliar nem mudar diagnóstico; ele proíbe, sim, impedir a segunda opinião.\n\nNão informar diagnóstico e prognóstico (D): é vedado ao médico deixar de informar diagnóstico, prognóstico, riscos e objetivos do tratamento (artigo 34); só quando a comunicação direta puder causar dano é que ela é feita ao representante legal, e o pedido de segunda opinião não muda esse dever.",
    "tip": "Pediu segunda opinião ou junta médica? O médico não pode se opor (art. 39 do Código de Ética Médica).",
    "reference": "Código de Ética Médica (2019).",
    "tags": [
      "ética médica",
      "direito do paciente"
    ]
  },
  {
    "id": "tp2021-11",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Ciências Básicas",
    "text": "Homem, 45 anos, em acompanhamento pós-transplante renal há 10 meses, apresenta proteinúria, aumento da creatinina sanguínea e perda progressiva da função do enxerto. Realizada biópsia renal que evidenciou fibrose e anormalidades vasculares. Pode-se concluir que o paciente apresenta rejeição:",
    "options": [
      "(A) Aguda.",
      "(B) Hiperaguda.",
      "(C) Crônica.",
      "(D) Trombótica."
    ],
    "correctAnswer": 2,
    "explanation": "A biópsia renal com predomínio de fibrose intersticial, atrofia tubular e espessamento fibrointimal vascular de curso lento (10 meses pós-transplante) caracteriza a rejeição crônica do enxerto.",
    "commentary": "A rejeição crônica é patologicamente definida por lesão vascular arterial progressiva (íntima espessada secundária a proliferação celular), fibrose intersticial crônica e perda insidiosa de função glomerular renal. A rejeição hiperaguda ocorre em minutos por anticorpos pré-formados, e a aguda desenvolve infiltrado inflamatório túbulo-intersticial em semanas.",
    "reference": "SEMENTILLI, A. et al. Renal transplant pathology: main morphological findings and how to sign out biopsies. J. Bras. Patol. Med. Lab. Aug. 2008",
    "tags": [
      "patologia",
      "nefrologia",
      "cirurgia"
    ]
  },
  {
    "id": "enamed-2026-21",
    "topography": "13",
    "topic": "Transtorno bipolar",
    "module": "Clínica Médica",
    "text": "Mulher de 30 anos chega ao Centro de Atenção Psicossocial animada, inquieta e falante, andando de um lado para outro, cumprimentando todas as pessoas com sorrisos exagerados e fazendo comentários animados a respeito de coisas aleatórias, emendando os assuntos. O médico que costuma atendê-la percebe que ela está diferente, mais “elétrica” que seu habitual, sendo impossível interrompê-la.\n\nAs alterações psicopatológicas apresentadas por essa paciente incluem",
    "options": [
      "(A) humor disfórico, esterotipias vocais e agitação psicomotora.",
      "(B) humor hipotímico, apragmatismo e afrouxamento de associações.",
      "(C) humor eutímico, fuga de ideias e avolia.",
      "(D) humor hipertímico, taquipsiquismo e taquilalia."
    ],
    "correctAnswer": 3,
    "explanation": "A paciente está animada, expansiva, falante, sem possibilidade de ser interrompida e emendando assuntos — quadro de episódio maníaco/hipomaníaco.\n\nOs termos psicopatológicos corretos são humor hipertímico (elevado), taquipsiquismo (aceleração do pensamento) e taquilalia (aceleração do discurso).",
    "commentary": "Disforia é humor irritável/desagradável; hipotimia é humor deprimido; eutimia é humor normal. Estereotipias, apragmatismo e avolia não estão descritos. (Gabarito preliminar do INEP.)",
    "reference": "Dalgalarrondo P. Psicopatologia e semiologia dos transtornos mentais",
    "tags": [
      "psiquiatria",
      "psicopatologia",
      "transtorno bipolar"
    ]
  },
  {
    "id": "unifesp2025-87",
    "topography": "3.1",
    "topic": "Constipação intestinal",
    "module": "Pediatria",
    "text": "Lactente de 8 meses, bem nutrido, há 2 meses, desde o início da alimentação complementar, evacua fezes endurecidas e muito calibrosas, a cada 4 a 5 dias, com muito esforço e dor (choro). Mãe aumentou fibra na dieta, sem melhora. Nega atraso de eliminação de mecônio e apresenta exame físico sem alterações.\n\nConsiderando o diagnóstico mais provável, qual é o tratamento recomendado?",
    "options": [
      "(A) Óleo mineral.",
      "(B) Probiótico.",
      "(C) Exclusão da proteína do leite de vaca.",
      "(D) Lactulose."
    ],
    "correctAnswer": 3,
    "explanation": "Constipação funcional do lactente (fezes endurecidas e calibrosas a cada 4–5 dias, com dor e esforço, iniciada com a alimentação complementar), sem sinais de alarme: mecônio sem atraso, bom crescimento e exame normal.\n\nCom a falha das medidas dietéticas, o tratamento é o laxativo osmótico. Em lactentes, a lactulose é segura; o polietilenoglicol também pode ser usado conforme o protocolo local.",
    "commentary": "Óleo mineral (A): contraindicado em lactentes pelo risco de aspiração e pneumonia lipoídica.\n\nProbiótico (B): sem evidência suficiente para recomendação no tratamento da constipação.\n\nExclusão da proteína do leite (C): cogitada só em constipação refratária ao tratamento habitual, não como primeira linha.",
    "reference": "ESPGHAN/NASPGHAN — Constipação funcional na infância (2014) / SBP — Constipação intestinal",
    "tags": [
      "pediatria",
      "constipação funcional",
      "gastroenterologia pediátrica",
      "lactulose"
    ]
  },
  {
    "id": "hosbos2025-66",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Lactente, sexo feminino, acaba de completar 15 meses de idade e é trazida para a Unidade Básica de Saúde para consulta de rotina quando o pediatra indica a realização das vacinas preconizadas para essa idade. De acordo com o Programa Nacional de Imunizações, que vacinas a criança deverá receber, considerando-se que recebeu todas as vacinas recomendadas até os doze meses de idade?",
    "options": [
      "(A) Reforço da anti-pneumocócica-10 valente.",
      "(B) Reforço da anti-meningococócica C.",
      "(C) Segunda dose da vacina para varicela.",
      "(D) Vacina contra a hepatite A.",
      "(E) Reforço da anti-meningocócica ACWY."
    ],
    "correctAnswer": 3,
    "explanation": "Aos 15 meses, o calendário do PNI prevê: 1º reforço da DTP, 1º reforço da poliomielite, tetraviral (ou segunda dose de sarampo-caxumba-rubéola + varicela) e hepatite A (dose única).\n\nEntre as alternativas, a vacina dessa idade é a hepatite A.",
    "commentary": "Reforço da pneumo-10 (A): é aos 12 meses.\n\nReforço da meningo C (B): aos 12 meses (hoje com a meningo ACWY).\n\nSegunda dose de varicela (C): é aos 4 anos; aos 15 meses é a primeira dose (na tetraviral).\n\nReforço da ACWY (E): a ACWY entra aos 12 meses como reforço e depois na adolescência (11–14 anos).",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação da Criança (2024)",
    "tags": [
      "calendário vacinal",
      "hepatite A",
      "imunização"
    ]
  },
  {
    "id": "hiae2025-58",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Menstruações volumosas são uma das formas clínicas do sangramento uterino anormal,\n\ndistúrbio com alta prevalência na população global, com impacto pessoal, social, profissional e público. Diante das possíveis causas, são reconhecidas todas a seguir, EXCETO",
    "options": [
      "(A) doença de Von Wilebrand.",
      "(B) leiomioma uterino.",
      "(C) uso de anticoagulante.",
      "(D) endometriose."
    ],
    "correctAnswer": 3,
    "explanation": "Pela classificação PALM-COEIN (FIGO), as causas de sangramento uterino anormal são: Pólipo, Adenomiose, Leiomioma, Malignidade/hiperplasia (estruturais) e Coagulopatia, disfunção Ovulatória, Endometrial, Iatrogênica e Não classificada. Doença de von Willebrand (coagulopatia), leiomioma e anticoagulantes (iatrogênica) estão na lista. A endometriose não está (a adenomiose sim).",
    "commentary": "Von Willebrand (A): é a coagulopatia hereditária mais associada a sangramento menstrual volumoso.\n\nLeiomioma (B): o 'L' do PALM.\n\nAnticoagulantes (C): causa iatrogênica.",
    "reference": "FIGO — Classificação PALM-COEIN (2018)",
    "tags": [
      "ginecologia",
      "sangramento uterino anormal",
      "PALM-COEIN"
    ],
    "tip": "PALM-COEIN: adenomiose sim, endometriose não."
  },
  {
    "id": "sespe2026-50",
    "topography": "13",
    "topic": "Depressão maior",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual (ais) dos sinais e sintomas cognitivos abaixo pode(m) fazer parte do diagnóstico depressão pós-parto?",
    "options": [
      "Dificuldade de concentração e tomada de decisões",
      "Choro incontrolável",
      "Ansiedade e preocupação excessiva",
      "Vontade de machucar o bebê",
      "Fadiga extrema e cansaço constante"
    ],
    "correctAnswer": 0,
    "explanation": "A questão pede sintomas cognitivos da depressão pós-parto. Na semiologia psiquiátrica, os sintomas da depressão se dividem em afetivos (tristeza, choro, ansiedade), neurovegetativos ou somáticos (sono, apetite, fadiga) e cognitivos (concentração, memória, tomada de decisões, pensamentos de culpa). Dificuldade de concentração e de tomar decisões é sintoma cognitivo, previsto no DSM-5.",
    "commentary": "Choro incontrolável (B): sintoma afetivo.\n\nAnsiedade e preocupação excessiva (C): sintoma afetivo/ansioso, muito comum na depressão pós-parto, mas não cognitivo.\n\nVontade de machucar o bebê (D): pensamento intrusivo grave que exige avaliação urgente; a banca não o classificou como sintoma cognitivo diagnóstico.\n\nFadiga extrema (E): sintoma somático/neurovegetativo.",
    "reference": "DSM-5-TR — Transtorno depressivo maior com início no periparto / FEBRASGO — Depressão perinatal",
    "tags": [
      "psiquiatria",
      "depressão pós-parto",
      "puerpério",
      "sintomas cognitivos"
    ],
    "tip": "Depressão: concentração e decisão = cognitivo; choro = afetivo; fadiga = somático."
  },
  {
    "id": "cesupa2025-16",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "O antígeno Carcinoembrionário (CEA) é um marcador para o diagnóstico de CA colo-retal. A sua sensibilidade e especificidade, porém, podem variar com o estágio da doença. O ponto de corte usualmente aceito é o de 20 ng/ml. Porém, no monitoramento dos casos que foram tratados cirurgicamente, um ponto de corte de 10 ng/ml é utilizado para marcador de possível recidiva.\n\nAssinale a afirmativa correta na interpretação dessa redução no ponto de corte:",
    "options": [
      "Ela indica um aumento na especifidade do teste.",
      "Ela indica uma redução na sensibilidade.",
      "Ela indica uma redução na espeficidade do teste sem alterar sua sensibilidade.",
      "Ela indica um aumento na sensibilidade do teste."
    ],
    "correctAnswer": 3,
    "explanation": "Em um teste quantitativo como o CEA, baixar o ponto de corte (de 20 para 10 ng/mL) faz com que mais pessoas sejam classificadas como positivas.\n\nCom isso, mais doentes verdadeiros são detectados — a sensibilidade aumenta —, ao custo de mais falso-positivos — a especificidade diminui. No seguimento pós-operatório, interessa não deixar passar uma recidiva, por isso se usa um corte mais baixo.",
    "commentary": "Aumento da especificidade (A): ocorreria se o ponto de corte subisse; com corte menor, a especificidade cai.\n\nRedução da sensibilidade (B): é o contrário — corte mais baixo aumenta a sensibilidade.\n\nReduz a especificidade sem alterar a sensibilidade (C): sensibilidade e especificidade variam em sentidos opostos quando se muda o ponto de corte; não é possível mudar só uma.",
    "tip": "Baixou o ponto de corte → mais positivos → ↑ sensibilidade e ↓ especificidade. Subiu → o inverso.",
    "reference": "Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais, 5ª ed.",
    "tags": [
      "testes diagnósticos",
      "ponto de corte",
      "sensibilidade e especificidade",
      "CEA"
    ]
  },
  {
    "id": "famema2026-8",
    "topography": "4.1",
    "topic": "Distúrbios hidroeletrolíticos",
    "module": "Clínica Médica",
    "text": "Sobre distúrbios eletrolíticos, assinale a correta.",
    "options": [
      "A hiponatremia hipervolêmica é típica de insuficiência cardíaca, cirrose e síndrome nefrótica.",
      "A hipercalemia nunca causa alterações no eletrocardiograma antes de níveis maiores que 8,0 mEq/L.",
      "A hipocalcemia cursa com alargamento de QRS e ondas T apiculadas.",
      "A hipernatremia sempre decorre de perda renal de água."
    ],
    "correctAnswer": 0,
    "explanation": "Na hiponatremia hipervolêmica há excesso de água corporal total maior que o excesso de sódio. Ocorre nos estados edematosos em que o volume circulante efetivo está reduzido, o que ativa o hormônio antidiurético e o sistema renina-angiotensina: insuficiência cardíaca, cirrose e síndrome nefrótica (além da doença renal avançada). O tratamento é restrição hídrica, diurético de alça e tratamento da doença de base.",
    "commentary": "Hipercalemia sem alteração no ECG abaixo de 8 (B): alterações (onda T apiculada, depois QRS largo) podem aparecer a partir de 5,5–6,5 mEq/L, e a correlação com o nível sérico é imperfeita.\n\nHipocalcemia com QRS largo e T apiculada (C): esses são achados de hipercalemia; a hipocalcemia prolonga o intervalo QT.\n\nHipernatremia sempre por perda renal (D): pode vir de perdas extrarrenais (suor, diarreia, queimaduras), ingestão insuficiente de água ou ganho de sódio.",
    "tip": "Hiponatremia hipervolêmica = IC, cirrose, nefrótica. Hipocalcemia = QT longo. Hipercalemia = T apiculada.",
    "reference": "Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol, 2014.",
    "tags": [
      "hiponatremia",
      "distúrbios eletrolíticos",
      "eletrocardiograma"
    ]
  },
  {
    "id": "famerp2026-18",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 55 anos, casada, G=3 P=3 partos normais, com vida sexual ativa, vem ao ambulatório de Ginecologia com queixa de perda urinária contínua pela vagina após ter sido submetida a histerectomia abdominal total por miomatose uterina.\n\nA conduta é:",
    "options": [
      "Iniciar com Oxibutinina oral",
      "Teste com injeção de azul de metileno intravesical",
      "Encaminhar a paciente para estudo urodinâmico",
      "Solicitar Ultrassonografia vaginal e reavaliação após"
    ],
    "correctAnswer": 1,
    "explanation": "Perda urinária CONTÍNUA pela vagina após histerectomia abdominal: fístula vesicovaginal, a mais comum das fístulas urogenitais em países desenvolvidos (complicação de cirurgia ginecológica). O primeiro exame é simples e feito no consultório: instilação de azul de metileno na bexiga com gaze ou tampão na vagina — se o tampão se cora de azul, confirma a fístula vesicovaginal. Se sair líquido claro, pensa-se em fístula ureterovaginal (então se usa fenazopiridina oral ou índigo carmim EV).",
    "commentary": "Oxibutinina (A): trata bexiga hiperativa (urgência), não perda contínua por fístula.\n\nEstudo urodinâmico (C): avalia incontinência de esforço e urgência, não fístulas.\n\nUSG vaginal (D): não diagnostica a fístula; o teste do azul de metileno (e a cistoscopia) sim.",
    "tip": "Perda contínua após histerectomia = fístula. Azul de metileno na bexiga cora o tampão = vesicovaginal; não cora = pensar em ureterovaginal.",
    "reference": "FEBRASGO. Fístulas urogenitais — Tratado de Ginecologia FEBRASGO, 2019. Hillary CJ et al. Changes in the aetiology of vesicovaginal fistula. Eur Urol, 2016.",
    "tags": [
      "fístula vesicovaginal",
      "histerectomia",
      "teste do azul de metileno",
      "uroginecologia"
    ]
  },
  {
    "id": "amp2026-71",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Homem 45 anos, IMC 29, crises de dor no hipocôndrio direito após refeições gordurosas. US: múltiplos cálculos < 1 cm, espessura da parede da vesícula de 3 mm, sem coleções. Em sua análise qual a melhor conduta definitiva?",
    "options": [
      "Aguardar complicação.",
      "Litotripsia extracorpórea.",
      "Dissolução medicamentosa.",
      "Dieta pobre em gordura 12 meses.",
      "Colecistectomia videolaparoscópica."
    ],
    "correctAnswer": 4,
    "explanation": "Colelitíase sintomática (cólica biliar após refeições gordurosas) sem colecistite: o tratamento definitivo é a colecistectomia videolaparoscópica eletiva, que elimina os sintomas e previne complicações (colecistite, coledocolitíase, pancreatite, colangite). Cálculos pequenos aumentam o risco de migração e pancreatite.",
    "commentary": "Aguardar complicação (A): a colelitíase sintomática tem indicação cirúrgica.\n\nLitotripsia (B) e dissolução medicamentosa (C): pouco eficazes, com alta recidiva, reservados a casos excepcionais.\n\nDieta pobre em gordura (D): pode reduzir crises, mas não é tratamento definitivo.",
    "reference": "SAGES / Sabiston — Colelitíase",
    "tags": [
      "colelitíase",
      "colecistectomia videolaparoscópica",
      "cólica biliar"
    ],
    "tip": "Colelitíase sintomática = colecistectomia laparoscópica."
  },
  {
    "id": "amrigs2026-38",
    "module": "Cirurgia",
    "text": "De acordo com o checklist de cirurgia segura proposto pela Organização Mundial de Saúde (OMS), qual dos itens a seguir faz parte da etapa de time-out?",
    "options": [
      "Avaliação de via aérea difícil.",
      "Medição da PA.",
      "Contagem de compressas utilizadas.",
      "Confirmação do procedimento."
    ],
    "correctAnswer": 3,
    "explanation": "O checklist da OMS tem três etapas: sign in (antes da indução anestésica), time-out (antes da incisão) e sign out (antes de o paciente sair da sala). No time-out, a equipe se apresenta e confirma paciente, procedimento e local da incisão, além de antibioticoprofilaxia, eventos críticos previstos e exames de imagem disponíveis.",
    "commentary": "Via aérea difícil (A): faz parte do sign in, antes da indução.\n\nMedição da PA (B): é monitorização anestésica de rotina, não item específico do time-out.\n\nContagem de compressas (C): faz parte do sign out.",
    "reference": "OMS — Manual de Cirurgia Segura Salva Vidas (2009) / Ministério da Saúde — Protocolo de Cirurgia Segura",
    "tags": [
      "cirurgia segura",
      "checklist da OMS",
      "time-out",
      "segurança do paciente"
    ],
    "tip": "Sign in: antes da anestesia. Time-out: antes da incisão. Sign out: antes de sair da sala."
  },
  {
    "id": "cerman2026-1",
    "topography": "14",
    "topic": "Crise hipertensiva",
    "module": "Clínica Médica",
    "text": "Qual é o principal fator que define uma Emergência Hipertensiva de acordo com as diretrizes brasileiras que deve estar associado a definição arbitrária da PAS >= 180mmHg e/ou PAD >=110mmhg ou até mesmo com valores menores?",
    "options": [
      "(A) O valor da Pressão Arterial somente.",
      "(B) A gravidade dos sintomas associados, como cefaleia intensa ou tontura.",
      "(C) A necessidade de tratamento imediato com medicação venosa.",
      "(D) Situações clínicas sintomáticas com Lesões de órgão alvo aguda e progressiva."
    ],
    "correctAnswer": 3,
    "explanation": "Pela Diretriz Brasileira de Hipertensão (SBC 2020; mantida em 2025), a crise hipertensiva tem PA ≥ 180 × 110 mmHg como referência arbitrária. O que define a emergência hipertensiva é a presença de lesão aguda e progressiva de órgão-alvo (encefalopatia, AVC, síndrome coronariana aguda, edema agudo de pulmão, dissecção de aorta, eclâmpsia), com risco iminente de morte — mesmo com valores menores de PA.",
    "commentary": "Valor da PA isoladamente (A): o valor alto sem lesão de órgão-alvo define urgência ou elevação pressórica, não emergência.\n\nGravidade dos sintomas como cefaleia ou tontura (B): sintomas inespecíficos sem lesão de órgão-alvo não definem emergência (antiga \"pseudocrise\").\n\nNecessidade de medicação venosa (C): é consequência do diagnóstico, não o critério que o define.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial (SBC, 2020) — Crises hipertensivas",
    "tags": [
      "emergência hipertensiva",
      "crise hipertensiva",
      "lesão de órgão-alvo"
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
    "id": "fubog2025-69",
    "module": "Ginecologia e Obstetrícia",
    "text": "A abordagem cirúrgica recomendada para casos de Sangramento Uterino Anormal (SUA)\n\ncausado por miomas submucosos é:",
    "options": [
      "Miomectomia histeroscópica",
      "Miomectomia laparotômica",
      "Histerectomia",
      "Embolização da artéria uterina"
    ],
    "correctAnswer": 0,
    "explanation": "Miomas submucosos (FIGO 0, 1 e muitos do tipo 2) que causam sangramento uterino anormal são tratados preferencialmente por miomectomia histeroscópica: é minimamente invasiva, preserva o útero e a fertilidade e resolve o sangramento.",
    "commentary": "Miomectomia laparotômica (B): indicada para miomas intramurais ou subserosos grandes, não submucosos.\n\nHisterectomia (C): tratamento definitivo para quem não deseja preservar o útero ou tem miomatose extensa, não a primeira escolha para mioma submucoso.\n\nEmbolização (D): alternativa para miomatose em quem quer evitar cirurgia; pouco indicada para submucosos pediculados.",
    "reference": "Febrasgo – Miomatose uterina; FIGO classification system (PALM-COEIN)",
    "tags": [
      "mioma uterino",
      "sangramento uterino anormal",
      "histeroscopia",
      "ginecologia"
    ],
    "tip": "Mioma submucoso: histeroscopia."
  },
  {
    "id": "viv2026-47",
    "module": "Cirurgia",
    "text": "Sobre a avaliação de nódulos tireoidianos (Sistema Bethesda), analise as sentenças:\n\n1. Bethesda I indica amostra insatisfatória e requer repetição da PAAF.\n2. Bethesda II indica nódulo benigno e a conduta é o seguimento clínico.\n3. Bethesda VI indica malignidade comprovada e requer tireoidectomia.\n\nConsiderando-se as afirmativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "1-V, 2-F, 3-V",
      "1-V, 2-V, 3-V",
      "1-F, 2-V, 3-V",
      "1-V, 2-V, 3-F"
    ],
    "correctAnswer": 1,
    "explanation": "Sistema Bethesda: I — amostra insatisfatória, repetir a PAAF guiada por ultrassom (V); II — benigno, seguimento clínico e ultrassonográfico (V); VI — maligno (risco de 97–99%), com indicação cirúrgica (tireoidectomia; lobectomia em tumores pequenos selecionados) (V).",
    "commentary": "1-V, 2-F, 3-V (A), 1-F, 2-V, 3-V (C) e 1-V, 2-V, 3-F (D): as três sentenças estão corretas.",
    "reference": "The Bethesda System for Reporting Thyroid Cytopathology, 3ª ed. (2023); ATA Guidelines (2015)",
    "tags": [
      "nódulo tireoidiano",
      "sistema Bethesda",
      "PAAF",
      "cirurgia de cabeça e pescoço"
    ],
    "tip": "Bethesda: I repetir; II seguir; III–IV repetir/molecular/lobectomia; V–VI cirurgia."
  },
  {
    "id": "fmj2026-51",
    "module": "Ginecologia e Obstetrícia",
    "text": "Recentemente, a vacina contra o vírus sincicial respiratório (VSR) foi incorporada ao SUS. Considerando essa informação, assinale a opção que apresenta a faixa gestacional recomendada para a administração da vacina materna contra o vírus sincicial respiratório, a fim de que haja proteção do recém‑nascido.",
    "options": [
      "entre 20‑24 semanas",
      "entre 24‑28 semanas",
      "entre 32‑36 semanas",
      "entre 36‑40 semanas",
      "em qualquer trimestre, sem janela preferencial"
    ],
    "correctAnswer": 2,
    "explanation": "A vacina materna contra o vírus sincicial respiratório (proteína F pré-fusão, Abrysvo) é aplicada no terceiro trimestre — pelo gabarito, entre 32 e 36 semanas —, para que os anticorpos maternos atravessem a placenta e protejam o recém-nascido nos primeiros meses de vida contra bronquiolite grave.",
    "commentary": "Entre 20–24 (A) e 24–28 semanas (B): antes da janela recomendada.\n\nEntre 36–40 semanas (D): aplicação tardia, com menos tempo para transferência de anticorpos antes do parto.\n\nQualquer trimestre (E): há janela preferencial no terceiro trimestre.",
    "reference": "Ministério da Saúde – Nota técnica sobre a vacina VSR para gestantes (2025); FDA/CDC – RSV vaccine in pregnancy",
    "tags": [
      "vírus sincicial respiratório",
      "vacinação na gestação",
      "imunizações",
      "pré-natal"
    ],
    "alert": "As recomendações sobre a janela gestacional variam (bula: 24–36 semanas; CDC: 32–36 semanas; o PNI pode adotar outra faixa). Confira a orientação vigente do Ministério da Saúde.",
    "tip": "Vacina VSR materna: 3º trimestre."
  },
  {
    "id": "hecihifa2026-26",
    "module": "Pediatria",
    "text": "Sobre os parâmetros do crescimento infantil, é INCORRETO afirmar que:",
    "options": [
      "(A) O peso ao nascer é influenciado por fatores genéticos e ambientais.",
      "(B) O perímetro cefálico deve ser acompanhado rotineiramente até os 2 anos de idade.",
      "(C) A estatura sofre influência genética, hormonal e nutricional.",
      "(D) A velocidade de crescimento não é um parâmetro importante no acompanhamento pediátrico."
    ],
    "correctAnswer": 3,
    "explanation": "A questão pede a INCORRETA. A velocidade de crescimento (cm/ano) é um dos parâmetros mais sensíveis do acompanhamento: uma criança pode estar dentro dos percentis e já mostrar desaceleração (cruzamento de canais), primeiro sinal de doenças crônicas, deficiência hormonal (GH, hipotireoidismo) ou desnutrição.",
    "commentary": "Peso ao nascer (A): correta — depende de fatores genéticos (potencial de crescimento) e ambientais (nutrição e saúde materna, tabagismo, função placentária).\n\nPerímetro cefálico até 2 anos (B): correta — a Caderneta da Criança prevê medida rotineira nos dois primeiros anos, período de maior crescimento cerebral; alterações sugerem micro ou macrocefalia.\n\nEstatura (C): correta — resulta do potencial genético (estatura-alvo familiar), modulado por hormônios (GH, IGF-1, tireoidianos, esteroides sexuais) e pela nutrição.",
    "reference": "Ministério da Saúde — Caderneta da Criança e Caderno de Atenção Básica nº 33 (Crescimento e Desenvolvimento); Tratado de Pediatria da SBP",
    "tags": [
      "crescimento",
      "puericultura",
      "velocidade de crescimento",
      "perímetro cefálico"
    ]
  },
  {
    "id": "hnmd2025-30",
    "module": "Ginecologia e Obstetrícia",
    "text": "O sangramento pós-menopausa é definido como qualquer sangramento uterino após confirmado o cessamento dos fluxos menstruais por um período de 12 meses consecutivos. Qual é a causa mais comum de sangramento pós-menopausa?",
    "options": [
      "(A) Terapia de reposição hormonal com estrogênios.",
      "(B) Pólipos endometriais.",
      "(C) Câncer de endométrio.",
      "(D) Hiperplasia do endométrio.",
      "(E) Atrofia do endométrio."
    ],
    "correctAnswer": 4,
    "explanation": "A atrofia endometrial é a causa mais comum de sangramento pós-menopausa (cerca de 60–80% dos casos). Ainda assim, todo sangramento pós-menopausa deve ser investigado (ultrassonografia transvaginal e, se necessário, biópsia) para excluir câncer de endométrio.",
    "commentary": "Terapia hormonal (A): é causa frequente, mas menos que a atrofia.\n\nPólipos endometriais (B): causa importante, mas menos comum que a atrofia.\n\nCâncer de endométrio (C): responde por cerca de 10% dos casos; é a causa que mais preocupa, não a mais comum.\n\nHiperplasia endometrial (D): menos frequente que a atrofia.",
    "reference": "Febrasgo — Sangramento uterino pós-menopausa / ACOG Committee Opinion 734",
    "tags": [
      "ginecologia",
      "sangramento pós-menopausa",
      "atrofia endometrial",
      "câncer de endométrio"
    ]
  },
  {
    "id": "hosbos2026-26",
    "module": "Clínica Médica",
    "text": "Assinale a alternativa que descreve corretamente a fisiopatologia da anemia ferropriva.",
    "options": [
      "(A) Deficiência de ferro leva à anemia macrocítica megaloblástica.",
      "(B) Saturação de transferrina está elevada.",
      "(C) Ferritina sérica está reduzida.",
      "(D) Ferro sérico elevado e capacidade de ligação diminuída.",
      "(E) A medula óssea apresenta hiperplasia eritroide com estoques de ferro aumentados."
    ],
    "correctAnswer": 2,
    "explanation": "Na anemia ferropriva, os estoques de ferro se esgotam primeiro: a ferritina sérica baixa é o marcador mais específico. Seguem ferro sérico baixo, capacidade total de ligação do ferro (transferrina) elevada e saturação de transferrina reduzida, com anemia microcítica e hipocrômica.",
    "commentary": "Anemia macrocítica megaloblástica (A): a ferropriva é microcítica; megaloblástica é de B12 ou folato.\n\nSaturação de transferrina elevada (B): está reduzida (< 20%).\n\nFerro alto e capacidade de ligação baixa (D): o padrão é o inverso.\n\nEstoques de ferro aumentados na medula (E): os estoques estão ausentes.",
    "reference": "Zago — Tratado de Hematologia / ABHH",
    "tags": [
      "hematologia",
      "anemia ferropriva",
      "ferritina"
    ]
  },
  {
    "id": "silvestre2026-2",
    "module": "Clínica Médica",
    "text": "Quais são os achados laboratoriais típicos em um paciente com anemia ferropriva?",
    "options": [
      "(A) Ferritina > 30 ng/ml e/ou saturação de transferrina > 20%",
      "(B) Ferritina < 30 ng/ml e/ou saturação de transferrina > 20%",
      "(C) Saturação de transferrina > 20%. Não se considera ferritina na avaliação da anemia ferropriva",
      "(D) Ferritina > 30 ng/ml e/ou saturação de transferrina < 20%",
      "(E) Ferritina < 30 ng/ml e/ou saturação de transferrina < 20%"
    ],
    "correctAnswer": 4,
    "explanation": "A ferropenia é definida por ferritina baixa (< 30 ng/mL; em inflamação aceita-se até 100) e saturação de transferrina reduzida (< 20%), refletindo estoque e ferro circulante diminuídos.",
    "commentary": "Ferritina > 30 e saturação > 20% (A): perfil de ferro normal.\n\nFerritina < 30 com saturação > 20% (B): a saturação estaria baixa na ferropenia.\n\nNão considerar ferritina (C): a ferritina é o exame mais sensível e específico para depleção de estoques.\n\nFerritina > 30 com saturação < 20% (D): sugere anemia de doença crônica.",
    "reference": "ABHH — Consenso sobre anemia ferropriva / Ministério da Saúde — PCDT Anemia por Deficiência de Ferro",
    "tags": [
      "hematologia",
      "anemia ferropriva",
      "ferritina"
    ]
  },
  {
    "id": "silvestre2026-94",
    "module": "Saúde Coletiva",
    "text": "Qual é o valor do NNT (Número Necessário para Tratar) para um estudo que apresenta uma Redução Absoluta do Risco = 0,30?",
    "options": [
      "(A) 0,3.",
      "(B) 3,33.",
      "(C) 1,43.",
      "(D) 2,33.",
      "(E) 1,3."
    ],
    "correctAnswer": 1,
    "explanation": "NNT = 1 ÷ redução absoluta do risco = 1 ÷ 0,30 ≈ 3,33. Na prática arredonda-se para cima: é preciso tratar 4 pacientes para evitar um desfecho.",
    "commentary": "0,3 (A): é a própria RAR.\n\n1,43 (C), 2,33 (D) e 1,3 (E): resultados de contas incorretas (por exemplo, 1 ÷ 0,7 = 1,43).",
    "reference": "Fletcher — Epidemiologia Clínica / Medronho — Epidemiologia",
    "tags": [
      "epidemiologia",
      "NNT",
      "redução absoluta do risco",
      "medicina baseada em evidências"
    ]
  },
  {
    "id": "habm2026-21",
    "module": "Cirurgia",
    "text": "A lei de Goodsall-Salmon é importante para localização de:",
    "options": [
      "(A) da doença de Crohn no delgado",
      "(B) do apêndice retrocecal",
      "(C) das fístulas ano retais.",
      "(D) do carcinoma de reto"
    ],
    "correctAnswer": 2,
    "explanation": "A regra de Goodsall-Salmon relaciona o orifício externo ao trajeto da fístula anorretal: com o paciente em litotomia e uma linha transversa pelo ânus, orifícios anteriores tendem a trajeto radial e reto até a cripta; posteriores, a trajeto curvo até a linha média posterior.",
    "commentary": "Doença de Crohn no delgado (A), apêndice retrocecal (B) e carcinoma de reto (D): a regra não se aplica a essas situações.",
    "reference": "ASCRS — Clinical Practice Guideline for Anorectal Abscess, Fistula-in-Ano and Rectovaginal Fistula (2022)",
    "tags": [
      "coloproctologia",
      "fístula anal",
      "regra de Goodsall"
    ]
  },
  {
    "id": "huse2026-73",
    "module": "Saúde Coletiva",
    "text": "A análise do Coeficiente de Mortalidade Infantil (CMI) geralmente é segmentada em Mortalidade Neonatal e Mortalidade Pós-neonatal. A Mortalidade Neonatal está intimamente associada aos seguintes fatores:",
    "options": [
      "(A) Condições sanitárias e qualidade da água.",
      "(B) Condições da assistência pré-natal, ao parto e ao recém-nascido.",
      "(C) Doenças infecciosas e desnutrição no primeiro ano de vida.",
      "(D) Violência e acidentes domésticos na segunda infância.",
      "(E) Apenas fatores socioeconômicos da família."
    ],
    "correctAnswer": 1,
    "explanation": "A mortalidade neonatal (0 a 27 dias) depende principalmente da qualidade da assistência ao pré-natal, ao parto e ao recém-nascido (prematuridade, asfixia, malformações, infecções perinatais). A pós-neonatal reflete mais as condições socioambientais.",
    "commentary": "Saneamento e água (A), infecções e desnutrição (C): determinantes da mortalidade pós-neonatal.\n\nViolência e acidentes na segunda infância (D): fora da faixa etária.\n\nApenas fatores socioeconômicos (E): influenciam, mas não explicam sozinhos a mortalidade neonatal.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil (2008) / Ministério da Saúde",
    "tags": [
      "saúde coletiva",
      "mortalidade neonatal",
      "assistência pré-natal"
    ]
  },
  {
    "id": "iamspe2026-19",
    "module": "Ciências Básicas",
    "text": "Um paciente é trazido ao serviço de emergência com depressão respiratória, miose puntiforme e rebaixamento do nível de consciência. A suspeita clínica é de intoxicação exógena por analgésicos narcóticos. Um fármaco é prontamente administrado por via endovenosa, resultando em melhora rápida e significativa do padrão respiratório e do estado de alerta do paciente. Indique o mecanismo de ação do fármaco de primeira escolha para reverter este quadro:",
    "options": [
      "Bloqueio da recaptação de serotonina e noradrenalina no sistema nervoso central.",
      "Antagonismo competitivo nos receptores benzodiazepínicos, revertendo a sedação.",
      "Inibição da enzima acetilcolinesterase nos terminais nervosos.",
      "Competição e deslocamento do agente tóxico dos receptores opioides.",
      "Ação como agonista adrenérgico para estimular o centro respiratório."
    ],
    "correctAnswer": 3,
    "explanation": "Depressão respiratória, miose puntiforme e rebaixamento sugerem intoxicação por opioide. O antídoto é a naloxona, antagonista competitivo dos receptores opioides (μ, κ, δ), que desloca o opioide e reverte rapidamente os efeitos. A meia-vida curta pode exigir doses repetidas ou infusão.",
    "commentary": "Bloqueio de recaptação de serotonina e noradrenalina (A): mecanismo de antidepressivos duais.\n\nAntagonista benzodiazepínico (B): flumazenil, que não reverte opioides.\n\nInibição da acetilcolinesterase (C): neostigmina/fisostigmina.\n\nAgonista adrenérgico (E): não é antídoto de opioide.",
    "tip": "Tríade do opioide: miose, depressão respiratória e coma → naloxona.",
    "reference": "Goldfrank's Toxicologic Emergencies, 11ª ed. AHA 2020 — Emergências associadas a opioides.",
    "tags": [
      "intoxicação por opioides",
      "naloxona",
      "toxicologia",
      "antídotos"
    ]
  }
];
