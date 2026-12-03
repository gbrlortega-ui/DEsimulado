// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5144;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 993,
  "Clínica Médica": 1082,
  "Cirurgia": 965,
  "Ginecologia e Obstetrícia": 1003,
  "Saúde Coletiva": 934,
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
  "Saúde Coletiva|IDOR": 10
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
    "id": "tp2020-78",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Lactente de 6 meses está em aleitamento materno exclusivo e vai iniciar introdução de frutas. Nasceu com 2.300g, 47cm, de 38 semanas de gestação.\n\nQuanto à suplementação de Ferro elementar, deve-se prescrever neste momento:",
    "options": [
      "(A) Tratamento com 1 mg/kg de peso/dia de Ferro elementar.",
      "(B) Profilaxia com 3 mg/kg de peso/dia de Fe elementar.",
      "(C) Profilaxia com 2 mg/kg de peso/dia de Fe elementar.",
      "(D) O aleitamento materno exclusivo não indica prescrição de ferro nessa faixa etária."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente a termo, porém com baixo peso ao nascer (2.300 g), em aleitamento materno exclusivo: pela SBP, recém-nascidos com peso < 2.500 g devem receber ferro profilático na dose de 2 mg/kg/dia de ferro elementar.",
    "commentary": "A dose de 1 mg/kg/dia é para RN a termo com peso adequado. 3 mg/kg/dia é para peso < 1.500 g. O aleitamento exclusivo não dispensa a profilaxia.",
    "reference": "Manual de Nutrição da Sociedade Brasileira de Pediatria / Consenso de Anemia da Sociedade Brasileira de Pediatria / Diretrizes Anemia do Ministério da Saúde",
    "tags": [
      "pediatria",
      "nutrição",
      "anemia ferropriva"
    ]
  },
  {
    "id": "tp2024-70",
    "topography": "6.2",
    "topic": "Fraturas",
    "module": "Cirurgia",
    "text": "João, 7 anos, queda de bicicleta com fratura diafisária de rádio e ulna. Desvio angular pequeno (<10-15 graus). Pulsos e nervos OK. Qual a conduta?",
    "options": [
      "(A) Imobilização com tipoia simples.",
      "(B) Redução aberta e placas.",
      "(C) Redução fechada e imobilização gessada axilopalmar.",
      "(D) Redução fechada e haste intramedular."
    ],
    "correctAnswer": 2,
    "explanation": "Criança de 7 anos com fratura diafisária dos dois ossos do antebraço, fechada, sem lesão vascular ou nervosa e com pouca angulação (5 graus em AP e 10 graus em perfil). Em crianças pequenas, o osso tem grande capacidade de remodelação, e desvios desse tamanho estão dentro do limite aceitável para a idade.\n\nPor isso, o tratamento é conservador: redução fechada, se necessário, para alinhar a rotação e a angulação, e imobilização com gesso axilopalmar (braquiopalmar), com o cotovelo fletido, para bloquear a pronação e a supinação. O seguimento com radiografias nas primeiras semanas confirma que o alinhamento se mantém. A cirurgia fica para fraturas expostas, instáveis ou com desvio inaceitável após redução.",
    "commentary": "Tipoia simples (A): não imobiliza a fratura dos dois ossos nem controla a rotação; o desvio pode aumentar e consolidar em posição ruim.\n\nRedução aberta com placas (B): é reservada a adolescentes, fraturas expostas ou que não se mantêm reduzidas; numa criança de 7 anos com desvio aceitável, expõe a riscos sem benefício.\n\nRedução fechada com haste intramedular (D): a haste flexível é a opção cirúrgica para fraturas instáveis ou com desvio inaceitável, o que não é o caso.",
    "tip": "Fratura de antebraço em criança com pouco desvio: redução fechada e gesso axilopalmar; a remodelação corrige o resto.",
    "reference": "Beaty JH, Kasser JR. In Rockwood and Wilkins (ed). Fractures in Children. Baltimore: Lippincott Williams and Wilkins, 2001. Manual de trauma ortopédico / SBOT - Sociedade Brasileira de Ortopedia e Traumatologia; coordenadores, Isabel Pozzi... [et al.] - São Paulo: SBOT - Sociedade Brasileira de Ortopedia e Traumatologia, 2011.",
    "tags": [
      "ortopedia",
      "cirurgia pediátrica"
    ]
  },
  {
    "id": "tp2019-73",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Homem, 45 anos, tabagista, etilista, deu entrada no PS com queixa de dor de forte intensidade em região mesogástrica de início súbito há 6 horas, após vômitos intensos. Exame físico: hálito etílico, hipocorado 1+/4+, PA = 100 x 60 mmHg, FC = 110 bpm, abdome tenso, em tábua, doloroso à palpação em região de mesogástrio, sinal de Jobert positivo.\n\nO diagnóstico e o exame complementar a se solicitar são, respectivamente:",
    "options": [
      "(A) Gastrite aguda; endoscopia digestiva alta.",
      "(B) Úlcera perfurada; radiografia de tórax com cúpulas.",
      "(C) Úlcera terebrante; tomografia computadorizada de abdome.",
      "(D) Pancreatite aguda; amilase."
    ],
    "correctAnswer": 1,
    "explanation": "Dor abdominal súbita e intensa, abdome em tábua e sinal de Jobert (perda da macicez hepática por ar livre) em tabagista e etilista: úlcera péptica perfurada.\n\nA radiografia de tórax em pé com cúpulas diafragmáticas mostra pneumoperitônio.",
    "commentary": "Gastrite não causa peritonite com pneumoperitônio. A úlcera terebrante penetra órgão vizinho sem ar livre. A pancreatite não causa sinal de Jobert.",
    "reference": "Clínica Cirúrgica; Alipio Correia Neto, Manlio Esperanzini. Manual do Residente de Cirurgia.",
    "tags": [
      "cirurgia",
      "abdome agudo perfurativo"
    ]
  },
  {
    "id": "tp2021-88",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, com idade gestacional de 32 semanas, chega à emergência com dor abdominal de início súbito, contínua, associada a sangramento transvaginal de coloração escura. Traz ultrassom do dia anterior mostrando feto vivo e placenta corporal posterior. Exame físico: PA = 160 x 90 mmHg, feto longitudinal, pélvico, BCF = 110 bpm constante, útero hipertônico, colo fechado. A conduta é:",
    "options": [
      "(A) Cesárea imediata.",
      "(B) Conduta expectante.",
      "(C) Inibição de trabalho de parto.",
      "(D) Indução do trabalho de parto."
    ],
    "correctAnswer": 0,
    "explanation": "O quadro de dor abdominal contínua súbita, hipertonia uterina (útero lenhoso), elevação da pressão arterial e sofrimento fetal agudo (BCF 110 bpm fixo) com sangramento escuro é típico de Descolamento Prematuro de Placenta (DPP). Sendo um feto vivo com sofrimento agudo e sem parto vaginal iminente, indica-se a cesariana imediata.",
    "commentary": "A suspeita clínica de DPP é essencialmente clínica (dor abdominal súbita intensa contínua + hipertonia uterina + sangramento escuro). Sendo o feto vivo, e na presença de sofrimento fetal agudo sem parto vaginal iminente (no caso o colo está impérvio e fechado), a conduta prioritária é a resolução cirúrgica por cesariana rápida, precedida de amniotomia que reduz a hipertensão intraútero e evita infiltração miometrial (útero de Couvelaire) e coagulação intravascular disseminada.",
    "reference": "Fernandes CE, Silva de Sá MF. Tratado de Obstetrícia FEBRASGO. São Paulo: Elsevier, 2018; Montenegro CABR. Rezende Obstetrícia. 13ª ED. Rio de Janeiro: Guanabara Koogan, 2017.",
    "tags": [
      "obstetrícia",
      "descolamento de placenta",
      "urgência"
    ]
  },
  {
    "id": "tp2022-119",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Qual estratégia favorece o cuidado longitudinal e humanizado, permitindo relações clínicas de longa duração na APS?",
    "options": [
      "(A) Hierarquização da rede.",
      "(B) Regionalização intermunicipal.",
      "(C) Criação de vínculos e relação clínica humanizada.",
      "(D) Prática de uma clínica flexneriana."
    ],
    "correctAnswer": 2,
    "explanation": "A longitudinalidade é um dos atributos essenciais da Atenção Primária: o acompanhamento da mesma pessoa pela mesma equipe ao longo do tempo, independentemente de haver ou não doença. Ela só se sustenta quando existe vínculo, isto é, uma relação de confiança entre usuário e profissionais.\n\nNo caso, a mulher sobrecarregada como cuidadora conseguiu expor medos e angústias porque a equipe construiu essa relação próxima e humanizada. O vínculo permite enxergar a pessoa além da doença (o diabetes descompensado) e planejar o cuidado junto com ela.",
    "commentary": "Hierarquização (A): organiza os serviços em níveis de complexidade crescente; é uma diretriz de organização da rede, não a ferramenta que cria uma relação clínica duradoura.\n\nRegionalização (B): distribui os serviços dentro de uma região de saúde, entre municípios; também é organizativa e não explica o vínculo construído na UBS.\n\nClínica flexneriana (D): o modelo de Flexner é biomédico, centrado na doença, no hospital e na especialização; vai na direção oposta ao cuidado integral e humanizado descrito.",
    "tip": "Longitudinalidade depende de vínculo: mesma equipe, ao longo do tempo, com relação de confiança.",
    "reference": "Política Nacional de Atenção Básica (PNAB).",
    "tags": [
      "atenção primária",
      "princípios"
    ]
  },
  {
    "id": "tp2021-20",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Ciências Básicas",
    "text": "Homem, 44 anos, apresentou oclusão do ramo circunflexo da artéria coronária esquerda. Pode sofrer infarto do miocárdio prioritariamente em qual região cardíaca?",
    "options": [
      "(A) Ventrículos direito e esquerdo.",
      "(B) Átrio e ventrículo esquerdo.",
      "(C) Átrios direito e esquerdo.",
      "(D) Septo interventricular."
    ],
    "correctAnswer": 1,
    "explanation": "A artéria circunflexa, ramo da artéria coronária esquerda, é responsável prioritariamente por nutrir a parede lateral do ventrículo esquerdo e porções do átrio esquerdo.",
    "commentary": "A oclusão do ramo circunflexo da coronária esquerda (Cx) acarreta isquemia aguda (infarto) na parede lateral do ventrículo esquerdo e no átrio esquerdo. O septo interventricular e parede anterior são comumente nutridos pela interventricular anterior (ADA), enquanto o ventrículo direito é domínio da coronária direita (CD).",
    "reference": "Drake RL, Vogl AW, Mitchell AWM. Gray’s Anatomy for students. 2nd edition. Churchill Livingstone, Elsevier, Philadelphia, 2005.",
    "tags": [
      "anatomia",
      "cardiologia"
    ]
  },
  {
    "id": "enamed-2026-50",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Clínica Médica",
    "text": "Homem de 34 anos, tabagista, sedentário, com IMC 43 kg/m² e assintomático, comparece a uma consulta em Unidade Básica de Saúde relatando que seu pai foi diagnosticado com câncer de cólon aos 53 anos. O paciente demonstra preocupação com a doença.\n\nConsiderando-se o rastreamento do câncer colorretal desse paciente pelo SUS, a conduta nesse caso é solicitar colonoscopia",
    "options": [
      "(A) na consulta atual.",
      "(B) a partir dos 43 anos.",
      "(C) a partir dos 50 anos.",
      "(D) se a pesquisa de sangue oculto tiver resultado positivo."
    ],
    "correctAnswer": 1,
    "explanation": "Paciente com parente de primeiro grau diagnosticado com câncer colorretal antes dos 60 anos tem risco aumentado. A recomendação adotada no gabarito é iniciar o rastreamento com colonoscopia 10 anos antes da idade em que o familiar foi diagnosticado: 53 − 10 = 43 anos.\n\nO paciente, hoje com 34 anos e assintomático, ainda não tem indicação de colonoscopia.",
    "commentary": "Diretrizes internacionais (ex.: US Multi-Society Task Force) recomendam iniciar aos 40 anos ou 10 anos antes do diagnóstico do familiar, o que ocorrer primeiro — o que daria 40 anos; a questão segue a regra dos 10 anos. Pesquisa de sangue oculto não substitui a colonoscopia no risco aumentado. (Gabarito preliminar do INEP.)",
    "reference": "INCA / US Multi-Society Task Force on Colorectal Cancer",
    "tags": [
      "gastroenterologia",
      "rastreamento",
      "câncer colorretal"
    ]
  },
  {
    "id": "hosbos2027-27",
    "topography": "4.1",
    "topic": "Distúrbios ácido-base",
    "module": "Clínica Médica",
    "text": "Homem de 58 anos apresenta vômitos incoercíveis há 4 dias e, nas últimas 12 horas, confusão mental e taquipneia. AP: etilista crônico. Exame físico: PA: 90 x 58 mmHg, FC: 116 bpm, FR: 28 irpm e desidratação 3+/4+. Gasometria arterial: pH: 7,42, PaCO₂: 30 mmHg, bicarbonato: 19 mEq/L, sódio: 138 mEq/L, cloro: 92 mEq/L, potássio: 3,1 mEq/L, albumina: 3,0 g/dL.\n\nOs diagnósticos são",
    "options": [
      "(A) Acidose metabólica com ânion gap elevado, alcalose metabólica e alcalose respiratória.",
      "(B) Acidose metabólica com ânion gap normal, alcalose metabólica e acidose respiratória.",
      "(C) Alcalose metabólica e respiratória.",
      "(D) Acidose metabólica com ânion gap elevado, acidose metabólica com ânion gap normal e alcalose respiratória.",
      "(E) Alcalose respiratória e acidose respiratória."
    ],
    "correctAnswer": 0,
    "explanation": "pH normal não significa equilíbrio. Passo a passo:\n\n• Ânion-gap = 138 – (92 + 19) = 27; corrigido pela albumina de 3,0: cerca de 29,5. Está elevado: acidose metabólica de AG alto (cetoacidose alcoólica, lactato)\n• Delta-delta: o AG subiu cerca de 17 e o bicarbonato caiu só cerca de 5, indicando alcalose metabólica associada (vômitos, cloro baixo)\n• pCO₂ esperada para HCO₃⁻ de 19 = 1,5 × 19 + 8 ≈ 36,5; a medida é 30, logo há alcalose respiratória associada (taquipneia)\n\nSão três distúrbios: acidose metabólica de AG elevado, alcalose metabólica e alcalose respiratória.",
    "commentary": "AG normal e acidose respiratória (B): o AG está elevado e a pCO₂ está abaixo do esperado.\n\nSó alcalose metabólica e respiratória (C): ignora a acidose de AG alto.\n\nDuas acidoses metabólicas (D): não há acidose de AG normal; o delta-delta mostra alcalose metabólica.\n\nAlcalose e acidose respiratórias (E): é impossível ter as duas ao mesmo tempo.",
    "reference": "Harrison — Distúrbios ácido-base / Berend K et al. — Physiological approach to acid-base disturbances (NEJM 2014)",
    "tags": [
      "nefrologia",
      "distúrbios ácido-base",
      "ânion-gap",
      "delta-delta"
    ]
  },
  {
    "id": "hosbos2025-95",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Uma jovem de 17 anos de idade procura a unidade de saúde, solicitando informações sobre dose de reforço da vacina contra febre amarela. Relata que já foi vacinada contra essa doença anteriormente. Recomenda-se a aplicação da dose de reforço, caso ela",
    "options": [
      "(A) vá viajar para região ou país onde a doença seja endêmica.",
      "(B) esteja grávida.",
      "(C) tenha tomado a primeira dose há mais de 5 anos.",
      "(D) tenha tomado a primeira dose há mais de 10 anos.",
      "(E) tenha recebido a primeira dose antes de completar 5 anos de idade."
    ],
    "correctAnswer": 4,
    "explanation": "Pelo calendário do PNI, a vacina de febre amarela é feita aos 9 meses, com reforço aos 4 anos. Quem recebeu a primeira dose antes dos 5 anos e não tomou o reforço deve receber uma dose adicional. Quem foi vacinado a partir dos 5 anos tem dose única, sem reforço.",
    "commentary": "Viagem a área endêmica (A): quem tem esquema completo não precisa de reforço para viajar.\n\nGestação (B): a vacina é, em geral, contraindicada na gestação.\n\nPrimeira dose há mais de 5 anos (C) ou 10 anos (D): o reforço a cada 10 anos foi abolido; o critério é a idade em que a dose foi recebida.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação (2024) / Nota técnica sobre a vacina de febre amarela",
    "tags": [
      "febre amarela",
      "imunização",
      "calendário vacinal",
      "adolescente"
    ]
  },
  {
    "id": "revalida-2025-1-34",
    "module": "Ginecologia e Obstetrícia",
    "text": "Menina de 14 anos vai à consulta na unidade básica de saúde (UBS), acompanhada de sua mãe, relatando preocupação, pois todas as suas amigas da mesma faixa etária já menstruaram, exceto ela. A paciente apresenta as mamas desenvolvidas e alguns pelos pubianos e, durante a consulta, apresenta muitas dúvidas em relação à menstruação. Nesse caso, após orientar a menina sobre ciclo menstrual e sobre métodos contraceptivos, a conduta adequada é",
    "options": [
      "(A) solicitar exames complementares para investigação de amenorreia.",
      "(B) orientar a mãe e a filha a aguardarem a menstruação até os 16 anos.",
      "(C) indicar teste de progesterona oral para confirmar amenorreia primária.",
      "(D) solicitar ultrassonografia e dosagens hormonais para investigação de amenorreia."
    ],
    "correctAnswer": 1,
    "explanation": "Aos 14 anos, com mamas desenvolvidas e pelos pubianos, ainda não há amenorreia primária. Ela é investigada se não houver menstruação até os 15 anos com caracteres sexuais secundários (ou até 13 anos sem eles, ou 3 anos após a telarca). O gabarito considera adequado orientar e aguardar, com seguimento.",
    "commentary": "Investigar amenorreia agora (A e D) e teste de progesterona (C): ainda não há critério de amenorreia primária.\n\nObservação: diretrizes atuais (Febrasgo, ACOG) usam 15 anos como limite com desenvolvimento puberal; o enunciado do gabarito fala em 16 anos, critério mais antigo.",
    "reference": "Febrasgo — Amenorreias / ACOG — Menstruation in girls and adolescents",
    "tags": [
      "ginecologia",
      "ginecologia infanto-puberal",
      "amenorreia primária",
      "puberdade"
    ],
    "tip": "Amenorreia primária: sem menstruar aos 15 anos com caracteres sexuais (ou aos 13 sem eles).",
    "alert": "Gabarito discutível: as diretrizes atuais investigam amenorreia primária aos 15 anos (com caracteres sexuais); a alternativa do gabarito fala em 16 anos. Mantida a resposta do gabarito."
  },
  {
    "id": "sespe2026-71",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Pediatria",
    "text": "Adolescente de 14 anos evoluiu com hepatotoxicidade, no 10º dia de tratamento para tuberculose com esquema RIPE, o que levou à suspensão de seu tratamento por 20 dias.\n\nNa condução clínica, após melhora das transaminases, a melhor conduta é a seguinte:",
    "options": [
      "Refazer teste tuberculínico, Rx de tórax e cultura de escarro.",
      "O tratamento deve ser reiniciado com as drogas previamente usadas.",
      "O tratamento deve ser substituído por outros fármacos tuberculostáticos.",
      "O esquema deve ser reintroduzido após avaliação de exame de sensibilidade.",
      "O tratamento deve ser reintroduzido na sequência R/E/I/P e acrescentado 20 dias do esquema suspenso."
    ],
    "correctAnswer": 4,
    "explanation": "Hepatotoxicidade pelo esquema RIPE, com suspensão do tratamento. Pelo Manual de Recomendações do Ministério da Saúde, após a melhora clínica e das transaminases o esquema é reintroduzido de forma sequencial, para identificar a droga responsável: primeiro rifampicina com etambutol; depois de 3 a 7 dias, isoniazida; e depois de mais 3 a 7 dias, pirazinamida (a mais hepatotóxica). O tempo em que o tratamento ficou suspenso deve ser acrescentado ao final.",
    "commentary": "Repetir PPD, RX e cultura (A): o diagnóstico está feito; não muda a conduta da hepatotoxicidade.\n\nReiniciar todas as drogas juntas (B): se as enzimas subirem de novo, não se sabe qual droga causou.\n\nTrocar por outros fármacos (C): reservado para hepatopatia grave ou falha da reintrodução.\n\nTeste de sensibilidade (D): avalia resistência bacteriana, não toxicidade ao paciente.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2019)",
    "tags": [
      "tuberculose",
      "hepatotoxicidade",
      "esquema RIPE",
      "reintrodução sequencial"
    ],
    "tip": "Hepatite por RIPE: reintroduz RE → I → P, um de cada vez."
  },
  {
    "id": "cesupa2025-41",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "“Criado nos anos 1980, o Zé Gotinha é uma marca da luta contra a poliomielite” (Ministério da saúde, 2024).\n\nSobre a vacina em questão, é correto afirmar que, segundo a partir do dia 4 de novembro de 2024:",
    "options": [
      "O esquema a ser seguido será 2 doses da vacina inativada (VIP) e 2 doses da vacina oral (VOP).",
      "O esquema a ser seguido será 3 doses da VIP aos 2,4,6 meses e 2 reforços com a VOP aos 15m e 4 anos.",
      "O esquema a ser seguido será somente com a vacina VIP aos 2,4 ,6 m e um reforço aos 15m.",
      "O esquema a ser seguido será somente com a vacina VIP aos 2,4,6m e reforços aos 15m e 4 anos."
    ],
    "correctAnswer": 2,
    "explanation": "Em 4 de novembro de 2024, o Ministério da Saúde substituiu a vacina oral (VOP, \"gotinha\") pela inativada injetável (VIP) em todo o esquema contra a poliomielite.\n\nO novo esquema:\n\n• Vacinação primária: VIP aos 2, 4 e 6 meses.\n• Reforço único: VIP aos 15 meses.\n\nO reforço dos 4 anos, que era feito com VOP, deixou de existir. A mudança elimina o risco, ainda que raro, de poliomielite associada à vacina oral e de poliovírus derivado da vacina.",
    "commentary": "2 doses de VIP e 2 de VOP (A): esquema antigo de transição; a VOP foi retirada do calendário de rotina.\n\nVIP aos 2, 4 e 6 meses e reforços com VOP aos 15 meses e 4 anos (B): esse era o esquema até outubro de 2024.\n\nVIP aos 2, 4 e 6 meses e reforços aos 15 meses e 4 anos (D): o reforço dos 4 anos foi retirado; agora é apenas um reforço aos 15 meses.",
    "tip": "Pólio desde 11/2024: só VIP — 2, 4 e 6 meses + reforço aos 15 meses. Fim da gotinha e do reforço dos 4 anos.",
    "reference": "Ministério da Saúde. Nota técnica sobre a substituição da VOP pela VIP no Calendário Nacional de Vacinação, 2024.",
    "tags": [
      "calendário vacinal",
      "poliomielite",
      "VIP"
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
    "id": "famerp2026-47",
    "topography": "11",
    "module": "Pediatria",
    "text": "A febre é uma das principais queixas nos departamentos de emergências pediátricas.\n\nNa avaliação de um paciente com febre sem sinais localizatórios com idade entre 1 a 3 meses, a definição entre alto e baixo risco de uma infecção bacteriana grave depende dos seguintes exames:",
    "options": [
      "Hemograma, Urinálise",
      "Hemograma, coprocultura e Liquor",
      "Hemograma, hemocultura, Urinalise",
      "Hemograma, Urinálise, Liquor e Raio X de tórax"
    ],
    "correctAnswer": 0,
    "explanation": "Lactentes de 1 a 3 meses com febre sem sinais localizatórios: a classificação de risco para infecção bacteriana grave (critérios de Rochester e similares) combina o estado geral (bom aspecto, previamente hígido, a termo) com exames de triagem — hemograma (leucócitos entre 5.000 e 15.000, bastões < 1.500) e exame de urina (urinálise com até 10 leucócitos por campo). O gabarito considerou esses dois exames como os que definem alto ou baixo risco.\n\nNos protocolos mais recentes, acrescentam-se marcadores inflamatórios (PCR, procalcitonina) e a hemocultura entra na investigação dos casos de risco.",
    "commentary": "Hemograma, coprocultura e líquor (B): coprocultura só se houver diarreia; o líquor é feito em casos de alto risco ou antes de antibiótico, não para classificar o risco.\n\nHemograma, hemocultura e urinálise (C): a hemocultura não fica pronta a tempo para classificar o risco; é exame de investigação, não de triagem.\n\nHemograma, urinálise, líquor e radiografia (D): a radiografia só se houver sintomas respiratórios; líquor não é rotina em baixo risco.",
    "alert": "Questão com nuance: protocolos atuais (AAP 2021, PECARN) usam também PCR e procalcitonina na estratificação e indicam hemocultura e urocultura em grande parte dos lactentes febris. O gabarito oficial é A (critérios de Rochester).",
    "tip": "Febre sem sinais em 1–3 meses (Rochester): bom estado + leucócitos 5–15 mil + urina normal = baixo risco.",
    "reference": "Sociedade Brasileira de Pediatria. Febre sem sinais localizatórios — Documento científico, 2021. Pantell RH et al. AAP Clinical Practice Guideline: Evaluation and Management of Well-Appearing Febrile Infants 8 to 60 Days Old, 2021.",
    "tags": [
      "febre sem sinais localizatórios",
      "lactente",
      "critérios de Rochester",
      "infecção bacteriana grave"
    ]
  },
  {
    "id": "amrigs2025-8",
    "module": "Clínica Médica",
    "text": "Dor crônica difusa, subjetividade dos sintomas, preponderância em mulheres e falta de dados objetivos de imagem e de exames laboratoriais fazem com que a principal suspeita clínica seja de:",
    "options": [
      "Artrite reumatoide.",
      "Polimialgia reumática.",
      "Fibromialgia.",
      "Depressão."
    ],
    "correctAnswer": 2,
    "explanation": "Dor crônica difusa, sintomas subjetivos (fadiga, sono não reparador, alterações cognitivas), predomínio em mulheres e exames laboratoriais e de imagem normais compõem o quadro clássico da fibromialgia, cujo diagnóstico é clínico (critérios ACR 2010/2016: índice de dor generalizada e escala de gravidade de sintomas, por pelo menos 3 meses).",
    "commentary": "Artrite reumatoide (A): há sinovite objetiva, provas inflamatórias e autoanticorpos alterados e erosões na imagem.\n\nPolimialgia reumática (B): acomete idosos (>50 anos), com dor e rigidez de cinturas e VHS/PCR elevados.\n\nDepressão (D): é comorbidade frequente, mas não explica sozinha a síndrome dolorosa difusa descrita.",
    "reference": "Recomendações da Sociedade Brasileira de Reumatologia para o diagnóstico e tratamento da fibromialgia / Critérios ACR 2016",
    "tags": [
      "fibromialgia",
      "dor crônica",
      "reumatologia"
    ],
    "tip": "Dor difusa + exames normais + mulher = fibromialgia."
  },
  {
    "id": "amrigs2026-76",
    "module": "Pediatria",
    "text": "Em uma criança vítima de acidente por submersão, a lesão que mais agressivamente deve ser tratada, por estar diretamente relacionada à morbimortalidade nesse tipo de acidente, é a:",
    "options": [
      "Hipernatremia por afogamento em água salgada.",
      "Hipoxemia sistêmica.",
      "Infecção por afogamento em águas contaminadas.",
      "Obstrução de via aérea pela aspiração de água."
    ],
    "correctAnswer": 1,
    "explanation": "No afogamento, a lesão central é a hipóxia: a aspiração de água lesa o surfactante e a membrana alveolocapilar, causando shunt e hipoxemia, que levam à parada cardíaca e à lesão cerebral. A correção agressiva da hipoxemia (ventilação, oxigênio, PEEP) é o que mais muda a morbimortalidade.",
    "commentary": "Hipernatremia em água salgada (A): a quantidade aspirada raramente causa distúrbio eletrolítico relevante.\n\nInfecção (C): complicação possível e tardia, não a prioridade.\n\nObstrução da via aérea por água (D): a água aspirada não obstrui a via aérea; manobras para \"retirar água\" (como Heimlich) não são indicadas.",
    "reference": "Sociedade Brasileira de Salvamento Aquático — Afogamento / AHA — Drowning (2019)",
    "tags": [
      "afogamento",
      "hipoxemia",
      "emergência pediátrica"
    ],
    "tip": "Afogamento: o problema é a hipóxia — ventile e oxigene."
  },
  {
    "id": "cerman2026-45",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual o método considerado padrão ouro no diagnóstico de pólipo endometrial?",
    "options": [
      "(A) Ultrassonografia transvaginal.",
      "(B) Histeroscopia.",
      "(C) Histerossonografia.",
      "(D) Histerossalpingografia."
    ],
    "correctAnswer": 1,
    "explanation": "A histeroscopia é o padrão-ouro para o diagnóstico de pólipo endometrial: permite visualização direta da cavidade, biópsia dirigida e, no mesmo tempo, a ressecção (\"see and treat\").",
    "commentary": "US transvaginal (A): é o exame inicial, mas com menor acurácia.\n\nHisterossonografia (C): tem boa acurácia, superior à US simples, mas não permite biópsia nem tratamento.\n\nHisterossalpingografia (D): avalia permeabilidade tubária; mostra falhas de enchimento inespecíficas.",
    "reference": "AAGL Practice Guidelines for the Diagnosis and Management of Endometrial Polyps (2012)",
    "tags": [
      "pólipo endometrial",
      "histeroscopia",
      "padrão-ouro"
    ]
  },
  {
    "id": "feluma2027-8",
    "module": "Cirurgia",
    "text": "Paciente do sexo feminino, 47 anos de idade, encontra-se no 1º dia de pós-operatório de colecistectomia videolaparoscópica sem intercorrências. Está consciente, hemodinamicamente estável, sem náuseas, com dor leve controlada e aceitando líquidos por via oral. Apresenta débito seroso discreto em dreno sub-hepático. Diurese adequada.\n\nCom relação ao quadro clínico descrito acima, é CORRETO afirmar que a prescrição pós-operatória deve",
    "options": [
      "manter dieta oral leve associada à analgesia e redução progressiva da hidratação venosa",
      "manter hidratação venosa plena associada à suspensão da dieta oral até retirada do dreno",
      "manter nutrição parenteral associada à antibioticoterapia até retirada do dreno abdominal",
      "manter dieta zero associada à analgesia venosa contínua até normalização completa do débito do dreno"
    ],
    "correctAnswer": 0,
    "explanation": "Primeiro dia após colecistectomia laparoscópica sem complicações, paciente estável, sem náuseas, com dor controlada e aceitando líquidos. A prescrição deve seguir os princípios de recuperação acelerada (ERAS/ACERTO): dieta oral precoce progredindo conforme aceitação, analgesia multimodal e redução/suspensão da hidratação venosa. Um dreno com débito seroso discreto não impede a dieta.",
    "commentary": "Hidratação venosa plena e dieta suspensa até retirar o dreno (B): jejum prolongado não tem justificativa e atrasa a recuperação.\n\nNutrição parenteral com antibiótico (C): não há indicação de NPT em paciente que se alimenta nem de antibiótico terapêutico.\n\nDieta zero com analgesia contínua (D): contraria a recuperação acelerada; o débito do dreno não condiciona a dieta.",
    "reference": "Projeto ACERTO – Aguilar-Nascimento JE; ERAS Society Guidelines",
    "tags": [
      "pós-operatório",
      "colecistectomia",
      "ERAS",
      "projeto ACERTO",
      "dieta precoce"
    ],
    "tip": "Pós-operatório sem intercorrências: dieta precoce e menos soro (ACERTO)."
  },
  {
    "id": "fubog2025-94",
    "module": "Saúde Coletiva",
    "text": "Com relação à importância da atualização da lista nacional de agravos de notificação compulsória pela Portaria GM/MS Nº 217/2023, é CORRETO afirmar que:",
    "options": [
      "Elimina a necessidade de monitoramento de epizootias",
      "Reduz a necessidade de notificação de novos agravos",
      "Limita a notificação apenas a doenças de causa conhecida",
      "Garante a vigilância contínua e atualizada de eventos que possam ameaçar a saúde pública"
    ],
    "correctAnswer": 3,
    "explanation": "A lista nacional de doenças e agravos de notificação compulsória é atualizada periodicamente (Portaria GM/MS 217/2023, que incluiu, por exemplo, a mpox e outros eventos) para que a vigilância acompanhe o cenário epidemiológico, garantindo monitoramento contínuo e atualizado de eventos que possam ameaçar a saúde pública, inclusive epizootias e eventos de saúde pública.",
    "commentary": "Elimina o monitoramento de epizootias (A): epizootias de interesse (como morte de primatas por febre amarela) continuam na lista.\n\nReduz a necessidade de notificar novos agravos (B): atualizações costumam incluir novos agravos.\n\nLimita a doenças de causa conhecida (C): eventos de saúde pública inusitados ou de causa desconhecida também devem ser notificados.",
    "reference": "Ministério da Saúde – Portaria GM/MS nº 217, de 1º de março de 2023",
    "tags": [
      "notificação compulsória",
      "vigilância epidemiológica",
      "doenças de notificação"
    ],
    "tip": "Lista de notificação compulsória: atualizada para acompanhar ameaças à saúde pública."
  },
  {
    "id": "viv2026-69",
    "module": "Ginecologia e Obstetrícia",
    "text": "A causa mais comum de sangramento uterino anormal em mulheres na pós-menopausa é:",
    "options": [
      "Câncer de endométrio",
      "Hiperplasia endometrial",
      "Pólipos endometriais",
      "Atrofia endometrial"
    ],
    "correctAnswer": 3,
    "explanation": "A causa mais frequente de sangramento uterino na pós-menopausa é a atrofia endometrial (e vaginal), responsável por cerca de 60–80% dos casos. Ainda assim, todo sangramento pós-menopausa deve ser investigado (ultrassom transvaginal com medida endometrial e, se > 4 mm ou persistente, biópsia/histeroscopia) para excluir câncer de endométrio (cerca de 10%).",
    "commentary": "Câncer de endométrio (A): é a causa a ser excluída, mas não a mais comum.\n\nHiperplasia endometrial (B) e pólipos (C): causas menos frequentes que a atrofia.",
    "reference": "Febrasgo – Sangramento uterino na pós-menopausa; ACOG Committee Opinion nº 734 (2018)",
    "tags": [
      "sangramento pós-menopausa",
      "atrofia endometrial",
      "ginecologia"
    ],
    "tip": "Sangramento pós-menopausa: atrofia é a mais comum, mas câncer precisa ser excluído."
  },
  {
    "id": "hcpa2025-60",
    "module": "Cirurgia",
    "text": "Menino de 12 anos apresentou quadro de dor testicular aguda à esquerda de grande intensidade com 5 horas de evolução, não associado a trauma, tendo sido encaminhado à Emergência. Após avaliação inicial, o cirurgião plantonista solicitou ultrassonografia com Doppler, porém esse exame em caráter de urgência não está disponível no hospital.\n\nConsiderando o quadro clínico, qual a conduta mais adequada?",
    "options": [
      "Transferência imediata do paciente para serviço médico com disponibilidade para realização do exame",
      "Analgesia, antibioticoterapia e suspensório escrotal",
      "Cintilografia escrotal e orquiectomia unilateral",
      "Exploração cirúrgica e orquidopexia bilateral"
    ],
    "correctAnswer": 3,
    "explanation": "Adolescente com dor testicular aguda e intensa há 5 horas, sem trauma: torção testicular até prova em contrário. Sem Doppler disponível de imediato, não se deve atrasar a cirurgia — a viabilidade cai muito após 6 horas. A conduta é exploração cirúrgica imediata, com distorção e orquidopexia bilateral (ou orquiectomia se necrose).",
    "commentary": "Transferir para fazer o exame (A): o atraso compromete a viabilidade do testículo.\n\nAnalgesia, antibiótico e suspensório (B): tratamento de epididimite, que não deve ser assumido sem excluir torção.\n\nCintilografia e orquiectomia unilateral (C): a cintilografia atrasa a cirurgia, e a orquiectomia só se o testículo estiver inviável, com fixação contralateral.",
    "reference": "European Association of Urology – Paediatric Urology Guidelines (2024)",
    "tags": [
      "torção testicular",
      "escroto agudo",
      "urologia pediátrica",
      "emergência cirúrgica"
    ],
    "tip": "Suspeita de torção sem Doppler: explorar já."
  },
  {
    "id": "hevv2026-19",
    "module": "Clínica Médica",
    "text": "Mulher de 40 anos, com diagnóstico de doença de Graves, procura o pronto-socorro com febre, taquicardia e tremores. Relata interrupção do metimazol há um mês. Ao exame: PA 130 × 75 mmHg, FC 140 bpm, FR 26 irpm, T 38,9 °C, agitação psicomotora e sudorese intensa. Laboratório: TSH < 0,02; T4 livre 4,8 ng/dL (VR: 0,8–1,8).\n\nApós estabilização inicial com betabloqueador e propiltiouracil, qual é o PRÓXIMO passo na sequência terapêutica?",
    "options": [
      "(A) Iniciar corticoide EV.",
      "(B) Administrar verapamil para controle de taquicardia refratária.",
      "(C) Introduzir iodo antes da tionamida para bloquear a liberação hormonal.",
      "(D) Administrar iodo uma hora após o propiltiouracil."
    ],
    "correctAnswer": 3,
    "explanation": "Crise tireotóxica (tempestade tireoidiana): febre, taquicardia acentuada, agitação e tireotoxicose em paciente com Graves que suspendeu a medicação. O tratamento combina várias frentes:\n• Betabloqueador (propranolol) para os efeitos adrenérgicos.\n• Tionamida (propiltiouracil, que também reduz a conversão periférica de T4 em T3) para bloquear a síntese.\n• Iodo inorgânico (lugol ou iodeto de potássio) para bloquear a liberação de hormônio pré-formado — sempre pelo menos 1 hora após a tionamida, para não servir de substrato para nova síntese.\n• Corticoide (hidrocortisona), também parte do tratamento.\n\nA banca considerou como próximo passo o iodo administrado 1 hora após o PTU.",
    "commentary": "Corticoide (A): também é recomendado na crise tireotóxica e costuma ser dado precocemente; a banca, porém, valorizou a sequência tionamida → iodo.\n\nVerapamil (B): bloqueador de canal de cálcio só é alternativa se houver contraindicação ao betabloqueador; não é o passo seguinte.\n\nIodo antes da tionamida (C): fornece substrato para síntese hormonal e pode agravar a tireotoxicose (efeito Jod-Basedow).",
    "reference": "Diretriz da American Thyroid Association para hipertireoidismo (2016); Consenso Brasileiro de Hipertireoidismo (SBEM)",
    "tags": [
      "crise tireotóxica",
      "doença de Graves",
      "propiltiouracil",
      "emergências endócrinas"
    ],
    "tip": "Na crise tireotóxica, iodo só 1 hora depois da tionamida."
  },
  {
    "id": "hnmd2026-14",
    "module": "Saúde Coletiva",
    "text": "Uma gestante assintomática realizou um teste para toxoplasmose com resultado de IgM reagente isoladamente, após apresentar 2 testes anteriores negativos para IgM e IgG. Ela iniciou tratamento específico e após 3 semanas realizou novo teste, cujo resultado foi negativo para ambas imunoglobulinas. O que ocorreu nesse caso?",
    "options": [
      "(A) Confusão.",
      "(B) Causalidade reversa.",
      "(C) Erro tipo I.",
      "(D) Erro tipo II.",
      "(E) Infecção aguda por toxoplasma."
    ],
    "correctAnswer": 2,
    "explanation": "A IgM reagente isolada, seguida de IgM e IgG negativos 3 semanas depois, mostra que não houve infecção: sem soroconversão da IgG, o primeiro resultado foi um falso positivo.\n\nA banca equiparou o falso positivo ao erro tipo I (rejeitar a hipótese nula de ausência de doença quando ela é verdadeira).",
    "commentary": "Confusão (A): é viés de estudos, quando uma terceira variável distorce a associação entre exposição e desfecho.\n\nCausalidade reversa (B): ocorre quando o desfecho é que provoca a exposição; não se aplica a um exame isolado.\n\nErro tipo II (D): equivale ao falso negativo, situação oposta.\n\nInfecção aguda (E): na infecção aguda, a IgG soroconverteria em 3 semanas.",
    "reference": "Medronho — Epidemiologia / Ministério da Saúde — Protocolo de Toxoplasmose Gestacional e Congênita (2018)",
    "tags": [
      "bioestatística",
      "erro tipo I",
      "toxoplasmose gestacional",
      "testes diagnósticos"
    ]
  },
  {
    "id": "hob2025-8",
    "module": "Clínica Médica",
    "text": "A Densidade Mineral Óssea (DMO) é um indicador crucial da saúde óssea e é avaliada por meio de métodos como a Densitometria. A opção que descreve corretamente a interpretação do Z-score em relação à DMO é:",
    "options": [
      "(A) Um Z-score > -2.0 indica que a DMO está dentro da faixa esperada para a idade.",
      "(B) Um Z-score > 0.0 indica risco elevado de fraturas.",
      "(C) Um Z-score ≤ -2.0 sugere que a DMO está dentro da faixa esperada para a idade.",
      "(D) DMO considerada acima da média para a idade é representada por um Z-score ≤ -2.0."
    ],
    "correctAnswer": 0,
    "explanation": "O escore Z compara a densidade mineral óssea com a média de pessoas da mesma idade e sexo. É usado em crianças, mulheres antes da menopausa e homens com menos de 50 anos: Z > −2,0 indica DMO dentro do esperado para a idade; Z ≤ −2,0 indica DMO abaixo do esperado, o que motiva investigar causas secundárias.",
    "commentary": "Z > 0 indica risco de fratura (B): Z positivo indica DMO acima da média.\n\nZ ≤ −2 dentro do esperado (C): indica DMO abaixo do esperado.\n\nZ ≤ −2 acima da média (D): também inverte o significado.",
    "reference": "ISCD Official Positions — Adult (2023)",
    "tags": [
      "endocrinologia",
      "densitometria óssea",
      "osteoporose",
      "escore Z"
    ]
  },
  {
    "id": "silvestre2026-38",
    "module": "Cirurgia",
    "text": "Numa criança de 8 anos apresentando episódios de sangramento intestinal indolor com colonoscopia normal, a principal hipótese diagnostica é:",
    "options": [
      "(A) Diverticulite aguda",
      "(B) Polipo infantil",
      "(C) Intussuscepcao",
      "(D) Doenca de Crohn",
      "(E) Diverticulo de Meckel"
    ],
    "correctAnswer": 4,
    "explanation": "Sangramento intestinal indolor em criança, com colonoscopia normal, sugere divertículo de Meckel: a mucosa gástrica ectópica secreta ácido e ulcera o íleo adjacente. O diagnóstico é feito por cintilografia com tecnécio-99m (pertecnetato).",
    "commentary": "Diverticulite aguda (A): doença de adultos, com dor.\n\nPólipo juvenil (B): é causa comum de sangramento indolor, mas seria visto na colonoscopia.\n\nIntussuscepção (C): dor em cólica, massa e fezes em \"geleia de framboesa\", em lactentes.\n\nDoença de Crohn (D): diarreia, dor, perda de peso, e a colonoscopia mostraria lesões.",
    "reference": "Nelson — Tratado de Pediatria / Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia pediátrica",
      "divertículo de Meckel",
      "hemorragia digestiva"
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
    "id": "huse2026-5",
    "module": "Cirurgia",
    "text": "Sobre a anatomia da região inguinal: a hérnia associada com o Triângulo de Hesselbach e o seu limite superolateral são, respectivamente:",
    "options": [
      "(A) Hérnia indireta. Ligamento inguinal.",
      "(B) Hérnia indireta. Vasos epigástricos inferiores.",
      "(C) Hérnia direta. Ligamento inguinal.",
      "(D) Hérnia direta. Borda lateral da bainha do reto abdominal.",
      "(E) Hérnia direta. Vasos epigástricos inferiores."
    ],
    "correctAnswer": 4,
    "explanation": "O triângulo de Hesselbach é limitado lateralmente (superolateral) pelos vasos epigástricos inferiores, medialmente pela borda lateral do reto abdominal e inferiormente pelo ligamento inguinal. As hérnias diretas surgem nesse triângulo, mediais aos vasos epigástricos.",
    "commentary": "Hérnia indireta (A e B): sai pelo anel inguinal profundo, lateral aos vasos epigástricos.\n\nLigamento inguinal (C): é o limite inferior.\n\nBorda do reto abdominal (D): é o limite medial.",
    "reference": "Sabiston — Tratado de Cirurgia / Netter — Atlas de Anatomia Humana",
    "tags": [
      "cirurgia",
      "hérnia inguinal",
      "triângulo de Hesselbach",
      "anatomia"
    ]
  },
  {
    "id": "iamspe2025-19",
    "module": "Clínica Médica",
    "text": "Na avaliação clínica de um paciente com doença renal crônica, a presença de anemia está associada à/ao:",
    "options": [
      "Déficit de ferro decorrente de perda sanguínea oculta.",
      "Elevação dos níveis de ureia e creatinina séricos.",
      "Redução da produção de eritropoietina pelo rim.",
      "Distúrbios eletrolíticos, como hipercalemia e hiponatremia.",
      "Aumento da pressão arterial sistêmica e risco cardiovascular."
    ],
    "correctAnswer": 2,
    "explanation": "A anemia da doença renal crônica é normocítica e normocrômica e decorre principalmente da produção inadequada de eritropoietina pelos fibroblastos peritubulares renais. Contribuem também deficiência de ferro, inflamação (hepcidina) e menor sobrevida das hemácias.",
    "commentary": "Perda sanguínea oculta com déficit de ferro (A): contribui, mas não é o mecanismo principal.\n\nElevação de ureia e creatinina (B): marcam a perda de função, mas não causam a anemia diretamente.\n\nDistúrbios eletrolíticos (D): não causam anemia.\n\nPressão arterial e risco cardiovascular (E): a anemia piora o risco cardiovascular, não o contrário.",
    "tip": "Anemia da DRC: corrigir ferro antes de iniciar eritropoietina; alvo de Hb 10–11,5 g/dL.",
    "reference": "KDIGO Clinical Practice Guideline for Anemia in CKD, 2012.",
    "tags": [
      "doença renal crônica",
      "anemia",
      "eritropoietina",
      "nefrologia"
    ]
  },
  {
    "id": "icci2026-3",
    "module": "Saúde Coletiva",
    "text": "A história natural da doença tem desenvolvimento em dois períodos sequenciados. Esses períodos são, respectivamente, denominados de",
    "options": [
      "período agudo e período crônico.",
      "período epidemiológico e período patológico.",
      "período de prevenção e período de recuperação.",
      "período de incubação e período de transmissão."
    ],
    "correctAnswer": 1,
    "explanation": "No modelo de Leavell e Clark, a história natural da doença tem dois períodos: o pré-patogênico (epidemiológico), em que interagem agente, hospedeiro e ambiente antes do adoecimento, e o patogênico (patológico), que vai das primeiras alterações no organismo até a cura, cronificação, invalidez ou morte.",
    "commentary": "Agudo e crônico (A): são formas evolutivas, não os períodos do modelo.\n\nPrevenção e recuperação (C): são níveis de ação, não períodos.\n\nIncubação e transmissão (D): são conceitos de doenças infecciosas.",
    "tip": "Pré-patogênico = epidemiológico; patogênico = patológico.",
    "reference": "Leavell HR, Clark EG. Medicina Preventiva, 1976. Rouquayrol — Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "história natural da doença",
      "modelo de Leavell e Clark",
      "epidemiologia",
      "saúde coletiva"
    ]
  }
];
