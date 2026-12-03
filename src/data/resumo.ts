// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5394;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 1043,
  "Clínica Médica": 1138,
  "Cirurgia": 1011,
  "Ginecologia e Obstetrícia": 1053,
  "Saúde Coletiva": 981,
  "Ciências Básicas": 168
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
    "label": "IPSEMG 2025",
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
    "label": "IPSEMG 2026",
    "kind": "Residência",
    "year": 2026,
    "count": 100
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
    "key": "IPSEMG",
    "label": "IPSEMG",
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
  "Saúde Coletiva|INTO": 7,
  "Cirurgia|IPSEMG": 38,
  "Ciências Básicas|IPSEMG": 1,
  "Clínica Médica|IPSEMG": 41,
  "Ginecologia e Obstetrícia|IPSEMG": 40,
  "Saúde Coletiva|IPSEMG": 40,
  "Pediatria|IPSEMG": 40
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
    "id": "tp2024-28",
    "topography": "1.1",
    "topic": "Demências",
    "module": "Clínica Médica",
    "text": "Paciente evoluindo com perda de memória importante acompanhado de incontinência urinária e quedas frequentes concomitantes ao início do déficit cognitivo. Qual a causa mais provável destas alterações?",
    "options": [
      "(A) Demência frontotemporal",
      "(B) Doença de Alzheimer",
      "(C) Demência vascular",
      "(D) Hidrocefalia de pressão normal"
    ],
    "correctAnswer": 3,
    "explanation": "A tríade de Hakim (alteração da marcha com quedas, incontinência urinária e declínio cognitivo) é a apresentação da hidrocefalia de pressão normal. O que chama a atenção é a marcha e a incontinência surgirem logo no começo, junto com o déficit cognitivo, o que não acontece nas demências degenerativas comuns.\n\nA imagem mostra ventrículos dilatados sem atrofia proporcional dos sulcos, e a punção lombar tem pressão normal. A melhora da marcha depois da retirada de líquor (tap test) ajuda a selecionar quem se beneficia da derivação ventriculoperitoneal; por ser uma causa tratável de demência, não pode passar despercebida.",
    "commentary": "Demência frontotemporal (A): começa com alteração de comportamento ou de linguagem; distúrbio de marcha e incontinência precoces não são típicos.\n\nDoença de Alzheimer (B): a perda de memória domina por anos, e quedas e incontinência só aparecem em fases avançadas.\n\nDemência vascular (C): pode ter alteração de marcha e incontinência, mas em geral com história de AVC, fatores de risco e déficits focais; a tríade de instalação conjunta sugere mais hidrocefalia de pressão normal.",
    "tip": "Marcha alterada + incontinência + demência (\"wacky, wobbly, wet\") = hidrocefalia de pressão normal, causa tratável.",
    "reference": "Normal Pressure Hidrocephalis - uptodate.com. Acta Neurochir Suppl Acta Neurochir Suppl. 2002:81:93-7. Neurosurgery. 2005;57(Suppl 3):S2-1-S2-52.",
    "tags": [
      "neurologia",
      "geriatria"
    ]
  },
  {
    "id": "tp2024-78",
    "module": "Cirurgia",
    "text": "Disfagia progressiva (3 meses), perda ponderal > 20%, tabagista e etilista. Qual o principal diagnóstico?",
    "options": [
      "(A) Adenocarcinoma do esôfago",
      "(B) Carcinoma espinocelular do esôfago",
      "(C) Megaesôfago chagásico",
      "(D) Esôfago de Barrett"
    ],
    "correctAnswer": 1,
    "explanation": "Disfagia que progride rápido de sólidos para líquidos, emagrecimento acentuado (mais de 20% do peso) e história de tabagismo e etilismo apontam para câncer de esôfago, e o tipo histológico ligado a esses dois fatores é o carcinoma espinocelular (epidermoide), mais frequente no terço médio do esôfago.\n\nA investigação começa por endoscopia digestiva alta com biópsia, seguida de estadiamento (tomografia e, conforme o caso, ecoendoscopia e PET-CT). Como o esôfago não tem serosa e se distende muito, a disfagia costuma surgir só quando o tumor já ocupa boa parte da luz, por isso o diagnóstico é tardio na maioria dos casos.",
    "commentary": "Adenocarcinoma do esôfago (A): está associado a refluxo crônico, esôfago de Barrett e obesidade, e predomina no terço distal; tabaco e álcool pesam muito mais no carcinoma espinocelular.\n\nMegaesôfago chagásico (C): a disfagia é lenta e arrastada por anos, com regurgitação, e o emagrecimento é gradual; o paciente vem de área endêmica para Chagas.\n\nEsôfago de Barrett (D): é uma metaplasia sem sintomas próprios (as queixas são as do refluxo) e não causa disfagia progressiva com grande perda de peso, a não ser que já tenha evoluído para adenocarcinoma.",
    "tip": "Disfagia rápida de sólidos para líquidos + emagrecimento + tabaco e álcool = carcinoma espinocelular de esôfago.",
    "reference": "Engel LS, Chow WH, Vaughan TL, et al. Riscos atribuíveis à população de câncer de esôfago e gástrico. J Natl Cancer Inst. 2003;95(18):1404.",
    "tags": [
      "oncologia",
      "gastroenterologia"
    ]
  },
  {
    "id": "tp2024-85",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente, 17 anos, queixa-se de mamas pequenas. Exame: Tanner M5 e P5. Qual a orientação?",
    "options": [
      "(A) Iniciar estrogênios para acelerar crescimento.",
      "(B) Orientar que a telarca é o último evento puberal e aguardar.",
      "(C) A classificação de Tanner não é mais usada rotineiramente.",
      "(D) Desenvolvimento compatível com a idade; tamanho segue variantes físicas individuais."
    ],
    "correctAnswer": 3,
    "explanation": "Tanner M5 (mama adulta, com a aréola no mesmo contorno da mama) e P5 aos 17 anos indicam que a puberdade terminou e que o desenvolvimento está adequado para a idade. O estadiamento de Tanner avalia a maturação, não o volume: o tamanho final da mama varia muito entre mulheres e não indica doença.\n\nA conduta é tranquilizar a adolescente e explicar que a diferença em relação às irmãs é uma variação individual normal. Não há indicação de hormônio.",
    "commentary": "Estrogênio para acelerar o crescimento (A): a mama já está em estágio adulto; hormônio não muda o tamanho de uma mama normal e traria riscos sem benefício.\n\nTelarca como último evento (B): é o contrário; nas meninas, a telarca costuma ser o primeiro sinal da puberdade, e a menarca vem depois.\n\nTanner fora da rotina (C): o estadiamento de Tanner continua sendo parte do exame de rotina para acompanhar a maturação sexual de crianças e adolescentes.",
    "tip": "Telarca é o primeiro sinal da puberdade feminina. M5 aos 17 anos = mama adulta; tamanho é variação individual.",
    "reference": "Endocrinologia Feminina/ Fernandes CE, Pompei LM. Ed Manole 2016, pag. 173-82. Hormônios em Ginecologia/ Benetti-Pinto CL, Fernandes CE, Silva filhos AL. Ed Manole 2024, pag. 91-7.",
    "tags": [
      "ginecologia infanto-puberal",
      "puberdade"
    ]
  },
  {
    "id": "tp2026-98",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta de 32 anos, com 36 semanas de gestação, em acompanhamento por infecção pelo HIV, em uso regular de terapia antirretroviral (TARV) desde o primeiro trimestre, apresenta carga viral de 1.200 cópias/mL no último exame. Evolui sem intercorrências obstétricas. Diante desse cenário, qual a conduta para redução do risco de transmissão vertical?",
    "options": [
      "(A) Indicar cesariana eletiva a partir de 38 semanas e realizar zidovudina intravenosa intraparto.",
      "(B) Manter conduta expectante e indicar parto vaginal, pois está em uso regular de TARV.",
      "(C) Indicar parto vaginal com uso de fórceps para reduzir o tempo expulsivo.",
      "(D) Suspender TARV no intraparto e iniciar profilaxia apenas no recém-nascido."
    ],
    "correctAnswer": 0,
    "explanation": "Gestantes vivendo com HIV que apresentem Carga Viral indetectável ou desconhecida, ou ainda carga viral maior ou igual a 1.000 cópias/mL detectada próximo ao termo (após 34 semanas), têm indicação formal de parto por via cesariana eletiva (com membranas íntegras, a partir de 38 semanas de gestação) associada à infusão de Zidovudina (AZT) endovenosa intraparto.",
    "commentary": "O protocolo clínico brasileiro estabelece que a determinação da via de parto na gestante infectada pelo HIV baseia-se na aferição da Carga Viral (CV) colhida na idade gestacional de 34 semanas ou mais. Se a CV for maior ou igual a 1.000 cópias/mL (ou desconhecida), a via preferencial obrigatória de eleição é a cesariana eletiva (programada, realizada antes do início do trabalho de parto e de qualquer ruptura de membranas), devendo-se infundir o AZT venoso contínuo desde 3 horas antes da incisão cirúrgica até o clampeamento do cordão. Sobre os distratores: (B) O parto vaginal só é seguro e elegível quando a Carga Viral do terceiro trimestre encontra-se comprovadamente indetectável ou < 1.000 cópias/mL. (C) O fórceps de alívio e outros procedimentos invasivos (como amniotomia ou episiotomia) devem ser evitados devido ao risco de sangramento e infecção cruzada. (D) A TARV materna jamais deve ser suspensa, sendo somada à profilaxia infundida.",
    "reference": "BRASIL. Ministério da Saúde. Secretaria de Vigilância em Saúde. Protocolo clínico e diretrizes terapêuticas para prevenção da transmissão vertical de HIV, sífilis e hepatites virais. Brasília: Ministério da Saúde, 2022.",
    "tags": [
      "HIV e gestação",
      "transmissão vertical",
      "cesariana eletiva"
    ]
  },
  {
    "id": "tp2026-105",
    "topography": "13",
    "topic": "Transtorno bipolar",
    "module": "Saúde Coletiva",
    "text": "Homem de 28 anos é acompanhado na UBS com diagnóstico prévio de transtorno bipolar tipo I. Apresenta histórico recente de episódio maníaco com prejuízo funcional. Atualmente está eutímico. Qual estratégia terapêutica é mais adequada para prevenção de recaídas?",
    "options": [
      "(A) Prescrever antidepressivo isolado para estabilização do humor e reavaliar em consulta futura.",
      "(B) Iniciar estabilizador de humor, como lítio, e acompanhar na APS, em articulação com saúde mental.",
      "(C) Utilizar benzodiazepínico de uso prolongado como estratégia principal de manutenção clínica.",
      "(D) Suspender a farmacoterapia após estabilização e manter apenas acompanhamento psicossocial."
    ],
    "correctAnswer": 1,
    "explanation": "No transtorno bipolar tipo I, após um episódio maníaco, o objetivo é evitar novos episódios com tratamento de manutenção contínuo. O lítio é um estabilizador de humor de primeira linha para isso, reduz recaídas maníacas e depressivas e tem efeito comprovado na redução do risco de suicídio. Outras opções são valproato e alguns antipsicóticos atípicos, como a quetiapina.\n\nO lítio exige acompanhamento de nível sérico, função renal e tireoidiana. O seguimento pode ser feito na Atenção Primária em cuidado compartilhado com a equipe de saúde mental, associado a psicoeducação e atenção aos sinais precoces de recaída.",
    "commentary": "Antidepressivo isolado (A): sem estabilizador, pode precipitar virada maníaca e ciclagem rápida; não é tratamento de manutenção do bipolar.\n\nBenzodiazepínico prolongado (C): pode ajudar por pouco tempo na agitação ou insônia, mas não estabiliza o humor e traz risco de dependência.\n\nSuspender a medicação (D): o bipolar tipo I tem alto risco de recorrência, e parar o tratamento após a estabilização aumenta a chance de novo episódio.",
    "tip": "Bipolar I: manutenção com estabilizador (lítio é referência e reduz suicídio); nunca antidepressivo sozinho.",
    "reference": "Diretrizes da CANMAT; Ministério da Saúde. Caderno de Atenção Básica - Saúde Mental.",
    "tags": [
      "saúde mental",
      "transtorno bipolar",
      "farmacoterapia"
    ]
  },
  {
    "id": "enamed-2025-2",
    "topography": "4.1",
    "topic": "Distúrbios ácido-base",
    "module": "Pediatria",
    "text": "Lactente de 4 meses é levado ao serviço de emergência com história de vômitos, poliúria, episódios de fraqueza intensa e febre. Ao exame físico, apresenta-se com desidratação grave e déficit de crescimento significativo. Encontram-se, ainda, sinais radiológicos de osteopenia e raquitismo resistente à vitamina D.\n\nCom base na principal hipótese diagnóstica, o distúrbio ácido-básico relacionado ao caso é:",
    "options": [
      "(A) alcalose respiratória hipoclorêmica.",
      "(B) acidose metabólica hiperclorêmica.",
      "(C) alcalose respiratória hipocalêmica.",
      "(D) acidose metabólica hipercalêmica."
    ],
    "correctAnswer": 1,
    "explanation": "O quadro clínico é altamente sugestivo de acidose tubular renal (ATR), doença caracterizada por incapacidade dos túbulos renais em reabsorver bicarbonato ou secretar adequadamente íons hidrogênio. Como consequência, desenvolve-se uma acidose metabólica com ânion gap normal, também denominada acidose metabólica hiperclorêmica.\n\nEssa acidose crônica leva à mobilização de cálcio dos ossos, justificando a osteopenia, o raquitismo resistente à vitamina D e o importante déficit de crescimento. A poliúria, a desidratação recorrente e a fraqueza muscular também são manifestações frequentes dessa doença.",
    "commentary": "Observação: esta questão foi excluída do cálculo da nota pelo ENAMED devido a desajuste estatístico na prova oficial, mas seu conceito fisiopatológico e correlação clínica de ATR continuam extremamente educativos.",
    "reference": "Tratado de Pediatria da SBP / Manual de Nefrologia Pediátrica",
    "tags": [
      "pediatria",
      "nefrologia",
      "distúrbio ácido-básico"
    ]
  },
  {
    "id": "unifesp2025-26",
    "topography": "1.1",
    "topic": "Demências",
    "module": "Clínica Médica",
    "text": "Mulher, 87 anos de idade, viúva, mora com a filha. A paciente apresenta quadro de perambulação noturna, choro fácil, agressividade verbal. Há 4 anos, apresenta perda de memória recente gradual e lentamente e, há 1 ano, piora da funcionalidade, com necessidade de ajuda para banho, higiene pessoal, alimentação e uso de fraldas.\n\nDiante da principal hipótese diagnóstica, quais são as escalas mais indicadas para avaliação do estágio da doença?",
    "options": [
      "(A) Avaliação Geriátrica Ampla e velocidade de marcha",
      "(B) Timed Up and Go Test e Clinical Dementia Rating",
      "(C) Estágio de Avaliação Funcional e Clinical Dementia Rating",
      "(D) Estágio de Avaliação Funcional e Short Physical Performance Battery"
    ],
    "correctAnswer": 2,
    "explanation": "Idosa com declínio de memória recente lento e progressivo há 4 anos, perda de funcionalidade e sintomas comportamentais (perambulação, agressividade, labilidade): demência de Alzheimer em fase moderada a grave.\n\nPara estadiar a demência usam-se o Clinical Dementia Rating (CDR), que gradua a gravidade em domínios cognitivos e funcionais, e o FAST (Functional Assessment Staging), que descreve a progressão funcional do Alzheimer em 7 estágios.",
    "commentary": "AGA e velocidade de marcha (A): a avaliação geriátrica ampla é abrangente, mas não estadia demência; a velocidade de marcha avalia fragilidade e mobilidade.\n\nTUG e CDR (B): o Timed Up and Go avalia mobilidade e risco de quedas, não o estágio da demência.\n\nFAST e SPPB (D): o SPPB avalia desempenho físico, não a gravidade da demência.",
    "reference": "Recomendações da Academia Brasileira de Neurologia para diagnóstico e tratamento da doença de Alzheimer (2022) / Tratado de Geriatria e Gerontologia",
    "tags": [
      "geriatria",
      "demência",
      "doença de Alzheimer",
      "escalas"
    ]
  },
  {
    "id": "hosbos2025-17",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Mulher de 34 anos, vítima de tentativa de estrangulamento, deu entrada na emergência apresentando intensa dificuldade respiratória, rouquidão, estridor laríngeo, enfisema subcutâneo cervical e fratura palpável na região anterior do pescoço. Saturação de O₂: 88%; FR: 22 mrpm; PA: 125/75 mmHg; FC: 108 bpm. Demais segmentos do corpo sem lesões. A suspeita diagnóstica e a conduta a ser tomada na sala de emergência, respectivamente, são:",
    "options": [
      "(A) trauma da laringe e via aérea definitiva.",
      "(B) pneumotórax simples e drenagem torácica.",
      "(C) pneumotórax hipertensivo e toracocentese descompressiva.",
      "(D) lesão esofágica e endoscopia digestiva alta.",
      "(E) trauma brônquico e broncoscopia."
    ],
    "correctAnswer": 0,
    "explanation": "Trauma cervical anterior com rouquidão, estridor, enfisema subcutâneo e crepitação/fratura palpável é a tríade da fratura de laringe. Com dessaturação e desconforto, há risco iminente de perda da via aérea.\n\nA conduta é via aérea definitiva imediata — intubação orotraqueal cuidadosa (de preferência por profissional experiente, idealmente com visualização) ou, se falhar, traqueostomia de urgência; a cricotireoidostomia é evitada na fratura de laringe.",
    "commentary": "Pneumotórax simples (B): não explica rouquidão, estridor e fratura laríngea; o exame não descreve alteração torácica.\n\nPneumotórax hipertensivo (C): cursaria com hipotensão, turgência jugular e murmúrio abolido; a paciente está normotensa.\n\nLesão esofágica (D): pode coexistir, mas a prioridade (A do ABCDE) é a via aérea.\n\nTrauma brônquico (E): lesão intratorácica, com pneumotórax e fuga aérea persistente.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed. — Via aérea / Trauma cervical",
    "tags": [
      "trauma de laringe",
      "via aérea definitiva",
      "trauma cervical",
      "ATLS"
    ]
  },
  {
    "id": "scmbh2026-55",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que apresenta a conduta MAIS adequada como primeira resposta organizada a um surto suspeito de doença transmitida por alimento em uma escola.",
    "options": [
      "(A) Aplicar imediatamente questionário de dieta e calcular razão de chances sem definição de caso.",
      "(B) Suspender todas as atividades escolares e coletar amostras ambientais sem avaliação clínica.",
      "(C) Priorizar comunicação pública ampla antes de consolidar informações mínimas do evento.",
      "(D) Definir caso suspeito, confirmar diagnóstico e iniciar descrição por tempo, lugar e pessoa."
    ],
    "correctAnswer": 3,
    "explanation": "Na investigação de surto (incluindo doença transmitida por alimento), os primeiros passos são confirmar o diagnóstico e a existência do surto, definir caso (suspeito, provável, confirmado) e fazer a descrição por tempo (curva epidêmica), lugar e pessoa. Isso orienta as hipóteses, a coleta de amostras e as medidas de controle.",
    "commentary": "Questionário e odds ratio sem definição de caso (A): sem definição de caso a análise não tem validade.\n\nSuspender atividades e coletar amostras sem avaliação clínica (B): ações desorganizadas, sem base epidemiológica.\n\nComunicação ampla antes de consolidar informações (C): a comunicação de risco deve ser oportuna, mas baseada em dados mínimos consolidados.",
    "reference": "Guia de Vigilância em Saúde — MS / Manual integrado de vigilância de doenças transmitidas por alimentos (MS)",
    "tags": [
      "saúde coletiva",
      "investigação de surto",
      "doenças transmitidas por alimentos",
      "vigilância epidemiológica"
    ]
  },
  {
    "id": "iog2026-45",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Assinale o indicador utilizado para monitoramento da Atenção Básica.",
    "options": [
      "Proporção de encaminhamentos para internação hospitalar no mês.",
      "Taxa de mortalidade por doenças respiratórias no ano.",
      "Frequência de casos vítimas de violência doméstica no mês.",
      "Proporção de atendimentos a crianças nascidas a termo por mês."
    ],
    "correctAnswer": 0,
    "explanation": "Indicadores de monitoramento da Atenção Básica avaliam sua resolutividade e a coordenação do cuidado. A proporção de encaminhamentos para internação hospitalar reflete a capacidade da equipe de resolver problemas no próprio nível (espera-se resolver 80–90% das demandas) e relaciona-se às internações por condições sensíveis à atenção primária. É o indicador que monitora o funcionamento da AB entre as opções.",
    "commentary": "Mortalidade por doenças respiratórias no ano (B): indicador epidemiológico geral, influenciado por muitos fatores fora da AB.\n\nFrequência de violência doméstica (C): é dado de vigilância e notificação, não indicador de desempenho da AB.\n\nAtendimentos a crianças nascidas a termo (D): não é indicador consagrado; o que se monitora é cobertura de puericultura, vacinação, consultas de pré-natal etc.",
    "reference": "Ministério da Saúde — Sistema de Informação em Saúde para a Atenção Básica (SISAB) / Pacto de Indicadores da Atenção Básica",
    "tags": [
      "atenção primária",
      "indicadores de saúde",
      "resolutividade",
      "monitoramento"
    ],
    "tip": "Muitos encaminhamentos para internação = AB pouco resolutiva."
  },
  {
    "id": "hpp2026-67",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Algumas mulheres possuem indicação de tratamento de doença inflamatória pélvica em nível hospitalar. Assinale a alternativa que inclui critério para indicar tratamento hospitalar da DIP de acordo com o Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis do Ministério da Saúde, 2022:",
    "options": [
      "Dor pélvica e à mobilização de anexos ao toque bimanual.",
      "Associação de infecção do trato urinário baixo.",
      "Colo friável e sangrante ao toque com espátula de Ayre.",
      "Ausência de resposta clínica após 72 horas do início do tratamento com antibioticoterapia oral."
    ],
    "correctAnswer": 3,
    "explanation": "O PCDT de IST (2022) lista os critérios para tratar a DIP em regime hospitalar: abscesso tubo-ovariano, gestação, ausência de resposta clínica após 72 horas de antibiótico oral, intolerância ao tratamento oral, estado geral grave (náuseas, vômitos, febre alta), dificuldade de excluir emergência cirúrgica (apendicite, gravidez ectópica) e imunodeficiência.\n\nA falha após 72 horas de tratamento oral é critério de internação.",
    "commentary": "Dor pélvica e à mobilização de anexos (A): são critérios diagnósticos da DIP, não de gravidade.\n\nITU baixa associada (B): não é critério de internação.\n\nColo friável e sangrante (C): sinal de cervicite, também usado no diagnóstico, não indica tratamento hospitalar.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "doença inflamatória pélvica",
      "infecções sexualmente transmissíveis",
      "critérios de internação"
    ],
    "tip": "DIP interna: abscesso, gestação, sem melhora em 72 h, não tolera VO, grave ou dúvida cirúrgica."
  },
  {
    "id": "famema2025-93",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 21 anos chega à unidade de emergência com sintomas sugestivos de sepse e doença inflamatória pélvica aguda. Não há histórico de alergias. Nesse momento, recomenda-se o uso",
    "options": [
      "apenas de ceftriaxona e metronidazol.",
      "apenas de ceftriaxona e doxiciclina.",
      "de ceftriaxona, doxiciclina e metronidazol.",
      "de clindamicina, ampicilina e cefotaxime."
    ],
    "correctAnswer": 2,
    "explanation": "DIP com sepse é DIP grave e exige internação e antibiótico parenteral. O esquema hospitalar recomendado pelo Ministério da Saúde (e pelo CDC) cobre gonococo, clamídia e anaeróbios: ceftriaxona 1 g EV ao dia + doxiciclina 100 mg de 12/12 h + metronidazol 400 mg (ou 500 mg) de 12/12 h, completando 14 dias.",
    "commentary": "Ceftriaxona + metronidazol (A): sem doxiciclina, a clamídia fica descoberta.\n\nCeftriaxona + doxiciclina (B): sem metronidazol, os anaeróbios, importantes na DIP grave e no abscesso tubo-ovariano, ficam descobertos.\n\nClindamicina + ampicilina + cefotaxima (D): não é esquema recomendado; o esquema alternativo com clindamicina associa gentamicina.",
    "tip": "DIP: ceftriaxona + doxiciclina + metronidazol por 14 dias (ambulatorial com ceftriaxona IM dose única; hospitalar com ceftriaxona EV).",
    "reference": "Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com IST, 2022. CDC. STI Treatment Guidelines, 2021.",
    "tags": [
      "doença inflamatória pélvica",
      "sepse",
      "antibioticoterapia"
    ]
  },
  {
    "id": "famerp2026-5",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "No ano 1833, o primeiro inspetor Médico Robert Backer, durante a Revolução Industrial na Inglaterra (1760-1850) assinou o \"Factory Act\", cuja redação era seguinte:",
    "options": [
      "A idade minima para o trabalho era de 6 anos",
      "A idade máxima para o trabalho noturno será de 30 anos",
      "Fica proibido o trabalho noturno para menores de 35 anos",
      "A jornada de trabalho semanal será no mínimo de 69 horas"
    ],
    "correctAnswer": 3,
    "explanation": "O Factory Act de 1833 (Inglaterra) regulou o trabalho nas fábricas têxteis e criou os inspetores de fábrica (entre eles Robert Baker, médico). Principais pontos: proibição do trabalho de menores de 9 anos; jornada de até 9 horas/dia (48 h/semana) para 9 a 13 anos; até 12 horas/dia, 69 horas por semana, para 13 a 18 anos; e proibição do trabalho noturno para menores de 18 anos.\n\nO gabarito escolheu a alternativa D pelo número de 69 horas semanais, que é o dado histórico — embora a lei o tenha fixado como MÁXIMO, não mínimo.",
    "commentary": "Idade mínima de 6 anos (A): a idade mínima fixada foi de 9 anos.\n\nIdade máxima de 30 anos para trabalho noturno (B): não existia esse limite; a proteção era para menores de 18.\n\nProibição de trabalho noturno para menores de 35 anos (C): a proibição era para menores de 18 anos.",
    "alert": "Gabarito discutível: pelo Factory Act de 1833, 69 horas semanais eram o limite MÁXIMO para jovens de 13 a 18 anos, não o mínimo. A alternativa D foi mantida por ser a única com o dado histórico correto; a questão seria passível de anulação.",
    "tip": "Factory Act 1833: < 9 anos proibido; 13–18 anos até 12 h/dia (69 h/semana); sem trabalho noturno < 18 anos; cria inspetores.",
    "reference": "Mendes R. Patologia do Trabalho, 3ª ed. — História da saúde do trabalhador. Rosen G. Uma história da saúde pública. Hucitec/Unesp.",
    "tags": [
      "lei fabril inglesa de 1833",
      "história da medicina do trabalho",
      "trabalho infantil",
      "saúde do trabalhador"
    ]
  },
  {
    "id": "amp2026-72",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Mulher 24 anos, dor em fossa ilíaca direita há 12 h, Temperatura 38 °C, leucócitos 14 000. US: apêndice 9 mm de diâmetro, não compressível. Escolha o melhor tratamento?",
    "options": [
      "Colonoscopia.",
      "Antibiótico ambulatorial.",
      "Laparoscopia diagnóstica.",
      "Apendicectomia videolaparoscópica.",
      "Tomografia de abdome antes de indicar cirurgia."
    ],
    "correctAnswer": 3,
    "explanation": "Dor em fossa ilíaca direita há 12 horas, febre, leucocitose e ultrassom com apêndice de 9 mm (> 6 mm) e não compressível: apendicite aguda confirmada. O tratamento é a apendicectomia, de preferência videolaparoscópica (menos dor e infecção de ferida, retorno mais rápido e vantagem diagnóstica em mulheres jovens).",
    "commentary": "Colonoscopia (A): não tem papel na apendicite aguda e pode causar perfuração.\n\nAntibiótico ambulatorial (B): o tratamento não operatório é opção em casos selecionados, internados e sem apendicolito; não é a escolha padrão.\n\nLaparoscopia diagnóstica (C): o diagnóstico já está feito; a laparoscopia aqui é terapêutica.\n\nTomografia antes da cirurgia (E): desnecessária com diagnóstico confirmado pelo ultrassom.",
    "reference": "WSES Jerusalem Guidelines 2020 — Acute appendicitis",
    "tags": [
      "apendicite aguda",
      "apendicectomia videolaparoscópica",
      "ultrassonografia"
    ],
    "tip": "Apêndice > 6 mm e não compressível = apendicite. Tratamento: apendicectomia laparoscópica."
  },
  {
    "id": "amrigs2026-61",
    "module": "Pediatria",
    "text": "Autonomia, privacidade, sigilo e confidencialidade são aspectos a serem considerados na consulta do adolescente. No entanto, a quebra de sigilo é necessária em algumas situações. Entre os casos apresentados a seguir, qual representa uma situação imperativa para a quebra de sigilo?",
    "options": [
      "Sexo masculino, 13 anos, conflito com identidade de gênero.",
      "Sexo masculino, 15 anos, uso escalonado de álcool.",
      "Sexo feminino, 13 anos, início de contracepção oral.",
      "Sexo feminino, 15 anos, início de atividade sexual."
    ],
    "correctAnswer": 1,
    "explanation": "O sigilo na consulta do adolescente pode ser quebrado quando há risco à vida ou à saúde dele ou de terceiros: uso escalonado (progressivo) de álcool e outras drogas, ideação suicida, gravidez, abuso sexual, recusa de tratamento grave. O uso escalonado de álcool aos 15 anos é situação de risco que exige envolver os responsáveis.",
    "commentary": "Conflito de identidade de gênero (A): é questão íntima, a ser acolhida com sigilo, sem risco que justifique a quebra.\n\nInício de contracepção oral aos 13 anos (C): o adolescente tem direito à orientação e prescrição de contraceptivos com sigilo (salvo suspeita de abuso).\n\nInício de atividade sexual aos 15 anos (D): por si só, não justifica quebra de sigilo.",
    "reference": "SBP — Consulta do adolescente: abordagem clínica, orientações éticas e legais / Código de Ética Médica, art. 74",
    "tags": [
      "adolescente",
      "sigilo médico",
      "ética médica",
      "uso de álcool"
    ],
    "tip": "Quebra de sigilo no adolescente: risco de vida (drogas, suicídio, abuso, gravidez)."
  },
  {
    "id": "cerman2026-17",
    "topography": "1.1",
    "topic": "Epilepsia",
    "module": "Clínica Médica",
    "text": "A epilepsia é considerada refratária quando:",
    "options": [
      "(A) As crises são diárias e não melhoram com uso de pelo menos três medicações antiepilépticas em doses apropriadas.",
      "(B) As crises não melhoram com pelo menos quatro medicações antiepilépticas em doses apropriadas.",
      "(C) As crises não melhoram com pelo menos duas medicações antiepilépticas em doses apropriadas.",
      "(D) As crises são diárias e não melhoram com pelo menos cinco medicações antiepilépticas em doses apropriadas."
    ],
    "correctAnswer": 2,
    "explanation": "Pela ILAE (2010), epilepsia farmacorresistente é a falha de dois esquemas de fármacos antiepilépticos bem tolerados, adequadamente escolhidos e usados (em monoterapia ou combinação), em alcançar controle sustentado das crises. Esses pacientes devem ser encaminhados a centro de epilepsia (avaliação cirúrgica, dieta cetogênica, neuromodulação).",
    "commentary": "Três medicações e crises diárias (A): basta a falha de duas medicações; a frequência das crises não entra na definição.\n\nQuatro medicações (B): o número é dois.\n\nCinco medicações e crises diárias (D): mesma observação.",
    "reference": "Kwan P et al. Definition of drug resistant epilepsy: consensus proposal by the ILAE (Epilepsia, 2010)",
    "tags": [
      "epilepsia",
      "epilepsia farmacorresistente",
      "ILAE"
    ]
  },
  {
    "id": "feluma2027-5",
    "module": "Cirurgia",
    "text": "A cicatrização das feridas cirúrgicas envolve fases bem definidas e pode ser influenciada por fatores locais e sistêmicos que alteram seu curso fisiológico.\n\nCom relação às fases da cicatrização e suas características, assinale a alternativa CORRETA.",
    "options": [
      "A fase inflamatória é caracterizada pela contração da ferida mediada por miofibroblastos",
      "A fase de remodelamento é caracterizada por intensa migração de neutrófilos e macrófagos",
      "A fase proliferativa é caracterizada pela formação de tecido de granulação e angiogênese ativa",
      "A fase inflamatória é caracterizada por deposição de colágeno tipo I e aumento da resistência tênsil"
    ],
    "correctAnswer": 2,
    "explanation": "A cicatrização tem três fases: inflamatória (hemostasia, neutrófilos e depois macrófagos, nos primeiros dias), proliferativa (do 4º dia a cerca de 3 semanas: fibroblastos, síntese de colágeno tipo III, angiogênese, tecido de granulação, epitelização e início da contração por miofibroblastos) e de remodelamento (meses: troca do colágeno III pelo I, ganho de resistência tênsil até cerca de 80% da pele íntegra).",
    "commentary": "Contração por miofibroblastos na fase inflamatória (A): a contração começa na fase proliferativa.\n\nNeutrófilos e macrófagos no remodelamento (B): a migração intensa dessas células é típica da fase inflamatória.\n\nColágeno tipo I e resistência tênsil na inflamatória (D): isso caracteriza o remodelamento.",
    "reference": "Sabiston – Tratado de Cirurgia, 21ª ed. (cicatrização de feridas)",
    "tags": [
      "cicatrização",
      "feridas",
      "fisiologia cirúrgica"
    ],
    "tip": "Inflamatória: neutrófilos/macrófagos. Proliferativa: granulação e angiogênese. Remodelamento: colágeno III → I."
  },
  {
    "id": "fubog2025-99",
    "module": "Saúde Coletiva",
    "text": "Com relação ao período de incubação e transmissibilidade dos arbovírus, é CORRETO afirmar que:",
    "options": [
      "O período de incubação intrínseco do vírus Zika (ZIKV) é de 8 a 14 dias",
      "O período de viremia do vírus Chikungunya (CHIKV) no homem pode durar até 10 dias",
      "O período de incubação extrínseco do vírus Dengue (DENV) é de 1 a 12 dias",
      "O período de viremia do vírus Zika (ZIKV) no homem se estende até o décimo dia do início dos sintomas"
    ],
    "correctAnswer": 1,
    "explanation": "Pelo Guia de Vigilância em Saúde, a viremia do chikungunya no ser humano começa dois dias antes dos sintomas e pode durar até 10 dias após seu início, período em que o mosquito pode se infectar. Para a dengue, a viremia vai de um dia antes até o 5º–6º dia de sintomas; o período de incubação intrínseco é de 4 a 10 dias (média 5–6) e o extrínseco (no mosquito) de 8 a 12 dias.",
    "commentary": "Incubação intrínseca do Zika de 8 a 14 dias (A): é de 3 a 12 dias.\n\nIncubação extrínseca da dengue de 1 a 12 dias (C): é de 8 a 12 dias.\n\nViremia do Zika até o 10º dia (D): a viremia do Zika costuma durar até cerca do 5º dia de sintomas (o vírus persiste mais em urina e sêmen).",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde, 6ª ed. (dengue, chikungunya e Zika)",
    "tags": [
      "arboviroses",
      "chikungunya",
      "dengue",
      "zika",
      "vigilância epidemiológica"
    ],
    "tip": "Chikungunya: viremia de 2 dias antes até 10 dias após os sintomas."
  },
  {
    "id": "viv2026-76",
    "module": "Ginecologia e Obstetrícia",
    "text": "Casal tenta engravidar há 14 meses sem sucesso. A mulher tem ciclos regulares e o homem tem espermograma normal. A histerossalpingografia mostra obstrução tubária bilateral. A conduta para obtenção de gravidez é:",
    "options": [
      "Fertilização In Vitro",
      "Inseminação Intrauterina",
      "Indução da ovulação com citrato de clomifeno",
      "Coito programado"
    ],
    "correctAnswer": 0,
    "explanation": "Casal com mais de 12 meses de tentativas (infertilidade), espermograma normal, ciclos regulares e obstrução tubária bilateral na histerossalpingografia: com as duas tubas obstruídas, a fecundação natural não é possível, e o tratamento indicado é a fertilização in vitro, que dispensa as tubas. A cirurgia tubária reconstrutiva é opção limitada a casos selecionados (obstrução proximal ou distal leve).",
    "commentary": "Inseminação intrauterina (B): exige ao menos uma tuba pérvia.\n\nIndução da ovulação com clomifeno (C) e coito programado (D): a paciente ovula e o problema é tubário; sem tubas pérvias não há fecundação.",
    "reference": "ASRM – Role of tubal surgery in the era of assisted reproductive technology (2021); Febrasgo – Infertilidade",
    "tags": [
      "infertilidade",
      "fator tubário",
      "fertilização in vitro",
      "reprodução assistida"
    ],
    "tip": "Obstrução tubária bilateral: FIV."
  },
  {
    "id": "hcpa2026-13",
    "module": "Pediatria",
    "text": "Pré-escolar de 4 anos, com asma, foi trazido à consulta por não estar respondendo à medicação de controle (beclometasona spray oral, 50 mcg/jato, 3 jatos, 2 vezes/dia). Para melhorar a resposta clínica, recomenda-se fazer a medicação",
    "options": [
      "sem espaçador, com o spray na vertical, acoplado diretamente na boca da criança, com os lábios vedados",
      "com espaçador, com a criança chorando no colo da mãe, com a máscara bem vedada em seu rosto",
      "com espaçador, sem máscara, com os lábios vedados no bocal, com a criança respirando em volume corrente",
      "com espaçador, disparando 3 jatos consecutivamente antes de a criança fazer 2-3 inalações pela máscara"
    ],
    "correctAnswer": 2,
    "explanation": "Na criança de 4 anos ou mais que consegue cooperar, o spray dosimetrado com espaçador e bocal (sem máscara), com os lábios bem vedados e respiração em volume corrente (várias respirações por jato), melhora a deposição pulmonar. Usa-se um jato por vez, aguardando as respirações antes do próximo; a criança deve estar calma.",
    "commentary": "Sem espaçador, direto na boca (A): exige coordenação que a criança não tem e aumenta a deposição na orofaringe.\n\nCom a criança chorando (B): o choro reduz drasticamente a deposição pulmonar.\n\nTrês jatos consecutivos no espaçador (D): disparos múltiplos reduzem a quantidade de medicamento disponível; deve-se disparar um jato por vez.",
    "reference": "GINA 2024; Sociedade Brasileira de Pediatria – Técnica inalatória na criança",
    "tags": [
      "asma",
      "técnica inalatória",
      "espaçador",
      "pneumologia pediátrica"
    ],
    "tip": "Espaçador: um jato por vez, criança calma; bocal a partir de ~4 anos."
  },
  {
    "id": "hiae2026-23",
    "module": "Cirurgia",
    "text": "Um paciente será submetido a cistectomia radical aberta com reconstrução urinária por conduto ileal à Bricker.\n\nQual é o momento adequado para realizar a profilaxia antimicrobiana?",
    "options": [
      "(A) Até uma hora antes da intubação orotraqueal.",
      "(B) Até uma hora antes da incisão cirúrgica.",
      "(C) Imediatamente após instalar o acesso venoso.",
      "(D) Imediatamente após o paciente entrar na sala operatória."
    ],
    "correctAnswer": 1,
    "explanation": "A profilaxia antimicrobiana cirúrgica deve ser administrada nos 60 minutos que antecedem a incisão da pele (120 minutos para vancomicina e fluoroquinolonas), para que haja concentração tecidual adequada no momento da contaminação. Repete-se a dose se a cirurgia se prolongar além de duas meias-vidas do antibiótico ou se houver grande perda sanguínea. Na cistectomia com derivação intestinal (cirurgia potencialmente contaminada), usa-se, por exemplo, cefalosporina associada a metronidazol.",
    "commentary": "Antes da intubação (A), após o acesso venoso (C) ou ao entrar na sala (D): são marcos operacionais que não garantem o intervalo correto; a referência é o horário da incisão.",
    "reference": "ASHP/IDSA/SIS/SHEA — Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); Anvisa — Medidas de prevenção de infecção relacionada à assistência à saúde (2017)",
    "tags": [
      "profilaxia antimicrobiana",
      "infecção de sítio cirúrgico",
      "cistectomia",
      "urologia"
    ]
  },
  {
    "id": "hnmd2026-38",
    "module": "Cirurgia",
    "text": "Qual é a causa mais comum de hemorragia gastrointestinal baixa em adultos?",
    "options": [
      "(A) Doença diverticular.",
      "(B) Angiodisplasia.",
      "(C) Neoplasias.",
      "(D) Hemorroidas.",
      "(E) Colite isquêmica."
    ],
    "correctAnswer": 0,
    "explanation": "A doença diverticular é a causa mais comum de hemorragia digestiva baixa em adultos (cerca de 30–40% dos casos), geralmente com sangramento volumoso e indolor, que cessa espontaneamente na maioria das vezes.",
    "commentary": "Angiodisplasia (B): causa importante em idosos, mas menos frequente que a diverticular.\n\nNeoplasias (C): costumam causar sangramento crônico e oculto.\n\nHemorroidas (D): causa comum de sangramento leve, mas não da hemorragia digestiva baixa significativa.\n\nColite isquêmica (E): causa frequente em idosos, mas menos que a diverticular.",
    "reference": "ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding (2023)",
    "tags": [
      "coloproctologia",
      "hemorragia digestiva baixa",
      "doença diverticular"
    ]
  },
  {
    "id": "hob2025-57",
    "module": "Cirurgia",
    "text": "O volvo gástrico é uma condição rara, mas potencialmente grave, caracterizada pela rotação do estômago ao longo de seu eixo, resultando em obstrução da saída gástrica. A manifestação clínica classicamente associada ao volvo gástrico agudo é:",
    "options": [
      "(A) Tríade de Borchardt (dor intensa, vômitos severos, incapacidade de passar sonda).",
      "(B) Diarreia aquosa e desidratação.",
      "(C) Icterícia e prurido.",
      "(D) Dor no quadrante inferior esquerdo."
    ],
    "correctAnswer": 0,
    "explanation": "O volvo gástrico agudo manifesta-se classicamente pela tríade de Borchardt: dor epigástrica intensa, ânsia de vômito com pouco ou nenhum vômito (vômitos improdutivos) e impossibilidade de passar a sonda nasogástrica. É emergência cirúrgica pelo risco de isquemia.",
    "commentary": "Diarreia aquosa (B): não é manifestação do volvo gástrico.\n\nIcterícia e prurido (C): sugerem colestase.\n\nDor em quadrante inferior esquerdo (D): sugere afecções do cólon esquerdo, como diverticulite ou volvo de sigmoide.",
    "reference": "Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia geral",
      "volvo gástrico",
      "tríade de Borchardt"
    ]
  },
  {
    "id": "silvestre2026-69",
    "module": "Ginecologia e Obstetrícia",
    "text": "O estudo da vitalidade fetal ganhou grande impulso com advento da dopplervelocimetria. Nesse exame, avalia-se a velocidade de fluxo nas artérias umbilicais fetais (AUMB), na artéria cerebral média fetal (ACM) e no ducto venoso (DV). Diante da redução progressiva da oxigenação fetal, em qual sequência esses parâmetros se alteram?",
    "options": [
      "(A) AUMB, ACM, DV",
      "(B) DV, AUMB, ACM",
      "(C) DV, ACM, AUMB",
      "(D) AUMB DV, ACM",
      "(E) ACM, AUMB, DV"
    ],
    "correctAnswer": 0,
    "explanation": "Na insuficiência placentária progressiva, a sequência habitual é: primeiro aumenta a resistência nas artérias umbilicais; depois ocorre centralização (queda da resistência na artéria cerebral média); por último, alterações do ducto venoso (onda A ausente ou reversa), que indicam acidemia e falência cardíaca fetal.",
    "commentary": "As demais sequências (B, C, D, E) invertem a ordem fisiopatológica: o ducto venoso é a última alteração, sinal de descompensação, e a artéria umbilical é a primeira a se alterar, por refletir diretamente a placenta.",
    "reference": "FEBRASGO — Restrição de crescimento fetal / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "dopplervelocimetria",
      "vitalidade fetal",
      "restrição de crescimento fetal"
    ]
  },
  {
    "id": "vida2026-60",
    "module": "Clínica Médica",
    "text": "Os antipsicóticos de segunda geração (atípicos), como a Risperidona e a Quetiapina, diferenciam-se dos de primeira geração (típicos) pelo perfil de ligação aos receptores e menor incidência de sintomas extrapiramidais. Essa diferença deve-se, primariamente, à combinação do bloqueio dopaminérgico D2 com:",
    "options": [
      "(A) O agonismo de receptores GABA-A.",
      "(B) O potente antagonismo de receptores serotoninérgicos 5-HT2A.",
      "(C) O bloqueio irreversível de canais de sódio voltagem-dependentes.",
      "(D) A inibição da recaptação de glutamato na fenda sináptica."
    ],
    "correctAnswer": 1,
    "explanation": "Os antipsicóticos atípicos combinam bloqueio D2 (geralmente com dissociação rápida) com potente antagonismo 5-HT2A. O bloqueio serotoninérgico libera dopamina na via nigroestriatal, reduzindo os efeitos extrapiramidais.",
    "commentary": "Agonismo GABA-A (A): mecanismo dos benzodiazepínicos.\n\nBloqueio irreversível de canais de sódio (C): não existe para antipsicóticos; anticonvulsivantes bloqueiam canais de sódio de forma reversível.\n\nInibição da recaptação de glutamato (D): não é o mecanismo dos atípicos.",
    "reference": "Stahl — Psicofarmacologia",
    "tags": [
      "psiquiatria",
      "antipsicóticos",
      "esquizofrenia"
    ]
  },
  {
    "id": "huse2026-57",
    "module": "Pediatria",
    "text": "Na reanimação neonatal qual o sinal mais importante que indica que a ventilação com pressão positiva está sendo efetiva:",
    "options": [
      "(A) A elevação do Apgar de 5 minutos para valores acima de 7",
      "(B) A elevação do Apgar de 5 minutos para valores acima de 3",
      "(C) O aumento da freqüência cardíaca",
      "(D) A retomada da respiração espontânea",
      "(E) melhora da coloração da pele"
    ],
    "correctAnswer": 2,
    "explanation": "Na reanimação neonatal, o principal indicador de ventilação eficaz é o aumento da frequência cardíaca, seguido da melhora do tônus e da respiração espontânea.",
    "commentary": "Elevação do Apgar (A e B): o Apgar não orienta a reanimação.\n\nRetomada da respiração (D): ocorre depois e pode demorar.\n\nMelhora da coloração (E): é lenta e pouco confiável; usa-se a oximetria.",
    "reference": "SBP — Programa de Reanimação Neonatal (2022)",
    "tags": [
      "neonatologia",
      "reanimação neonatal",
      "frequência cardíaca"
    ]
  },
  {
    "id": "iamspe2026-13",
    "module": "Clínica Médica",
    "text": "Um paciente com histórico de fibrilação atrial é admitido na emergência com um novo episódio de arritmia. Após estabilização inicial, a equipe médica opta por iniciar a infusão de amiodarona. Diante do caso, avalie a correta administração do fármaco:",
    "options": [
      "Diluir a dose prescrita em 100 mL de soro fisiológico 0,9%.",
      "A medicação pode ser administrada em bolus, sem diluição, em situações de urgência.",
      "É recomendado diluir a dose em 250 mL de soro glicosado 5%.",
      "Orientar o paciente sobre o risco de hipertensão e insônia como reações comuns.",
      "A amiodarona injetável deve ser administrada exclusivamente por via intramuscular profunda."
    ],
    "correctAnswer": 2,
    "explanation": "A amiodarona endovenosa deve ser diluída em soro glicosado 5%, com que é estável; em solução salina pode precipitar. Para infusão contínua usa-se SG 5% (ex.: 250 mL), preferencialmente em acesso central quando a concentração é alta, para reduzir flebite.",
    "commentary": "Diluir em SF 0,9% (A): a diluição recomendada é em SG 5%.\n\nBolus sem diluição (B): mesmo na PCR, é dada em bolus de 300 mg; em pacientes com pulso, em 10–20 minutos diluída, pelo risco de hipotensão.\n\nHipertensão e insônia (D): os efeitos agudos são hipotensão e bradicardia.\n\nVia intramuscular (E): não é via de uso.",
    "tip": "Amiodarona EV: sempre em SG 5%; risco de flebite e hipotensão.",
    "reference": "Bula da amiodarona injetável (Anvisa). ACLS/AHA 2020.",
    "tags": [
      "amiodarona",
      "fibrilação atrial",
      "diluição de medicamentos",
      "antiarrítmicos"
    ]
  },
  {
    "id": "iccii2026-17",
    "module": "Clínica Médica",
    "text": "Mulher de 54 anos, professora, tosse progressiva há 9 meses, dispneia aos pequenos esforços e perda de 5 kg. Ex-tabagista (parou há 15 anos). TC de tórax mostra padrão fibrótico predominantemente nas áreas centrais com bronquiectasias de tração; prova de função pulmonar com redução importante de DLCO. Biópsia transbrônquica sugere pneumonite por hipersensibilidade. Qual a melhor abordagem terapêutica inicial?",
    "options": [
      "Antibiótico de amplo espectro por 14 dias.",
      "Iniciar apenas reabilitação pulmonar e aguardar evolução.",
      "Prescrever broncodilatador de longa ação e ácido acetilsalicílico.",
      "Corticoterapia oral em dose de ataque e avaliação minuciosa de exposição ambiental com remoção da fonte."
    ],
    "correctAnswer": 3,
    "explanation": "Pneumonite por hipersensibilidade fibrótica: o passo mais importante é identificar e afastar o antígeno desencadeante, associado à corticoterapia sistêmica (podendo-se usar poupadores de corticoide ou antifibróticos depois).",
    "commentary": "Antibiótico (A): não é infecção.\n\nSó reabilitação (B): é adjuvante, não trata a inflamação.\n\nBroncodilatador e AAS (C): sem papel no tratamento.",
    "tip": "Pneumonite por hipersensibilidade: afastar a exposição é a principal medida.",
    "reference": "ATS/JRS/ALAT Clinical Practice Guideline — Hypersensitivity Pneumonitis, 2020. SBPT — Diretrizes de doenças pulmonares intersticiais.",
    "tags": [
      "pneumonite por hipersensibilidade",
      "doença pulmonar intersticial",
      "corticoterapia",
      "pneumologia"
    ]
  },
  {
    "id": "ipsemg2025-12",
    "module": "Cirurgia",
    "text": "Na cirurgia de Whipple (pancreatoduodenectomia), quais estruturas são comumente removidas?",
    "options": [
      "Cabeça do pâncreas, duodeno, vesícula biliar e uma parte do estômago.",
      "Corpo e cauda do pâncreas, baço e duodeno.",
      "Vesícula biliar, fígado e parte do jejuno.",
      "Cabeça e cauda do pâncreas, duodeno e vesícula biliar."
    ],
    "correctAnswer": 0,
    "explanation": "A duodenopancreatectomia (cirurgia de Whipple), indicada em tumores periampulares e da cabeça do pâncreas, remove a cabeça do pâncreas, o duodeno, a vesícula biliar, o colédoco distal, o antro gástrico (na técnica clássica — a variante de Traverso-Longmire preserva o piloro) e linfonodos regionais. A reconstrução envolve pancreaticojejunostomia, hepaticojejunostomia e gastrojejunostomia.",
    "commentary": "Corpo e cauda com baço (B): descreve a pancreatectomia distal com esplenectomia.\n\nVesícula, fígado e jejuno (C): não corresponde a nenhuma cirurgia pancreática padrão.\n\nCabeça e cauda do pâncreas (D): a Whipple preserva corpo e cauda; retirá-los seria pancreatectomia total.",
    "reference": "Sabiston – Tratado de Cirurgia (21ª ed.), cap. Pâncreas exócrino",
    "tags": [
      "duodenopancreatectomia",
      "cirurgia de Whipple",
      "cirurgia oncológica"
    ],
    "tip": "Whipple: cabeça do pâncreas + duodeno + vesícula + colédoco distal + antro."
  }
];
