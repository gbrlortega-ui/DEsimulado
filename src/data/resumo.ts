// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 4994;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 963,
  "Clínica Médica": 1050,
  "Cirurgia": 937,
  "Ginecologia e Obstetrícia": 970,
  "Saúde Coletiva": 907,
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
  "Saúde Coletiva|IAMSPE": 27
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
    "id": "tp2020-62",
    "topography": "11",
    "topic": "ITU pediátrica",
    "module": "Pediatria",
    "text": "Escolar de sete anos, sexo feminino, está há dois dias em tratamento para provável infecção do trato urinário com sulfametoxazol-trimetoprim, na dose de 40mg/kg/dia de sulfa. No início do quadro, apresentava urgência, dor e dificuldade para urinar. No momento, a mãe refere melhora significativa das queixas, entretanto o resultado da urinocultura mostra 500.000 colônias de E.coli resistente ao antimicrobiano em uso.\n\nA conduta, neste caso, deverá ser:",
    "options": [
      "(A) Trocar o antimicrobiano em uso de acordo com a sensibilidade in vitro.",
      "(B) Trocar o antimicrobiano em uso por ácido nalidíxico.",
      "(C) Trocar o antimicrobiano em uso por amoxicilina oral.",
      "(D) Manter o esquema antimicrobiano em uso."
    ],
    "correctAnswer": 3,
    "explanation": "Na ITU baixa, a resposta clínica ao antimicrobiano é suficiente para mantê-lo, mesmo com resistência in vitro: a concentração urinária do fármaco costuma ser muito maior que a dos discos do antibiograma.",
    "commentary": "Trocar o antibiótico em uma criança que já melhorou é desnecessário. Ácido nalidíxico e amoxicilina não estão indicados com base no antibiograma.",
    "reference": "National Institute for Health and Clinical Excellence. UrinaryTractInfection in Children: Diagnosis, Tratament, and Longterm Management: Nice Clinical Guideline 54. London, England: National Institute for Health and Clinical Excellence; 2007. Available at: www.nice.org.uk/nicemedia/live/11819/36032/36032.pdf.",
    "tags": [
      "pediatria",
      "infecção urinária"
    ]
  },
  {
    "id": "tp2024-61",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Maria, de 30 anos, é uma mulher saudável que realizou uma cirurgia cesariana há 6 meses. A recuperação inicial foi boa. Retorna relatando que a cicatriz está aumentando de tamanho, está elevada, rígida e com coloração mais escura. Ela também menciona que a área está frequentemente coçando e dolorida ao toque. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Dermatofibroma",
      "(B) Tipo de cicatrização hipertrófica",
      "(C) Infecção de ferida operatória",
      "(D) Tipo de cicatrização queloide"
    ],
    "correctAnswer": 3,
    "explanation": "Seis meses depois da cesárea, a cicatriz continua crescendo, está elevada, endurecida, mais escura que a pele vizinha, coça e dói. Esse comportamento, de uma cicatriz que segue aumentando meses depois da cirurgia, é o do queloide.\n\nO queloide resulta da produção excessiva e desorganizada de colágeno e ultrapassa as bordas da incisão e invade a pele vizinha; não regride sozinho e tende a voltar depois da retirada cirúrgica isolada. É mais comum em pele negra e em áreas como tórax, ombros e lóbulos das orelhas. O tratamento combina corticoide intralesional, placas de silicone e compressão, deixando a cirurgia para casos selecionados e associada a outras terapias.",
    "commentary": "Dermatofibroma (A): é um nódulo firme e pequeno, geralmente nas pernas, que afunda quando pinçado (sinal da covinha) e não surge sobre cicatriz cirúrgica.\n\nCicatriz hipertrófica (B): também é elevada e pode coçar, mas aparece nas primeiras semanas, fica dentro dos limites da incisão e costuma regredir com o tempo.\n\nInfecção de ferida operatória (C): ocorre nos primeiros dias a semanas, com calor, hiperemia, secreção e às vezes febre; a recuperação inicial foi boa.",
    "tip": "Queloide passa da borda da ferida e não regride; hipertrófica fica dentro da borda e melhora sozinha.",
    "reference": "Sabiston - Tratado de Cirurgia - Townsend, Courtney; Beauchamp, Daniel - 2 Volumes - 18ª Ed. Cirurgia Vascular: Doenças Vasculares Periféricas, 4ª edição, volume 01 e 02 Maffei, Lastória, Yoshida, Rollo, Giannini, Moura.",
    "tags": [
      "cirurgia geral",
      "cicatrização"
    ]
  },
  {
    "id": "tp2026-72",
    "topography": "4.1",
    "topic": "Nefrolitíase",
    "module": "Cirurgia",
    "text": "Homem, 29 anos, apresenta-se no pronto-socorro com quadro de dor lombar à direita de forte intensidade, com irradiação para região genital ipsilateral, acompanhado de náuseas e urina escura. Não apresentava febre. Foi medicado com melhora importante do quadro. Realizada tomografia sem contraste, que evidenciou cálculo de 4mm em ureter direito distal, sem hidronefrose. Ureia e creatinina séricas normais. Qual a conduta?",
    "options": [
      "(A) Analgesia e alfa bloqueador (tansulozina)",
      "(B) Ureterolitotripsia de urgência",
      "(C) Tratamento sintomático e antibioticoprofilaxia",
      "(D) Litotripsia extracorpórea"
    ],
    "correctAnswer": 0,
    "explanation": "Para cálculos ureterais distais menores que 10 mm em pacientes estáveis, sem infecção, sem obstrução bilateral ou rim único e com dor controlada, a conduta ideal é a Terapia Expulsiva Médica (MET) com alfa-bloqueador (tansulozina) e analgesia.",
    "commentary": "Trata-se de cólica nefrética por cálculo ureteral distal pequeno (4mm). Uma vez obtido o controle da dor com analgésicos e na ausência de fatores de complicação (infecção, insuficiência renal, hidronefrose grave, anúria ou obstrução bilateral), a conduta padrão é o manejo conservador/expulsivo. O uso de alfabloqueadores como a tansulozina reduz o espasmo do músculo liso ureteral distal, acelerando significativamente a eliminação espontânea do cálculo (MET). Sobre os distratores: (B) A ureterolitotripsia cirúrgica de urgência não se justifica dada a alta taxa de eliminação espontânea de cálculos < 5 mm estáveis. (C) Antibioticoprofilaxia não tem papel em litíase não infectada. (D) A litotripsia extracorpórea por ondas de choque (LEOC) é preferida para cálculos renais pequenos e ureterais proximais, não se aplicando de rotina como primeira linha para ureter distal de 4 mm.",
    "reference": "Campbell-Walsh-Wein Urology. 11ª ed. Elsevier.",
    "tags": [
      "urologia",
      "litíase urinária",
      "conduta"
    ]
  },
  {
    "id": "tp2025-88",
    "topography": "5.1",
    "topic": "Candidíase vaginal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 28 anos, refere que apresentou infecção urinária e utilizou antibiótico por 10 dias; procura agora a UBS com queixa de ardência e desconforto vulvar. Nega odor desagradável. O exame especular revela secreção esbranquiçada, espessa e aderente às paredes vaginais. O pH vaginal está em 4,0. Assinale a alternativa com a hipótese diagnóstica:",
    "options": [
      "(A) Tricomoníase",
      "(B) Vaginose bacteriana",
      "(C) Candidíase vulvovaginal",
      "(D) Cervicite mucopurulenta"
    ],
    "correctAnswer": 2,
    "explanation": "A candidíase vulvovaginal apresenta-se com corrimento esbranquiçado pastoso grumoso aderido às paredes vaginais, pH vaginal fisiológico (< 4,5), ardência e história típica de uso de antibióticos de amplo espectro.",
    "commentary": "O tratamento antibiótico elimina os lactobacilos vaginais protetores produtores de ácido lático, impulsionando a proliferação agressiva e oportunista de fungos do gênero Candida. Os seus atributos clínicos e de bancada típicos constituem corrimento esbranquiçado que se assemelha a \"nata de coalhada\", com ardência/prurido intensificados locais, sem odor desagradável, e pH vaginal persistentemente menor do que 4,5 (neste cenário 4,0). A vaginose apresenta pH mais alcalino (> 4,5), as aminas livres provocam comumente odor fétido pronunciado e a tricomoníase expõe corrimento amarelado bolhoso.",
    "reference": "CDC. Guidelines for Treatment of Sexually Transmitted Diseases, 2021.",
    "tags": [
      "infectologia",
      "leucorreias"
    ]
  },
  {
    "id": "tp2022-102",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Sobre as epidemias de fonte comum (difundidas pelo mesmo veículo como água ou alimentos), observa-se:",
    "options": [
      "(A) Explosividade de surto.",
      "(B) Casos dispersos em diferentes áreas geográficas.",
      "(C) Ocorrência de casos secundários.",
      "(D) Propagação da doença de pessoa a pessoa."
    ],
    "correctAnswer": 0,
    "explanation": "Na epidemia de fonte comum, muitas pessoas se expõem ao mesmo veículo contaminado (água, alimento) em um mesmo local e período. Por isso os casos surgem de uma vez, em pouco tempo, concentrados geograficamente: a curva epidêmica sobe e desce rapidamente, o que se chama explosividade.\n\nComo a doença não depende da passagem de uma pessoa para outra, não há cadeias de casos secundários. Quando a fonte é retirada (por exemplo, o alimento descartado ou a água tratada), o surto termina. Um exemplo clássico é a intoxicação alimentar depois de uma festa.",
    "commentary": "Casos dispersos em diferentes áreas (B): a fonte comum costuma concentrar os casos em torno do local de exposição; dispersão ampla é mais característica das epidemias propagadas.\n\nCasos secundários (C): surgem quando há transmissão entre pessoas, o que define a epidemia progressiva ou propagada, não a de fonte comum.\n\nPropagação pessoa a pessoa (D): é justamente o mecanismo que falta na epidemia de fonte comum; a transmissão vem do veículo compartilhado.",
    "tip": "Fonte comum (água, alimento): surto explosivo e localizado, sem casos secundários. Pessoa a pessoa: epidemia propagada, curva lenta.",
    "reference": "Rouquayrol, M. Z. Epidemiologia & Saúde. 7. ed. 2013.",
    "tags": [
      "epidemiologia"
    ]
  },
  {
    "id": "tp2025-5",
    "topography": "9",
    "topic": "Coagulopatias",
    "module": "Ciências Básicas",
    "text": "Um paciente é encaminhado ao ambulatório secundário para investigação de tendência a sangramentos após pequenos traumas. Os exames laboratoriais revelam um aumento no Tempo de Protrombina (TP) e no Tempo de Tromboplastina Parcial Ativada (TTPa). Com base nesses achados, qual das condições abaixo pode justificar essa alteração na cascata da coagulação?",
    "options": [
      "(A) Deficiência do Fator VIII, levando à hemofilia A.",
      "(B) Deficiência do Fator XIII, impedindo a estabilização da fibrina.",
      "(C) Deficiência do Fator VII, comprometendo exclusivamente a via extrínseca.",
      "(D) Deficiência do Fator X, afetando tanto a via intrínseca quanto a extrínseca."
    ],
    "correctAnswer": 3,
    "explanation": "O Fator X é o ponto de convergência de ambas as vias (intrínseca e extrínseca) na via comum. Sua deficiência prolonga simultaneamente o TP e o TTPa.",
    "commentary": "O TP avalia a via extrínseca e comum (fatores VII, X, V, II, I); o TTPa avalia a via intrínseca e comum (XII, XI, IX, VIII, X, V, II, I). Como o Fator X faz parte da via comum, sua deficiência altera ambos os testes.",
    "reference": "Guyton, A. C., & Hall, J. E. (2021). Tratado de Fisiologia Médica. 14ª edição. Elsevier.",
    "tags": [
      "fisiologia",
      "hematologia",
      "patologia"
    ]
  },
  {
    "id": "enamed-2025-75",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 29 anos, nuligesta, ciclos menstruais com intervalos de 20 a 65 dias, duração de 4 a 10 dias e intensidade moderada. Apresenta índice de massa corporal de 41,5 kg/m² e será submetida à cirurgia bariátrica em alguns meses. Necessita de orientação para contracepção.\n\nCom base nessas informações, assinale a alternativa correta.",
    "options": [
      "(A) Para contracepção efetiva e proteção endometrial, está indicado o endoceptivo antes da operação.",
      "(B) Devido ao risco de apresentar tromboembolismo, está contraindicado o uso de métodos hormonais.",
      "(C) Apresenta quadro de anovulação crônica, portanto deve ser orientada a usar preservativo masculino.",
      "(D) Está contraindicada gravidez na fase de perda de peso, logo ela pode usar o adesivo anticoncepcional."
    ],
    "correctAnswer": 0,
    "explanation": "A paciente apresenta obesidade de terceiro grau (grau III) e ciclos menstruais irregulares sugestivos de anovulação crônica (provável Síndrome dos Ovários Policísticos). Ela será submetida a cirurgia bariátrica, situação na qual a gestação é formalmente contraindicada na fase de rápida perda ponderal (primeiros 12 a 18 meses) devido aos elevados riscos de restrição de crescimento fetal e carências nutricionais. O DIU liberador de levonorgestrel (SIRE ou endoceptivo) é a escolha ideal: oferece altíssima eficácia contraceptiva sem depender da absorção gastrointestinal (que fica prejudicada após a cirurgia de bypass gástrico/disabsortiva) e atua na proteção endometrial contra a hiperplasia decorrente da anovulação crônica.",
    "commentary": "Os métodos hormonais combinados que contêm estrogênio, como o adesivo (D), são contraindicados (OMS Categoria 3/4) em mulheres com IMC > 35 kg/m² pelo elevado risco de tromboembolismo (B não proíbe métodos de progesterona isolada ou DIU de cobre, apenas estrogênios). O preservativo (C) apresenta taxas de falha típicas muito altas para uma fase de contraindicação formal e crítica de gravidez.",
    "reference": "Critérios Médicos de Elegibilidade para Uso de Contraceptivos da OMS / FEBRASGO",
    "tags": [
      "ginecologia",
      "obstetrícia",
      "contracepção",
      "cirurgia bariátrica",
      "obesidade",
      "DIU"
    ]
  },
  {
    "id": "unifesp2025-59",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Considerando adultos acima de 40 anos de idade, não gestantes, assintomáticos, independentemente da presença de outros fatores de risco, para quais condições é recomendado o rastreamento populacional?",
    "options": [
      "(A) Diabetes tipo 2 e hipertensão arterial.",
      "(B) Câncer de mama e câncer de próstata.",
      "(C) Câncer colorretal e diabetes tipo 2.",
      "(D) Câncer de mama e hipertensão arterial."
    ],
    "correctAnswer": 0,
    "explanation": "A hipertensão arterial deve ser rastreada em todos os adultos a partir dos 18 anos, em toda consulta. O diabetes tipo 2 tem rastreamento populacional recomendado a partir de determinada idade mesmo sem outros fatores de risco: a SBD recomenda a partir dos 35 anos (ou antes, se houver fatores de risco).\n\nAs duas doenças são prevalentes, têm fase assintomática detectável e tratamento precoce que muda o prognóstico.",
    "commentary": "Mama e próstata (B): o rastreio de mama é só para mulheres (o enunciado inclui homens), e o de próstata não é recomendado como rastreamento populacional (decisão compartilhada).\n\nColorretal e diabetes (C): o rastreamento colorretal começa aos 45–50 anos, não aos 40.\n\nMama e hipertensão (D): o rastreio de mama não se aplica a 'adultos' em geral e, pelo Ministério da Saúde, é bienal dos 50 aos 69 anos.",
    "reference": "Caderno de Atenção Primária nº 29 — Rastreamento (MS) / Diretrizes da SBD 2024 / USPSTF",
    "tags": [
      "saúde coletiva",
      "rastreamento",
      "hipertensão arterial",
      "diabetes mellitus tipo 2",
      "medicina preventiva"
    ],
    "alert": "Gabarito discutível: hipertensão é rastreada em todos os adultos, mas o rastreamento de diabetes 'independentemente de fatores de risco' varia entre diretrizes (SBD: a partir dos 35 anos; USPSTF: 35–70 anos com sobrepeso/obesidade; Ministério da Saúde: rastreio orientado por fatores de risco)."
  },
  {
    "id": "hosbos2025-32",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Atualmente é recomendado utilizar como um dos critérios de diagnóstico do diabetes melito a presença de",
    "options": [
      "(A) glicemia de jejum maior que 125 mg/dL.",
      "(B) HbA1c maior ou igual a 6,5%.",
      "(C) glicemia no teste de tolerância à glicose por via oral (TTGO), com 1 hora maior que 200 mg/dL.",
      "(D) glicemia no teste de tolerância à glicose por via oral (TTGO), com 2 horas maior ou igual a 190 mg/dL.",
      "(E) cetonemia em jejum."
    ],
    "correctAnswer": 1,
    "explanation": "Critérios diagnósticos de diabetes (SBD/ADA): glicemia de jejum ≥ 126 mg/dL, glicemia 2 h após 75 g de glicose (TTGO) ≥ 200 mg/dL, HbA1c ≥ 6,5% ou glicemia ao acaso ≥ 200 mg/dL com sintomas. A SBD também aceita glicemia de 1 hora no TTGO ≥ 209 mg/dL.\n\nA HbA1c ≥ 6,5% é critério.",
    "commentary": "Jejum > 125 mg/dL (A): na prática equivale a ≥ 126, mas o critério é escrito como ≥ 126 mg/dL; a banca considerou incorreta a formulação.\n\nTTGO 1 h > 200 mg/dL (C): o critério de 1 hora da SBD é ≥ 209 mg/dL.\n\nTTGO 2 h ≥ 190 mg/dL (D): o corte é ≥ 200 mg/dL.\n\nCetonemia de jejum (E): não é critério diagnóstico.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes (2024) — Diagnóstico do diabetes",
    "tags": [
      "diabetes mellitus",
      "diagnóstico",
      "hemoglobina glicada"
    ]
  },
  {
    "id": "scmbh2026-69",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Em consulta de puericultura de seu bebê de 3 meses de idade cronológica e 45 dias de idade corrigida, baixo ganho ponderal, portadora de comunicação interatrial e persistência do canal arterial e displasia broncopulmonar, mãe relata preocupação sobre bronquiolite viral aguda.\n\nAssinale a orientação MAIS adequada:",
    "options": [
      "(A) Manter a bebê em isolamento por até 6 meses de idade corrigida.",
      "(B) Indicar palivizumabe durante o período de sazonalidade do vírus.",
      "(C) Indicar corticoide inalatório até maturação pulmonar completa.",
      "(D) Suspender aleitamento materno e iniciar fórmula hipercalórica."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente prematura com displasia broncopulmonar e cardiopatia congênita com repercussão hemodinâmica (CIA e PCA): grupo de alto risco para bronquiolite grave por vírus sincicial respiratório.\n\nO palivizumabe (anticorpo monoclonal anti-VSR) é indicado pelo Ministério da Saúde e pela SBP para crianças menores de 2 anos com displasia broncopulmonar ou cardiopatia congênita com repercussão, durante a sazonalidade do VSR, em doses mensais. Em várias regiões o nirsevimabe passou a ser alternativa.",
    "commentary": "Isolamento até 6 meses (A): medida desproporcional e insuficiente; higiene das mãos e evitar aglomerações são recomendados, mas não substituem a profilaxia.\n\nCorticoide inalatório (C): não previne bronquiolite nem é tratamento da displasia nesse contexto.\n\nSuspender aleitamento (D): o leite materno é protetor; pode-se suplementar ou fortificar, sem suspender.",
    "reference": "Ministério da Saúde — Protocolo de uso do palivizumabe / SBP — Diretrizes para o manejo da infecção por VSR (2017)",
    "tags": [
      "pediatria",
      "bronquiolite",
      "palivizumabe",
      "displasia broncopulmonar",
      "prematuridade"
    ]
  },
  {
    "id": "iog2026-36",
    "topography": "11",
    "module": "Pediatria",
    "text": "Menina, 9 anos de idade, vem à consulta de rotina. O pai está preocupado porque recentemente notou uma nodulação na mama direita da filha. Relata que a avó paterna faleceu de câncer de mama aos 49 anos. Ao exame clínico, nota-se uma elevação da aréola e papila à direita, formando uma pequena saliência, com palpação fibroelástica. Sem alterações do lado esquerdo. Sem outras alterações ao exame clínico.\n\nA conduta é:",
    "options": [
      "Solicitar ultrassonografia de mama.",
      "Solicitar prolactina, TSH e cortisol.",
      "Manter conduta expectante.",
      "Realizar punção aspirativa por agulha fina."
    ],
    "correctAnswer": 2,
    "explanation": "Menina de 9 anos com elevação da aréola e papila em uma mama, com tecido fibroelástico sob a aréola: é o broto mamário (telarca, estágio M2 de Tanner), início normal da puberdade, que costuma ser unilateral ou assimétrico por alguns meses. A idade é normal para a telarca (8 a 13 anos), e a história familiar de câncer não muda a interpretação.\n\nConduta: tranquilizar a família e acompanhar; não se faz exame nem biópsia.",
    "commentary": "Ultrassonografia (A): desnecessária para broto mamário típico.\n\nProlactina, TSH e cortisol (B): não há sinal de doença endócrina; a puberdade está na idade normal.\n\nPunção aspirativa (D): contraindicada, pode lesar o broto e comprometer o desenvolvimento da mama.",
    "reference": "SBP — Puberdade normal e alterações / Tanner — Estadiamento puberal",
    "tags": [
      "pediatria",
      "telarca",
      "puberdade",
      "broto mamário"
    ],
    "tip": "Nódulo subareolar unilateral aos 8–13 anos: broto mamário. Não puncione."
  },
  {
    "id": "hpp2026-45",
    "topography": "1.4",
    "topic": "Herpes simples",
    "module": "Pediatria",
    "text": "Menina de 4 anos, previamente hígida, apresenta febre alta há 3 dias, dor intensa para se alimentar e hipersalivação. Ao exame, nota-se gengiva hiperemiada e edemaciada, múltiplas vesículas e úlceras dolorosas disseminadas pela mucosa oral, língua e palato. Há halitose e linfadenopatia cervical dolorosa. Qual o diagnóstico mais provável?",
    "options": [
      "Herpangina (enterovírus) – conduta de suporte apenas.",
      "Candidíase oral – tratamento com antifúngico nistatina.",
      "Estomatite aftosa recorrente – corticoide tópico oral.",
      "Gengivoestomatite herpética primária – analgesia, hidratação, e considerar uso de Aciclovir."
    ],
    "correctAnswer": 3,
    "explanation": "Criança pequena com febre alta, gengiva hiperemiada, edemaciada e sangrante, vesículas e úlceras disseminadas por toda a mucosa oral (incluindo gengiva, língua e palato anterior), halitose, sialorreia e linfadenopatia cervical dolorosa: gengivoestomatite herpética primária (HSV-1).\n\nO tratamento é analgesia e hidratação (risco de desidratação pela dor ao comer); aciclovir oral, se iniciado nas primeiras 72–96 horas, reduz a duração dos sintomas.",
    "commentary": "Herpangina (A): vesículas e úlceras na parte posterior da boca (pilares, palato mole, úvula), sem gengivite.\n\nCandidíase oral (B): placas esbranquiçadas removíveis, sem vesículas nem febre alta.\n\nEstomatite aftosa recorrente (C): poucas úlceras recorrentes, sem febre alta, gengivite ou vesículas.",
    "reference": "SBP — Doenças infecciosas na infância / Nelson Textbook of Pediatrics",
    "tags": [
      "gengivoestomatite herpética",
      "herpes simples",
      "aciclovir",
      "lesões orais"
    ],
    "tip": "Gengivite + úlceras em toda a boca + febre = herpes primário. Úlceras só no fundo da boca = herpangina."
  },
  {
    "id": "famema2025-31",
    "topography": "12",
    "topic": "Delirium",
    "module": "Clínica Médica",
    "text": "Uma idosa de 80 anos sofre queda da própria altura em casa e dá entrada na emergência com fratura de Colles à direita. Durante a avaliação, nota-se também confusão mental e taquicardia. Está estável hemodinamicamente, sem outras queixas e sem outras lesões diagnosticadas no exame físico realizado no atendimento inicial.\n\nQual a principal preocupação a ser considerada nesta situação?",
    "options": [
      "Possibilidade de fratura vertebral.",
      "Controle da dor.",
      "Necessidade de cirurgia ortopédica.",
      "Desidratação e alteração do estado mental."
    ],
    "correctAnswer": 3,
    "explanation": "Idosa com fratura de Colles após queda da própria altura, com confusão mental e taquicardia: o mais importante é reconhecer que a queda pode ser consequência de um problema clínico, e não o contrário. Confusão aguda em idosa é delirium até prova em contrário, e taquicardia sugere desidratação, infecção, dor ou outra causa sistêmica.\n\nAntes de pensar na fratura, a prioridade é investigar e corrigir a desidratação e a causa da alteração do estado mental (infecção, distúrbio hidroeletrolítico, hipoglicemia, medicamentos, arritmia).",
    "commentary": "Fratura vertebral (A): deve ser considerada em idosa com osteoporose, mas a paciente não tem dor ou outros achados que a sugiram; o dado de alarme é a confusão.\n\nControle da dor (B): é importante, mas não é a principal preocupação diante de confusão e taquicardia.\n\nCirurgia ortopédica (C): fratura de Colles costuma ser tratada com redução e imobilização; a decisão cirúrgica não é prioritária.",
    "tip": "Idoso que cai com confusão mental: investigue a causa da queda (delirium, desidratação, infecção, arritmia, medicamentos), não só a fratura.",
    "reference": "Ministério da Saúde. Caderno de Atenção Básica nº 19 – Envelhecimento e Saúde da Pessoa Idosa. American Geriatrics Society. Clinical Practice Guideline for Postoperative Delirium in Older Adults, 2015.",
    "tags": [
      "delirium",
      "queda em idoso",
      "fratura de Colles"
    ]
  },
  {
    "id": "famerp2025-16",
    "topography": "1.3",
    "topic": "Vertigem",
    "module": "Clínica Médica",
    "text": "Uma paciente de 73 anos, hipertensa e diabética, queixa-se de tontura e vertigem. Os sintomas são flutuantes, com vertigem rotacional, durando de alguns minutos até uma hora ou mais, às vezes acompanhados de náuseas ou vômitos. A paciente também refere zumbido, sensação de plenitude auricular e diminuição da audição.\n\nSobre a condição clínica da paciente, assinale a alternativa correta:",
    "options": [
      "Há diminuição da produção da endolinfa no sistema vestibular, com hidropsia endolinfática associada.",
      "Acomete igualmente ambos os sexos e frequentemente inicia após a quinta década de vida.",
      "Geralmente é esporádica, mas formas genéticas incomuns já foram descritas, sendo autossômicas dominantes.",
      "Quando a perda auditiva está completa, os ataques de vertigem podem continuar e, às vezes, tornam-se ainda mais graves."
    ],
    "correctAnswer": 1,
    "explanation": "Vertigem rotatória em crises de minutos a horas, com zumbido, plenitude auricular e perda auditiva flutuante: doença de Ménière (hidropsia endolinfática). O gabarito considera correta a afirmação epidemiológica: a doença não tem predileção clara por sexo e o início costuma ser na meia-idade, com pico entre a 4ª e a 6ª década.",
    "commentary": "Diminuição da produção de endolinfa (A): ao contrário, há EXCESSO de endolinfa, em geral por falha de reabsorção no saco endolinfático (hidropsia).\n\nEsporádica com formas autossômicas dominantes (C): a maioria dos casos é esporádica, e as formas familiares (5–15%) costumam seguir herança autossômica dominante com penetrância incompleta. Para o gabarito, a afirmação é incorreta, mas ela tem respaldo na literatura.\n\nCrises continuam após perda auditiva completa (D): com a perda auditiva avançada o labirinto entra na fase de esgotamento (burnout) e as crises de vertigem tendem a diminuir ou cessar.",
    "alert": "Gabarito discutível: a alternativa C (casos geralmente esporádicos, com formas familiares raras de herança autossômica dominante) também encontra apoio na literatura. A alternativa B é imprecisa: o início é mais comum entre 40 e 60 anos e alguns estudos mostram leve predomínio feminino. Gabarito oficial: B.",
    "disputed": [
      2
    ],
    "tip": "Ménière: vertigem de minutos a horas + zumbido + plenitude + hipoacusia flutuante. Hidropsia = endolinfa em excesso.",
    "reference": "Lopez-Escamez JA et al. Diagnostic criteria for Menière's disease (Bárány Society). J Vestib Res, 2015. Tratado de Otorrinolaringologia da ABORL-CCF, 3ª ed.",
    "tags": [
      "doença de Ménière",
      "vertigem",
      "hidropsia endolinfática",
      "zumbido"
    ]
  },
  {
    "id": "hsrc2026-27",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente trazido por policiais, vítima de ferimento por arma de fogo no quarto espaço intercostal, linha axilar anterior direita, chegou ao PS dispneico, com saturação de 88%. murmúrio vesicular reduzido à direita, pulso de 123 bpm e PA: 80/50 mmHg. Realizada drenagem de tórax com saída de 1.600 ml de sangue. Nesse caso, a conduta a ser tomada é",
    "options": [
      "Monitorização em UTI e quantificação do débito do dreno.",
      "Videotoracoscopia.",
      "Toracotomia anterolateral direita.",
      "Laparotomia exploradora.",
      "Tomografia computadorizada."
    ],
    "correctAnswer": 2,
    "explanation": "Ferimento por arma de fogo no hemitórax direito com choque e hemotórax: a drenagem saiu com 1.600 mL de sangue. Pelo ATLS, drenagem inicial > 1.500 mL (ou > 200 mL/h por 2–4 horas, ou necessidade persistente de transfusão) define hemotórax maciço com indicação de toracotomia de urgência.\n\nNo paciente instável com lesão de hemitórax direito, a via é a toracotomia anterolateral direita.",
    "commentary": "UTI e quantificar o dreno (A): o débito inicial já indica cirurgia; observar atrasaria o controle do sangramento.\n\nVideotoracoscopia (B): reservada a pacientes estáveis (hemotórax retido, por exemplo).\n\nLaparotomia (D): o ferimento é torácico (4º espaço intercostal), acima do rebordo, e a fonte do sangramento é intratorácica.\n\nTomografia (E): paciente instável não vai para a tomografia.",
    "reference": "ATLS — 11ª edição: Trauma torácico",
    "tags": [
      "hemotórax maciço",
      "toracotomia",
      "trauma torácico penetrante"
    ],
    "tip": "Dreno com > 1.500 mL na hora ou > 200 mL/h = toracotomia."
  },
  {
    "id": "amrigs2025-50",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante de 10 semanas e 6 dias vem à consulta de pré-natal. Ela não apresenta fatores de risco ou queixas. Após a consulta, o médico agenda uma ultrassonografia para ser realizada em 1 semana. O tipo de ultrassonografia que ela deverá realizar é:",
    "options": [
      "Obstétrica transvaginal com doppler das artérias ovarianas para ver a função do corpo lúteo.",
      "Morfológica de primeiro trimestre (medir a translucência nucal).",
      "Morfológica do segundo trimestre.",
      "Obstétrica para ver o fenômeno de centralização."
    ],
    "correctAnswer": 1,
    "explanation": "Com 10 semanas e 6 dias, a ultrassonografia agendada para daqui a uma semana cairá em 11 semanas e 6 dias — dentro da janela do ultrassom morfológico de primeiro trimestre (11 a 13 semanas e 6 dias, CCN 45–84 mm), que mede a translucência nucal e rastreia aneuploidias.",
    "commentary": "Doppler das artérias ovarianas para corpo lúteo (A): não é exame de rotina do pré-natal.\n\nMorfológico de segundo trimestre (C): é feito entre 20 e 24 semanas.\n\nAvaliação de centralização (D): o Doppler fetal para centralização é usado no terceiro trimestre, em suspeita de restrição de crescimento.",
    "reference": "FEBRASGO — Ultrassonografia no primeiro trimestre / Fetal Medicine Foundation",
    "tags": [
      "translucência nucal",
      "ultrassonografia obstétrica",
      "pré-natal",
      "rastreamento de aneuploidias"
    ],
    "tip": "Translucência nucal: 11 a 13+6 semanas."
  },
  {
    "id": "cerman2025-47",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Nas gestações gemelares podemos afirmar que são dizigóticas se:",
    "options": [
      "(A) Houver a presença de duas placentas",
      "(B) Houver duas cavidades amnióticas",
      "(C) Houver duas vesículas vitelínicas",
      "(D) O sexo fetal for discordante"
    ],
    "correctAnswer": 3,
    "explanation": "Gêmeos monozigóticos têm o mesmo material genético e, portanto, o mesmo sexo. Sexos discordantes garantem dizigose.\n\nDuas placentas e duas bolsas amnióticas ocorrem em todos os dizigóticos, mas também em cerca de um terço dos monozigóticos (divisão até o 3º dia).",
    "commentary": "Duas placentas (A): monozigóticos divididos precocemente também são dicoriônicos.\n\nDuas cavidades amnióticas (B): monozigóticos diamnióticos são comuns.\n\nDuas vesículas vitelínicas (C): indicam diamnionicidade, não zigosidade.",
    "reference": "FEBRASGO — Gestação gemelar (Protocolo, 2021)",
    "tags": [
      "gestação gemelar",
      "zigosidade",
      "corionicidade"
    ]
  },
  {
    "id": "cerman2026-79",
    "topography": "11",
    "topic": "Desnutrição",
    "module": "Pediatria",
    "text": "Pré-escolar, desnutrido, indígena Ticuna, é levado a uma consulta ambulatorial devido ao surgimento de manchas escamosas, ressecadas e hiperceratóticas nos braços, pernas e nádegas. Ainda relata dificuldade de enxergar à noite ou em locais com pouca claridade. A hipótese diagnóstica mais provável é deficiência de:",
    "options": [
      "(A) Ácido fólico.",
      "(B) Vitamina A.",
      "(C) Tiamina.",
      "(D) Niacina."
    ],
    "correctAnswer": 1,
    "explanation": "Pele seca, descamativa e com hiperceratose folicular (frinodermia) em braços, pernas e nádegas, com cegueira noturna (nictalopia), em criança desnutrida: hipovitaminose A. A deficiência de vitamina A também causa xeroftalmia, manchas de Bitot e maior gravidade de infecções (sarampo, diarreia). O Brasil suplementa vitamina A em áreas de risco, como populações indígenas e a Região Norte.",
    "commentary": "Ácido fólico (A): causa anemia megaloblástica e glossite.\n\nTiamina (C): causa beribéri (insuficiência cardíaca, neuropatia).\n\nNiacina (D): causa pelagra — dermatite em áreas expostas ao sol, diarreia e demência.",
    "reference": "Ministério da Saúde — Programa Nacional de Suplementação de Vitamina A (2013)",
    "tags": [
      "hipovitaminose A",
      "cegueira noturna",
      "desnutrição",
      "saúde indígena"
    ]
  },
  {
    "id": "fubog2025-14",
    "module": "Saúde Coletiva",
    "text": "A medicina preventiva é categorizada em quatro níveis principais: prevenção primária, secundária, terciária e quaternária, cada um abordando diferentes estágios do processo de doença e saúde. A respeito do assunto abordado, é CORRETO afirmar:",
    "options": [
      "O foco do quarto nível é melhorar a qualidade de vida e aumentar a expectativa de vida",
      "As intervenções na prevenção secundária incluem o diagnóstico precoce e o tratamento inicial",
      "O terceiro nível visa reduzir o impacto de uma doença sendo estabelecida",
      "Saneamento básico faz parte da prevenção primária"
    ],
    "correctAnswer": 3,
    "explanation": "Prevenção primária atua antes da doença, sobre fatores de risco e promoção da saúde: saneamento básico, vacinação e educação em saúde são exemplos clássicos. A secundária faz diagnóstico precoce e tratamento oportuno; a terciária reduz incapacidades e complicações da doença estabelecida (reabilitação); a quaternária evita a iatrogenia e o excesso de intervenções.",
    "commentary": "Quarto nível voltado a qualidade e expectativa de vida (A): a prevenção quaternária visa evitar danos de intervenções desnecessárias.\n\nSecundária com diagnóstico precoce e tratamento inicial (B): a afirmação também está correta, por isso é aceita aqui.\n\nTerciária para doença “sendo estabelecida” (C): a terciária atua na doença já estabelecida, reduzindo sequelas.",
    "reference": "Leavell & Clark – Medicina Preventiva; Jamoulle M. Prevenção quaternária",
    "tags": [
      "níveis de prevenção",
      "prevenção primária",
      "promoção da saúde",
      "medicina preventiva"
    ],
    "alert": "Questão discutível: a alternativa B (prevenção secundária inclui diagnóstico precoce e tratamento inicial) também está correta. O gabarito é D; a B também é aceita aqui.",
    "alsoAccepted": [
      1
    ],
    "tip": "Primária: antes da doença; secundária: diagnóstico precoce; terciária: reabilitação; quaternária: evitar iatrogenia."
  },
  {
    "id": "viv2026-1",
    "module": "Clínica Médica",
    "text": "Paciente, 75 anos, tabagista, apresenta dispneia, tosse produtiva e febre. Ao exame: confuso, FR 32 irpm, PA 85/55 mmHg e ureia 65 mg/dL. A conduta mais adequada baseada no escore CURB-65 é:",
    "options": [
      "Tratamento ambulatorial com amoxicilina e macrolídeo",
      "Observação em pronto-socorro por 24 horas e reavaliação",
      "Internação em enfermaria com antibioticoterapia venosa",
      "Internação em Unidade de Terapia Intensiva"
    ],
    "correctAnswer": 3,
    "explanation": "CURB-65 soma 1 ponto para cada: Confusão mental, Ureia > 50 mg/dL (≥ 7 mmol/L), frequência Respiratória ≥ 30 irpm, pressão arterial Baixa (PAS < 90 ou PAD ≤ 60 mmHg) e idade ≥ 65 anos. O paciente pontua 5 (confuso, ureia 65, FR 32, PA 85/55, 75 anos). Escores de 3 ou mais indicam pneumonia grave, e 4–5 com hipotensão apontam para internação em UTI (o paciente também preenche critérios de gravidade da IDSA/ATS).",
    "commentary": "Ambulatorial (A): reservado ao CURB-65 de 0–1.\n\nObservação por 24 horas (B): é opção para escore 2 em casos selecionados.\n\nEnfermaria (C): indicada para escore 2–3 sem instabilidade; aqui há hipotensão e escore máximo.",
    "reference": "Sociedade Brasileira de Pneumologia e Tisiologia – Recomendações para pneumonia adquirida na comunidade (2018); ATS/IDSA (2019)",
    "tags": [
      "pneumonia adquirida na comunidade",
      "CURB-65",
      "pneumologia"
    ],
    "tip": "CURB-65: 0–1 casa; 2 enfermaria; ≥ 3 grave (4–5: considerar UTI)."
  },
  {
    "id": "viv2026-78",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 45 anos, com sangramento uterino anormal e útero aumentado de volume, com contornos irregulares à palpação. O ultrassom mostra múltiplos nódulos hipoecoicos intramurais e subserosos. O diagnóstico CORRETO é:",
    "options": [
      "Adenomiose",
      "Leiomiomatose uterina",
      "Pólipos endometriais",
      "Sarcoma uterino"
    ],
    "correctAnswer": 1,
    "explanation": "Mulher de 45 anos com sangramento uterino anormal e útero aumentado de contornos irregulares, com múltiplos nódulos hipoecoicos intramurais e subserosos ao ultrassom: leiomiomatose uterina (miomas), os tumores pélvicos mais comuns da mulher.",
    "commentary": "Adenomiose (A): útero aumentado de forma globosa e difusa, com dismenorreia e miométrio heterogêneo, sem nódulos bem delimitados.\n\nPólipos endometriais (C): lesões intracavitárias, sem aumento irregular do útero.\n\nSarcoma uterino (D): raro, suspeito em massa de crescimento rápido, sobretudo na pós-menopausa.",
    "reference": "Febrasgo – Miomatose uterina; FIGO PALM-COEIN",
    "tags": [
      "mioma uterino",
      "leiomiomatose",
      "sangramento uterino anormal",
      "ginecologia"
    ],
    "tip": "Útero aumentado e irregular com nódulos hipoecoicos = miomas."
  },
  {
    "id": "hcpa2025-72",
    "module": "Clínica Médica",
    "text": "Paciente masculino, de 25 anos, previamente hígido, veio à Emergência por mal-estar, mialgias, febre de 39°C e tosse, quadro progressivo iniciado há 5 dias. Ao exame físico, apresentava-se ictérico e com sufusão conjuntival. Referiu que seu bairro e sua casa em Porto Alegre foram inundados há cerca de 14 dias devido às chuvas e que teve contato com água e lama. Considerando o caso e a principal hipótese diagnóstica, assinale a assertiva correta.",
    "options": [
      "Transaminases > 1.000 U/l indicariam provável diagnóstico de leptospirose",
      "Insuficiência renal oligúrica é típica da doença",
      "Hepatite A faz parte das hipóteses diagnósticas",
      "Presença de tosse afasta a possibilidade de leptospirose"
    ],
    "correctAnswer": 2,
    "explanation": "Febre, mialgia, icterícia e sufusão conjuntival após exposição a água de enchente: leptospirose ictero-hemorrágica é a principal hipótese. Hepatite A também entra no diagnóstico diferencial, pois é transmitida por água contaminada e causa icterícia — especialmente relevante no contexto das enchentes.",
    "commentary": "Transaminases > 1.000 indicando leptospirose (A): na leptospirose as transaminases sobem pouco (em geral < 200–500), com icterícia desproporcional; valores > 1.000 sugerem hepatite viral.\n\nInsuficiência renal oligúrica típica (B): a lesão renal da leptospirose é classicamente não oligúrica, com hipocalemia.\n\nTosse afasta leptospirose (D): tosse é comum, e a hemorragia pulmonar é forma grave da doença.",
    "reference": "Ministério da Saúde – Leptospirose: diagnóstico e manejo clínico; Guia de Vigilância em Saúde",
    "tags": [
      "leptospirose",
      "hepatite A",
      "enchentes",
      "infectologia"
    ],
    "tip": "Leptospirose: icterícia rubínica com transaminases pouco elevadas e IRA não oligúrica."
  },
  {
    "id": "hevv2026-23",
    "module": "Pediatria",
    "text": "É CORRETO afirmar que o uso da substância abaixo determinará a suspensão da amamentação:",
    "options": [
      "(A) Propiltiouracil, utilizado 12 horas atrás.",
      "(B) Maconha, utilizada 6 horas atrás.",
      "(C) Risperidona, utilizada 24 horas atrás.",
      "(D) Cocaína, utilizada 36 horas atrás."
    ],
    "correctAnswer": 1,
    "explanation": "O THC da maconha é lipossolúvel, concentra-se no leite e tem eliminação prolongada; associa-se a sedação, pior sucção e possível prejuízo do desenvolvimento do lactente. O Ministério da Saúde orienta interromper a amamentação por, no mínimo, 24 horas após o uso ocasional — e o uso foi há 6 horas, ainda dentro dessa janela. O uso regular contraindica a amamentação, e a mãe deve ser apoiada para cessar o consumo.",
    "commentary": "Propiltiouracil (A): é compatível com a amamentação (passa pouco para o leite); é o antitireoidiano preferido no primeiro trimestre e seguro no aleitamento.\n\nRisperidona (C): antipsicótico considerado compatível, com monitoramento do lactente para sonolência e ganho de peso; não exige suspensão.\n\nCocaína 36 horas atrás (D): a recomendação de suspensão temporária após uso pontual é de cerca de 24 horas, já ultrapassada; o uso regular, porém, contraindica o aleitamento.",
    "reference": "Ministério da Saúde — Amamentação e uso de medicamentos e outras substâncias (2ª ed., 2014); SBP — Uso de medicamentos e outras substâncias pela mulher durante a amamentação (2017)",
    "tags": [
      "aleitamento materno",
      "drogas de abuso",
      "medicamentos na amamentação",
      "maconha"
    ]
  },
  {
    "id": "hnmd2026-10",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante G2P1A0, com 28 semanas de gestação, comparece ao pré-natal com histórico de parto anterior com recém-nascido ictérico que necessitou de exanguinotranfusão. Na gestação atual, é Rh negativa, Coombs indireto positivo (título 1:64) e o parceiro é Rh positivo. A ultrassonografia obstétrica com Doppler mostra velocidade da artéria cerebral média (ACM) com pico sistólico de 1,65 MoM. Qual a conduta mais adequada neste momento?",
    "options": [
      "(A) Administrar imunoglobulina anti-D (Rhogan) e repetir o Doppler da ACM em 2 semanas.",
      "(B) Realizar cordocentese para avaliação do hematócrito fetal e, se necessário, transfusão intrauterina.",
      "(C) Antecipar o parto imediatamente, pois há risco iminente de óbito fetal.",
      "(D) Iniciar corticoide antenatal e planejar parto com 32 semanas.",
      "(E) Aguardar evolução espontânea, pois o valor de 1,65 MoM está dentro da normalidade para idade gestacional."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante Rh negativo sensibilizada (Coombs indireto 1:64), com feto anterior grave e pico sistólico da artéria cerebral média acima de 1,5 MoM, que indica anemia fetal moderada a grave. Com 28 semanas, a conduta é a cordocentese para medir o hematócrito fetal e, se confirmada a anemia, transfusão intrauterina no mesmo procedimento.",
    "commentary": "Imunoglobulina anti-D (A): só previne a sensibilização; não tem utilidade na gestante já sensibilizada.\n\nParto imediato (C): com 28 semanas, a prematuridade extrema traria risco maior que a transfusão intrauterina.\n\nCorticoide e parto com 32 semanas (D): adiar o tratamento da anemia fetal grave pode levar à hidropisia e ao óbito.\n\nAguardar (E): o ponto de corte de anemia é 1,5 MoM; 1,65 MoM está alterado.",
    "reference": "Febrasgo — Aloimunização Rh (Protocolos Febrasgo) / SMFM Clinical Guideline #8: The fetus at risk for anemia",
    "tags": [
      "obstetrícia",
      "aloimunização Rh",
      "anemia fetal",
      "doença hemolítica perinatal"
    ]
  },
  {
    "id": "hosbos2026-93",
    "module": "Saúde Coletiva",
    "text": "Liliane, 67 anos de idade, usuária de uma UBS, em avaliação da saúde de rotina, recebeu a categoria BI-RADS 2 como resultado de mamografia. A respeito do caso, assinale a alternativa correta.",
    "options": [
      "(A) A paciente deve ser encaminhada a um serviço de mastologia para ser acompanhada.",
      "(B) A paciente deve realizar outra mamografia em 6 meses.",
      "(C) A paciente deve seguir a rotina de rastreamento, com mamografia a cada 2 anos.",
      "(D) A paciente deve ser encaminhada para avaliação em um serviço de oncologia.",
      "(E) A paciente deve prosseguir a investigação para eventual biópsia."
    ],
    "correctAnswer": 2,
    "explanation": "BI-RADS 2 indica achado benigno, sem risco aumentado de câncer. A mulher deve manter a rotina de rastreamento, que pelo Ministério da Saúde é bienal entre 50 e 69 anos.",
    "commentary": "Encaminhar à mastologia (A): achado benigno não exige seguimento especializado.\n\nMamografia em 6 meses (B): é conduta do BI-RADS 3 (provavelmente benigno).\n\nEncaminhar à oncologia (D): não há suspeita de câncer.\n\nProsseguir para biópsia (E): indicada em BI-RADS 4 e 5.",
    "reference": "INCA — Diretrizes para a Detecção Precoce do Câncer de Mama no Brasil (2015) / ACR BI-RADS Atlas",
    "tags": [
      "rastreamento",
      "câncer de mama",
      "mamografia",
      "BI-RADS"
    ]
  },
  {
    "id": "silvestre2026-29",
    "module": "Cirurgia",
    "text": "Paciente idosa e hipertensa, em acompanhamento na clínica da família, é examinada pelo médico que encontra massa pulsátil em região periumbilical. Solicitada tomografia de abdome que confirma a presença de um aneurisma de aorta abdominal medindo 6 cm em seu maior diâmetro, sendo necessário realizar:",
    "options": [
      "(A) Acompanhamento semestral para verificar se há estabilidade da lesão",
      "(B) Controle isolado de duplo produto",
      "(C) Cirurgia eletiva",
      "(D) Arteriografia",
      "(E) Cineangiocoronariografia"
    ],
    "correctAnswer": 2,
    "explanation": "Aneurisma de aorta abdominal ≥ 5,5 cm (em mulheres, ≥ 5,0 cm) tem indicação de correção eletiva (aberta ou endovascular), pois o risco de ruptura supera o risco cirúrgico.",
    "commentary": "Acompanhamento semestral (A): indicado para aneurismas menores (4,0–5,4 cm).\n\nControle isolado do duplo produto (B): controle pressórico é adjuvante, não substitui a correção.\n\nArteriografia (D): não é necessária para a decisão; a angio-TC planeja a cirurgia.\n\nCineangiocoronariografia (E): só se houver indicação cardiológica própria.",
    "reference": "SVS — Practice Guidelines for Abdominal Aortic Aneurysm (2018) / ESVS (2024)",
    "tags": [
      "cirurgia vascular",
      "aneurisma de aorta abdominal"
    ]
  },
  {
    "id": "vida2026-10",
    "module": "Clínica Médica",
    "text": "A dor retroesternal típica do infarto agudo do miocárdio apresenta padrões característicos de irradiação relacionados à inervação autonômica cardíaca. A irradiação da dor para a mandíbula e face medial do braço esquerdo, associada ao acometimento da parede inferior do ventrículo esquerdo, ocorre predominantemente por comprometimento de fibras nervosas que acompanham a distribuição de raízes sensitivas de:",
    "options": [
      "(A) C7 a T4.",
      "(B) T1 a T5.",
      "(C) C5 a C7.",
      "(D) T5 a T8."
    ],
    "correctAnswer": 1,
    "explanation": "As fibras aferentes viscerais do coração acompanham os nervos simpáticos e entram na medula entre T1 e T4/T5. Pela convergência com fibras somáticas desses segmentos, a dor é referida no tórax e na face medial do braço (T1–T2). Assim, a banca escolheu T1 a T5.",
    "commentary": "C7 a T4 (A), C5 a C7 (C) e T5 a T8 (D): não correspondem à entrada medular das aferências cardíacas simpáticas.\n\nObservação: o enunciado mistura conceitos — a irradiação para a mandíbula envolve vias cervicais e a ligação com a parede inferior é mais associada ao vago (náuseas, bradicardia). A pergunta deve ser lida como \"segmentos medulares da dor cardíaca\".",
    "reference": "Guyton & Hall — Tratado de Fisiologia Médica / Braunwald",
    "tags": [
      "cardiologia",
      "infarto agudo do miocárdio",
      "dor referida",
      "neuroanatomia"
    ]
  },
  {
    "id": "habm2026-44",
    "module": "Pediatria",
    "text": "Adolescente de 13 anos, com diagnóstico de TDAH tipo predominantemente desatento, apresenta dificuldade de concentração, esquecimento frequente e baixo desempenho escolar, mas sem hiperatividade ou impulsividade. Está em acompanhamento regular. Qual é a abordagem terapêutica recomendada?",
    "options": [
      "(A) Apenas psicoterapia cognitivo-comportamental.",
      "(B) Suspender acompanhamento, pois o quadro é leve.",
      "(C) Abordagem multimodal, incluindo intervenções psicossociais, escolares e, se necessário, farmacológicas.",
      "(D) Uso exclusivo de medicação estimulante."
    ],
    "correctAnswer": 2,
    "explanation": "O tratamento do TDAH, em qualquer apresentação, é multimodal: psicoeducação, intervenções comportamentais e escolares e, quando há prejuízo importante, medicação (metilfenidato ou lisdexanfetamina são primeira linha a partir de 6 anos).",
    "commentary": "Apenas TCC (A): pode ser insuficiente se houver prejuízo escolar importante.\n\nSuspender o acompanhamento (B): há prejuízo escolar; o quadro não é leve.\n\nSó medicação (D): ignora as intervenções psicossociais e escolares.",
    "reference": "ABDA / AAP — Clinical Practice Guideline for ADHD (2019)",
    "tags": [
      "psiquiatria infantil",
      "TDAH",
      "tratamento multimodal"
    ]
  },
  {
    "id": "huse2026-90",
    "module": "Ginecologia e Obstetrícia",
    "text": "O trato urinário baixo feminino é inervado pelos três sistemas: o simpático, o parassimpático e o autônomo. Os nervos que representam cada um desses sistemas são, respectivamente:",
    "options": [
      "(A) Nervo hipogástrico; nervo pudendo; nervo pélvico.",
      "(B) Nervo pudendo; nervo hipogástrico; nervo pélvico.",
      "(C) Nervo pélvico; nervo pudendo; nervo hipogástrico.",
      "(D) Nervo hipogástrico; nervo pélvico; nervo pudendo.",
      "(E) Nervo pudendo; nervo pélvico; nervo hipogástrico."
    ],
    "correctAnswer": 3,
    "explanation": "Inervação do trato urinário inferior: simpático pelo nervo hipogástrico (T10–L2; relaxa o detrusor e contrai o colo vesical), parassimpático pelo nervo pélvico (S2–S4; contrai o detrusor) e somático pelo nervo pudendo (S2–S4; esfíncter uretral externo). O enunciado chama de \"autônomo\" o que é, na verdade, somático.",
    "commentary": "As alternativas A, B, C e E trocam os nervos: o hipogástrico é simpático, o pélvico é parassimpático e o pudendo é somático.",
    "reference": "Berek & Novak — Tratado de Ginecologia / FEBRASGO — Uroginecologia",
    "tags": [
      "uroginecologia",
      "fisiologia da micção",
      "inervação vesical"
    ]
  }
];
