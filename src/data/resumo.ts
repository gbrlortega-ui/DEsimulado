// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5594;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 1080,
  "Clínica Médica": 1185,
  "Cirurgia": 1045,
  "Ginecologia e Obstetrícia": 1096,
  "Saúde Coletiva": 1020,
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
    "label": "ISCMSP 2025",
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
    "label": "ISCMSP 2026",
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
    "key": "ISCMSP",
    "label": "ISCMSP",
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
  "Pediatria|IPSEMG": 40,
  "Clínica Médica|ISCMSP": 47,
  "Cirurgia|ISCMSP": 34,
  "Ginecologia e Obstetrícia|ISCMSP": 43,
  "Pediatria|ISCMSP": 37,
  "Saúde Coletiva|ISCMSP": 39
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
    "id": "tp2024-40",
    "topography": "2.2",
    "topic": "Dislipidemia",
    "module": "Clínica Médica",
    "text": "Homem, 72 anos, diabético, hipertenso e dislipidêmico, com histórico de infarto do miocárdio há 6 meses, doença arterial periférica sintomática e doença renal crônica (ClCr estimado de 53mL/min/1,73m² – Valor de referência do clearance de creatinina: 75 a 115mL/min/1,73m²). Apresentou rabdomiólise em uso de estatinas. Qual estatina deve ser recomendada no tratamento de dislipidemia em pacientes com disfunção renal?",
    "options": [
      "(A) Pravastatina",
      "(B) Atorvastatina",
      "(C) Sinvastatina",
      "(D) Rosuvastatina"
    ],
    "correctAnswer": 0,
    "explanation": "O paciente tem risco cardiovascular muito alto (infarto recente, doença arterial periférica, diabetes e doença renal crônica) e, portanto, precisa de hipolipemiante, mas já teve rabdomiólise com estatina. Nessa situação, prefere-se uma estatina com menor potencial de toxicidade muscular e de interação medicamentosa.\n\nA pravastatina é hidrofílica e não é metabolizada pelo citocromo CYP3A4, o que reduz interações que elevam o nível do fármaco e o risco de miopatia. Com clearance em torno de 53 mL/min, pode ser usada sem ajuste, iniciando em dose baixa e com monitoramento de sintomas musculares e CK. Como é uma estatina de menor potência, a meta de LDL costuma exigir associação com ezetimiba.",
    "commentary": "Atorvastatina (B): quase não depende do rim e não exige ajuste na DRC, mas é metabolizada pelo CYP3A4 e é de maior potência, o que aumenta o risco muscular em quem já teve rabdomiólise.\n\nSinvastatina (C): é a mais associada a miopatia e rabdomiólise, sobretudo em doses altas e com interações pelo CYP3A4; deve ser evitada nesse paciente.\n\nRosuvastatina (D): é de alta potência, tem eliminação renal relevante e exige redução de dose na disfunção renal avançada; após rabdomiólise, não é a primeira escolha.",
    "tip": "Estatina após miopatia: hidrofílica e fora do CYP3A4 (pravastatina), dose baixa, CK de controle e ezetimiba se preciso.",
    "reference": "Dislipidemia na Prática Clínica. Renato JORGE ALVES e Raul Dias Santos. Editora dos Editores; 1ª edição (19 dezembro 2022). Ferreira SRC. Estatinas na doença renal crônica. Arquivos Brasileiros de Cardiologia - Volume 85, Suplemento V, outubro/2005.",
    "tags": [
      "cardiologia",
      "nefrologia"
    ]
  },
  {
    "id": "tp2023-74",
    "topography": "3.1",
    "topic": "Doença hemorroidária",
    "module": "Cirurgia",
    "text": "Sangramento anal é uma queixa comum na atenção básica. Em se tratando de hemorroidas, podemos afirmar que:",
    "options": [
      "(A) A linha denteada é o limite anatômico para classificar as hemorroidas em externas e internas.",
      "(B) Nas hemorroidas internas de terceiro grau, o prolapso reduz-se espontaneamente.",
      "(C) As hemorroidas externas tendem a sangrar mais do que as internas.",
      "(D) Os plicomas são frequentes nas hemorroidas internas e relacionam-se com fenômeno trombótico."
    ],
    "correctAnswer": 0,
    "explanation": "A linha denteada (pectínea) separa o epitélio colunar do reto do anoderma e é a referência anatômica para classificar as hemorroidas: as internas nascem do plexo acima dela e as externas, do plexo abaixo dela.\n\nEssa divisão tem consequência clínica. Acima da linha a inervação é visceral, então a hemorroida interna costuma ser indolor e se manifesta por sangramento vivo e prolapso. Abaixo, a inervação é somática, e a externa causa dor (sobretudo quando trombosa), prurido e pode deixar plicomas. As internas são graduadas de I a IV conforme o prolapso: I só sangra; II prolapsa e volta sozinha; III precisa de redução manual; IV fica permanentemente exteriorizada.",
    "commentary": "Terceiro grau com redução espontânea (B): retorno espontâneo define o segundo grau; no terceiro grau o paciente precisa empurrar o mamilo hemorroidário de volta.\n\nExternas sangram mais (C): o sangramento é a queixa típica das internas; as externas se apresentam mais com dor, prurido e trombose.\n\nPlicomas nas internas (D): plicomas são pregas cutâneas residuais que surgem após episódios de trombose ou inflamação das hemorroidas externas, e não das internas.",
    "tip": "Acima da linha denteada: interna, sangra e não dói. Abaixo: externa, dói, trombosa e deixa plicoma.",
    "reference": "American society for gastrointestinal endoscopy. Asge guideline: endoscopy in the diagnosis and treat mento f inflammatory bowel disease. Gastrointestinal endoscopy. 2006; 63(4):558-65. Dani r. Gastroenterologia essencial. 2. Ed. Rio de janeiro: guanabara koogan; 2001. P. 336-44. Galvão-alves j, rodrigues rhr. Constipação intestinal. In: galvão-alves j. Temas de atualização em gastroenterologia. Rio de janeiro: rubio; 2006. P. 81-8. Kudo s, kashida h, tamura t, kogure e, imai y, yamano h et al. Colonoscopic diagnosis and management of nonpolypoid early colorectal cancer. Word j surg. 2000; 24(9):1081-90.",
    "tags": [
      "coloproctologia"
    ]
  },
  {
    "id": "tp2024-97",
    "module": "Ginecologia e Obstetrícia",
    "text": "Tumor Phyllodes borderline (2,0cm), margem de 0,5cm. Conduta correta?",
    "options": [
      "(A) Quimioterapia adjuvante.",
      "(B) Radioterapia adjuvante.",
      "(C) Ampliação de margens.",
      "(D) Esvaziamento axilar."
    ],
    "correctAnswer": 2,
    "explanation": "O tumor phyllodes é uma lesão fibroepitelial que cresce rápido e que, ao contrário do fibroadenoma, tende a voltar no mesmo lugar quando a retirada é incompleta. O tratamento é cirúrgico, e o que mais importa para evitar a recidiva local é a margem livre.\n\nNos tumores borderline e malignos, recomenda-se margem de pelo menos 1 cm. Como a margem foi de 0,5 cm, a conduta é ampliar a ressecção.",
    "commentary": "Quimioterapia adjuvante (A): não há tratamento sistêmico adjuvante com benefício comprovado para o tumor phyllodes, e menos ainda na forma borderline.\n\nRadioterapia adjuvante (B): seu papel é discutido apenas em tumores malignos, principalmente os grandes ou com margens comprometidas; não é indicada no borderline.\n\nEsvaziamento axilar (D): o phyllodes raramente dá metástase para linfonodos (quando se espalha, é por via sanguínea), por isso não se faz cirurgia axilar de rotina.",
    "tip": "Phyllodes borderline ou maligno: margem de pelo menos 1 cm. Margem menor → ampliar. Sem axila e sem quimio.",
    "reference": "Doenças da Mama. 3ª edição. Rio de Janeiro: Atheneu, 2022",
    "tags": [
      "mastologia",
      "cirurgia"
    ]
  },
  {
    "id": "tp2024-106",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Os Determinantes Sociais de Saúde (DSSs) estabelecem decisivamente a saúde das pessoas. Qual alternativa demonstra a influência dos DSSs nas políticas do SUS?",
    "options": [
      "Promoção de campanhas de vacinação anuais para grupos prioritários.",
      "Aumento do número de hospitais privados via Saúde Suplementar.",
      "Desenvolvimento de novas tecnologias médicas curativas.",
      "Implementação da Estratégia Saúde da Família (ESF) visando saneamento, educação e habitação."
    ],
    "correctAnswer": 3,
    "explanation": "Determinantes sociais da saúde são as condições em que as pessoas nascem, vivem, trabalham e envelhecem: renda, escolaridade, moradia, saneamento, alimentação, trabalho, acesso a serviços. Agir sobre eles exige políticas que vão além do atendimento à doença e que envolvem outros setores.\n\nA Estratégia Saúde da Família é o exemplo mais claro no SUS. A equipe atua num território definido, conhece as condições de vida das famílias e trabalha com educação em saúde, vínculo, vigilância e articulação intersetorial, buscando reduzir as desigualdades que adoecem a população.",
    "commentary": "Campanhas de vacinação (A): são essenciais para a prevenção, mas atuam sobre um risco biológico específico, não sobre a renda, a moradia e as demais condições de vida que moldam a saúde.\n\nMais hospitais privados pela saúde suplementar (B): o setor privado atende quem pode pagar e não segue a lógica de saúde coletiva do SUS; tende até a ampliar desigualdades de acesso.\n\nNovas tecnologias curativas (C): melhoram o tratamento de doenças já instaladas, mas não mexem nas condições de vida que levam ao adoecimento.",
    "tip": "Determinantes sociais = condições de vida. No SUS, quem atua sobre eles é a ESF, com território e ação intersetorial.",
    "reference": "BUSS, P. M.; PELLEGRINI FILHO, A. A Saúde e seus Determinantes Sociais. Physis: Revista de Saúde Coletiva, p. 77-93, 2007. PAIM, J. S. Atenção Primária à Saúde no Brasil: fundamentos e perspectivas. Saúde em Debate, p. 633-646, 2020.",
    "tags": [
      "DSS",
      "SUS",
      "saúde da família"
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
    "id": "enamed-2025-74",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Paciente de 47 anos, sexo feminino, atendida no ambulatório de cirurgia geral. A paciente havia sido submetida à tireoidectomia total há 60 dias devido a carcinoma folicular de tireoide, restrito à glândula. No pós-operatório imediato apresentou rouquidão, que persistiu durante todo o acompanhamento ambulatorial.\n\nCom base no quadro clínico apresentado, qual foi o nervo lesionado durante a cirurgia?",
    "options": [
      "(A) Laríngeo recorrente.",
      "(B) Glossofaríngeo.",
      "(C) Hipoglosso.",
      "(D) Vago."
    ],
    "correctAnswer": 0,
    "explanation": "A paralisia de prega vocal por lesão unilateral do nervo laríngeo recorrente (ramo do nervo vago) é uma das complicações mais descritas em tireoidectomias, manifestando-se por rouquidão persistente e voz soprosa ou fraca, consequente à incapacidade de adução simétrica das cordas vocais.",
    "commentary": "O nervo glossofaríngeo (B) inerva a musculatura estilofaríngea e a sensibilidade do terço posterior da língua. O hipoglosso (C) confere motricidade aos músculos da língua. A lesão do nervo vago principal (D) causaria déficits bem mais amplos que apenas a rouquidão isolada e específica por disfunção cordal.",
    "reference": "Sabiston Tratado de Cirurgia / Tratado de Otorrinolaringologia e Cirurgia de Cabeça e Pescoço",
    "tags": [
      "cirurgia",
      "cabeça e pescoço",
      "tireoidectomia",
      "complicações cirúrgicas",
      "anatomia"
    ]
  },
  {
    "id": "unifesp2025-75",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Secundigesta, 39 anos de idade, 26 semanas, diabética gestacional controlada com dieta, vem à consulta de pré-natal. Hemoglobina de 10,9 g/dL, hematócrito 32%, VCM 78 fL, HCM 25 pg, ferritina 10 ng/mL, eletroforese de hemoglobina normal.\n\nQual é a conduta mais adequada?",
    "options": [
      "(A) Ferro oral na dose de 30 mg/dia e reavaliação em 8 semanas.",
      "(B) Ferro oral na dose de 160 a 200 mg/dia e reavaliação em 4 semanas.",
      "(C) Sacarato de hidróxido de ferro parenteral e reavaliação em 1 semana.",
      "(D) Aumentar ingestão de ferro na dieta e reavaliação em 8 semanas."
    ],
    "correctAnswer": 1,
    "explanation": "Anemia ferropriva na gestação: Hb 10,9 g/dL (abaixo de 11 g/dL), microcitose e hipocromia, ferritina de 10 ng/mL e eletroforese normal (afasta talassemia).\n\nO tratamento é ferro elementar oral em dose terapêutica, que no protocolo do Ministério da Saúde para anemia leve a moderada é de cerca de 120 a 240 mg/dia (ex.: 5 drágeas de 40 mg de sulfato ferroso). Reavalia-se em 4 semanas, esperando elevação da Hb (cerca de 1 g/dL) e reticulocitose.",
    "commentary": "30 mg/dia (A): é a dose profilática, insuficiente para tratar anemia já instalada.\n\nFerro parenteral (C): reservado para intolerância ou falha do ferro oral, anemia grave ou necessidade de reposição rápida no fim da gestação.\n\nSó dieta (D): não corrige anemia ferropriva com estoques depletados.",
    "reference": "Manual de Gestação de Alto Risco — Ministério da Saúde, 2022 / Cadernos de Atenção Básica nº 32 — Pré-natal de baixo risco",
    "tags": [
      "obstetrícia",
      "anemia ferropriva",
      "pré-natal",
      "sulfato ferroso"
    ]
  },
  {
    "id": "hosbos2025-85",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Considerando recomendações da Organização Mundial de Saúde e visando à melhoria dos serviços, o aumento da resolutividade e o incremento de diferentes opções preventivas e terapêuticas no SUS, o Ministério da Saúde aprovou a Política Nacional de Práticas Integrativas e Complementares, que inclui, dentre outras terapias, a",
    "options": [
      "(A) homeopatia, a fitoterapia e a cromoterapia.",
      "(B) homeopatia, a acupuntura e a apiterapia.",
      "(C) fitoterapia, o termalismo social e a crenoterapia.",
      "(D) acupuntura, o Reiki e a aromoterapia.",
      "(E) cristaloterapia, a terapia do som e a acupuntura."
    ],
    "correctAnswer": 2,
    "explanation": "A Política Nacional de Práticas Integrativas e Complementares (PNPIC, 2006) incluiu inicialmente medicina tradicional chinesa/acupuntura, homeopatia, plantas medicinais e fitoterapia, termalismo social/crenoterapia e medicina antroposófica. Em 2017 e 2018 foram acrescentadas outras práticas (arteterapia, ayurveda, meditação, reiki, aromaterapia, apiterapia, cromoterapia, bioenergética etc.), totalizando 29.\n\nA alternativa C reúne práticas da PNPIC original, sem nenhum item fora da política; a banca a considerou a correta.",
    "commentary": "Homeopatia, fitoterapia e cromoterapia (A): todas hoje fazem parte da PNPIC (a cromoterapia desde 2018), mas a banca considerou só a combinação da política original.\n\nHomeopatia, acupuntura e apiterapia (B): a apiterapia entrou em 2018; mesma observação.\n\nAcupuntura, reiki e aromaterapia (D): reiki (2017) e aromaterapia (2018) foram incorporadas depois.\n\nCristaloterapia e terapia do som (E): não integram a PNPIC.",
    "reference": "Ministério da Saúde — Política Nacional de Práticas Integrativas e Complementares no SUS (Portarias nº 971/2006, 849/2017 e 702/2018)",
    "tags": [
      "PNPIC",
      "práticas integrativas",
      "SUS"
    ],
    "alert": "Gabarito discutível: após as ampliações de 2017 e 2018, as práticas citadas em A, B e D também passaram a integrar a PNPIC; a banca considerou apenas a combinação da política original de 2006."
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
    "id": "famema2025-10",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "Paciente de 45 anos chega à unidade de saúde com quadro de hemiparesia direita e afasia, que teve início há 30 minutos. Ele não tem antecedentes prévios, assim como alergias. Considerando o diagnóstico de AVC, assinale a alternativa correta.",
    "options": [
      "Pacientes acima de 15 anos são elegíveis para realização de trombólise.",
      "Para se realizar a trombólise, é necessário um nível pressórico ≤ 185 mmHg x 110 mmHg.",
      "O acometimento está provavelmente relacionado à artéria cerebral média direita.",
      "Glicemia < 70 e > 250 mg/dL contraindica a realização da trombólise."
    ],
    "correctAnswer": 1,
    "explanation": "Hemiparesia direita com afasia há 30 minutos: AVC isquêmico no território da artéria cerebral média esquerda (hemisfério dominante), dentro da janela de trombólise (até 4,5 h).\n\nPara receber alteplase ou tenecteplase, a pressão arterial precisa estar ≤ 185 × 110 mmHg antes da infusão e ser mantida ≤ 180 × 105 mmHg nas 24 horas seguintes, pelo risco de transformação hemorrágica.",
    "commentary": "Acima de 15 anos (A): o critério de idade é ≥ 18 anos.\n\nArtéria cerebral média direita (C): a afasia indica lesão do hemisfério dominante (esquerdo na maioria) e a hemiparesia é contralateral; o território é a ACM esquerda.\n\nGlicemia < 70 e > 250 (D): glicemia < 50 mg/dL ou > 400 mg/dL é que precisa ser corrigida/considerada contraindicação, porque pode simular déficit focal.",
    "tip": "Trombólise no AVC: ≥ 18 anos, até 4,5 h, PA ≤ 185 × 110 antes e ≤ 180 × 105 depois, glicemia entre 50 e 400 mg/dL, TC sem sangramento.",
    "reference": "Powers WJ et al. 2019 AHA/ASA Guidelines for the Early Management of Acute Ischemic Stroke. Stroke, 2019. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas – Trombólise no AVC isquêmico agudo.",
    "tags": [
      "AVC isquêmico",
      "trombólise",
      "pressão arterial"
    ]
  },
  {
    "id": "famerp2025-4",
    "topography": "6.1",
    "topic": "Pseudogota",
    "module": "Clínica Médica",
    "text": "Paciente de 50 anos, gênero masculino, com histórico de hipertensão e doença renal crônica é admitido por quadro de dor intensa e edema em joelho direito com início há 2 dias. Realizada artrocentese com líquido sinovial revelando cristais birrefringentes positivos sob microscopia de luz polarizada.\n\nQual é o diagnóstico mais provável?",
    "options": [
      "Gota",
      "Pseudogota",
      "Artrite séptica",
      "Artrite reumatoide"
    ],
    "correctAnswer": 1,
    "explanation": "Monoartrite aguda de joelho com cristais de birrefringência POSITIVA à luz polarizada: cristais de pirofosfato de cálcio diidratado (romboides, fracamente positivos), que definem a artropatia por pirofosfato — pseudogota. O joelho é a articulação mais acometida.",
    "commentary": "Gota (A): cristais de urato monossódico, em forma de agulha, com birrefringência NEGATIVA forte.\n\nArtrite séptica (C): o diagnóstico é por celularidade elevada (em geral > 50.000/mm³ com neutrófilos), Gram e cultura; cristais não definem infecção, embora possam coexistir.\n\nArtrite reumatoide (D): poliartrite crônica, simétrica, de pequenas articulações; não há cristais no líquido sinovial.",
    "tip": "Pirofosfato: Positivo, Pseudogota, romboide. Urato: negativo, agulha.",
    "reference": "Rosenthal AK, Ryan LM. Calcium Pyrophosphate Deposition Disease. N Engl J Med, 2016. Sociedade Brasileira de Reumatologia — Artropatias microcristalinas.",
    "tags": [
      "pseudogota",
      "pirofosfato de cálcio",
      "líquido sinovial",
      "monoartrite"
    ]
  },
  {
    "id": "amp2026-1",
    "topography": "1.2",
    "topic": "Conjuntivite",
    "module": "Pediatria",
    "text": "Menina de 4 anos apresenta há três dias conjuntivite unilateral à esquerda, com edema e hiperemia, mas indolor e sem secreção. Também apresenta linfadenopatia pré-auricular ipsilateral. Nega febre ou sintomas respiratórios. Não fez viagem recente, tem gato e cachorro em casa; nega casos semelhantes na família. Qual o diagnóstico mais provável?",
    "options": [
      "Glaucoma.",
      "Conjuntivite por adenovírus.",
      "Conjuntivite por Epstein-Barr.",
      "Ceratoconjuntivite por esporotricose.",
      "Síndrome oculoglandular de Parinaud."
    ],
    "correctAnswer": 4,
    "explanation": "Conjuntivite unilateral, indolor e sem secreção, com linfadenopatia pré-auricular do mesmo lado, em criança sem febre e que convive com gato: síndrome oculoglandular de Parinaud, forma atípica da doença da arranhadura do gato (Bartonella henselae). A bactéria é inoculada na conjuntiva (por mãos contaminadas ou lambedura) e forma um granuloma conjuntival com linfonodo satélite.",
    "commentary": "Glaucoma (A): olho vermelho com dor, baixa visual e, no congênito, fotofobia e córnea aumentada; não causa adenopatia.\n\nAdenovírus (B): costuma ser bilateral (ou se tornar), com secreção aquosa abundante, sintomas respiratórios e contactantes doentes.\n\nEpstein-Barr (C): a conjuntivite acompanha o quadro de mononucleose (febre, faringite, adenomegalia generalizada).\n\nEsporotricose ocular (D): rara, também pode dar quadro oculoglandular, mas o contato com gatos e o quadro clássico apontam para Bartonella; não há lesão nodular ou ulcerada descrita.",
    "reference": "Nelson Textbook of Pediatrics — Doença da arranhadura do gato / SBP",
    "tags": [
      "síndrome oculoglandular de Parinaud",
      "doença da arranhadura do gato",
      "bartonelose",
      "conjuntivite"
    ],
    "tip": "Conjuntivite unilateral + linfonodo pré-auricular + gato = Parinaud (Bartonella)."
  },
  {
    "id": "amrigs2025-96",
    "module": "Saúde Coletiva",
    "text": "Um paciente é suspeito de ter uma infecção bacteriana grave. Dois testes rápidos, aplicados em paralelo, mostraram-se contraditórios: o primeiro deu positivo, e o segundo deu negativo. Como interpretar esse resultado?",
    "options": [
      "O paciente deve ser considerado negativo, pois um dos testes foi negativo.",
      "O paciente deve ser considerado positivo, já que apenas um resultado positivo é necessário em testes em paralelo.",
      "O paciente deve ser retestado com um terceiro teste para maior certeza.",
      "O paciente está livre de infecção, já que não há concordância entre os testes."
    ],
    "correctAnswer": 1,
    "explanation": "Em testes em paralelo, basta um resultado positivo para considerar o paciente positivo. A estratégia aumenta a sensibilidade (perde menos doentes) à custa de especificidade — adequada quando não se pode deixar passar uma doença grave, como infecção bacteriana grave.",
    "commentary": "Considerar negativo (A): descreve a lógica dos testes em série, em que todos precisam ser positivos.\n\nTerceiro teste (C): não é a regra de interpretação dos testes em paralelo.\n\nLivre de infecção por discordância (D): discordância não exclui doença; em paralelo, um positivo basta.",
    "reference": "Fletcher — Epidemiologia Clínica: elementos essenciais",
    "tags": [
      "testes em paralelo",
      "testes diagnósticos",
      "sensibilidade",
      "especificidade"
    ],
    "tip": "Paralelo: ↑ sensibilidade (um positivo basta). Série: ↑ especificidade (todos positivos)."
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
    "id": "enare2025-75",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante com 28 semanas tem o diagnóstico de infecção por parvovírus B19.\n\nA melhor maneira de avaliar a principal complicação fetal nesse caso é:",
    "options": [
      "realização do doppler da artéria cerebral média",
      "avaliação ultrassonográfica da movimentação fetal",
      "pesquisa de células fetais livres no sangue materno",
      "medida menor do fundo uterino ao exame clínico",
      "realização do teste de Coombs direto no sangue materno"
    ],
    "correctAnswer": 0,
    "explanation": "O parvovírus B19 infecta precursores eritroides fetais e pode causar anemia fetal grave e hidropisia não imune. A melhor forma de rastrear anemia fetal é o Doppler da artéria cerebral média, medindo o pico de velocidade sistólica (PVS > 1,5 MoM indica anemia moderada a grave). As gestantes infectadas devem ser acompanhadas com Doppler seriado (semanal ou quinzenal) por 8 a 12 semanas; anemia grave é tratada com transfusão intrauterina.",
    "commentary": "Movimentação fetal (B): não detecta anemia de forma precoce ou confiável.\n\nCélulas fetais no sangue materno (C): não avaliam o grau de anemia fetal.\n\nAltura uterina reduzida (D): a hidropisia cursaria com polidrâmnio e altura aumentada; é um sinal tardio e inespecífico.\n\nCoombs direto materno (E): avalia anticorpos aderidos às hemácias maternas; a anemia do parvovírus não é imune.\n\nGabarito oficial do ENARE 2025.",
    "reference": "Zugaib Obstetrícia, 5ª ed.; SMFM Consult Series – Parvovirus B19 in pregnancy",
    "tags": [
      "parvovírus B19",
      "anemia fetal",
      "dopplervelocimetria",
      "hidropisia fetal",
      "medicina fetal"
    ],
    "tip": "Anemia fetal (aloimunização, parvovírus): Doppler da ACM."
  },
  {
    "id": "fubog2025-89",
    "module": "Saúde Coletiva",
    "text": "Paciente, 45 anos, portador de HIV, é acompanhado por Unidade Básica de Saúde (UBS), relata que não contou à família, pois “não quer preocupar ninguém”. Tempos depois, o agente de saúde comunica que ele está internado por pneumonia em um hospital de referência. A mãe comparece à UBS solicitando uma cópia do prontuário, pois deseja levá-lo ao hospital para que a equipe conheça os antecedentes pessoais do paciente. A conduta apropriada para o caso é:",
    "options": [
      "Não fornecer uma cópia do prontuário, salvo em caso de óbito do paciente",
      "Fornecer uma cópia do prontuário se houver solicitação do hospital",
      "Não fornecer uma cópia do prontuário sem autorização do paciente",
      "Fornecer uma cópia do prontuário desde que a mãe tenha uma procuração"
    ],
    "correctAnswer": 2,
    "explanation": "O prontuário pertence ao paciente, e as informações nele contidas são protegidas pelo sigilo médico. Cópia só pode ser fornecida ao próprio paciente, a quem ele autorizar por escrito, por ordem judicial ou ao médico para a própria defesa. A mãe de um paciente adulto e capaz não tem direito de acesso sem autorização dele — ainda mais tratando-se de diagnóstico de HIV que o paciente quis manter em sigilo. Se o hospital precisar das informações, a comunicação deve ocorrer entre os serviços/médicos, para fins assistenciais.",
    "commentary": "Fornecer apenas em caso de óbito (A): mesmo após o óbito o sigilo permanece; o acesso de familiares segue regras específicas.\n\nFornecer se o hospital solicitar (B): a troca de informações clínicas entre médicos para assistência é possível, mas não por meio da entrega da cópia à mãe.\n\nCom procuração (D): uma procuração do paciente equivaleria a autorização, mas a alternativa não reflete a conduta correta neste caso, em que o paciente quis manter sigilo.",
    "reference": "Código de Ética Médica (Resolução CFM nº 2.217/2018), arts. 73, 85 e 89; Parecer CFM sobre acesso a prontuário",
    "tags": [
      "sigilo médico",
      "prontuário",
      "HIV",
      "ética médica"
    ],
    "tip": "Prontuário de adulto capaz: cópia só com autorização dele (ou ordem judicial)."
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
    "id": "hcpa2026-17",
    "module": "Pediatria",
    "text": "Assinale a alternativa que preenche, correta e respectivamente, as lacunas do parágrafo abaixo.\n\nInfecção do trato urinário (ITU) é a.......... infecção bacteriana mais prevalente em Pediatria. Entre as crianças com menos de 7 anos, acomete proporcionalmente mais........... Das manifestações clínicas relatadas, a piúria apresenta maior probabilidade de ocorrência quando a ITU tem como agente etiológico............",
    "options": [
      "primeira - meninas - Klebsiella sp",
      "primeira - meninos - Escherichia coli",
      "segunda - meninas - Escherichia coli",
      "segunda - meninos - Klebsiella sp"
    ],
    "correctAnswer": 2,
    "explanation": "A infecção do trato urinário é a segunda infecção bacteriana mais frequente em pediatria (após a otite média aguda). Após o primeiro ano de vida e em menores de 7 anos, acomete mais meninas. A Escherichia coli é o principal agente (80–90%), e a piúria é mais frequente nas infecções por E. coli do que por outros agentes (como Klebsiella, Enterococcus, Pseudomonas).",
    "commentary": "Primeira (A e B): a OMA é mais frequente.\n\nMeninos (B e D): meninos predominam apenas nos primeiros meses de vida.\n\nKlebsiella (A e D): a piúria é mais associada à E. coli.",
    "reference": "Sociedade Brasileira de Pediatria – Infecção do trato urinário (2021)",
    "tags": [
      "infecção do trato urinário",
      "E. coli",
      "nefrologia pediátrica"
    ],
    "tip": "ITU: segunda infecção bacteriana da infância; E. coli; mais em meninas após 1 ano."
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
    "id": "hosbos2026-2",
    "module": "Cirurgia",
    "text": "Mulher de 75 anos apresenta há alguns meses dor epigástrica, plenitude pós-prandial e náuseas. Endoscopia digestiva alta mostra úlcera gástrica de 2,5 cm em pequena curvatura, bordas elevadas e friáveis. Biópsia revelou adenocarcinoma gástrico. Estadiamento inicial com TC mostra tumor restrito à parede gástrica, sem linfonodomegalias ou metástases.\n\nEm relação ao tratamento mais indicado, assinale a alternativa correta.",
    "options": [
      "(A) Gastrectomia parcial com linfadenectomia.",
      "(B) Quimioterapia exclusiva.",
      "(C) Radioterapia adjuvante isolada.",
      "(D) Ressecção endoscópica da mucosa.",
      "(E) Gastrectomia total sem linfadenectomia."
    ],
    "correctAnswer": 0,
    "explanation": "Adenocarcinoma gástrico ulcerado de 2,5 cm na pequena curvatura, restrito à parede, sem linfonodos ou metástases. Por ser ulcerado e maior que 2 cm, não preenche critérios de ressecção endoscópica. O tratamento é cirúrgico com intenção curativa: gastrectomia (parcial, se distal) com linfadenectomia D2.",
    "commentary": "Quimioterapia exclusiva (B): reservada a doença irressecável ou metastática.\n\nRadioterapia adjuvante isolada (C): não é tratamento primário do câncer gástrico.\n\nRessecção endoscópica (D): só para câncer precoce bem selecionado (intramucoso, não ulcerado, geralmente ≤ 2 cm, diferenciado).\n\nGastrectomia total sem linfadenectomia (E): a linfadenectomia faz parte da cirurgia oncológica.",
    "reference": "Japanese Gastric Cancer Treatment Guidelines 2021 / NCCN Guidelines — Gastric Cancer",
    "tags": [
      "cirurgia oncológica",
      "câncer gástrico",
      "gastrectomia",
      "linfadenectomia D2"
    ]
  },
  {
    "id": "hob2025-83",
    "module": "Saúde Coletiva",
    "text": "A definição CORRETA de “imunogenicidade” no contexto da epidemiologia é:",
    "options": [
      "(A) Imunogenicidade é a capacidade do agente de penetrar, se desenvolver e/ou se multiplicar em um hospedeiro.",
      "(B) Imunogenicidade é a capacidade do agente de produzir sintomas e sinais (doença).",
      "(C) Imunogenicidade é a capacidade do agente de produzir efeitos graves ou fatais.",
      "(D) Imunogenicidade é a capacidade do agente de, após a infecção, induzir a imunidade no hospedeiro."
    ],
    "correctAnswer": 3,
    "explanation": "Imunogenicidade é a capacidade do agente de induzir resposta imune (imunidade) no hospedeiro após a infecção.",
    "commentary": "Penetrar e multiplicar-se (A): é a infectividade.\n\nProduzir doença (B): é a patogenicidade.\n\nProduzir efeitos graves ou fatais (C): é a virulência.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "características dos agentes",
      "imunogenicidade"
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
    "id": "habm2026-30",
    "module": "Cirurgia",
    "text": "A síndrome de teleangiectasia dos lábios, da língua e da mucosa bucal, associada a sangramento gastrointestinal é:",
    "options": [
      "(A) Moléstia de von Hippel-Lindau",
      "(B) Síndrome de Mallory-Weiss",
      "(C) Escorbuto",
      "(D) Moléstia de Rendu-Osler-Weber"
    ],
    "correctAnswer": 3,
    "explanation": "Telangiectasias em lábios, língua e mucosa oral, com sangramento digestivo (e epistaxes) recorrente: telangiectasia hemorrágica hereditária (doença de Rendu-Osler-Weber), autossômica dominante, com malformações arteriovenosas viscerais.",
    "commentary": "Von Hippel-Lindau (A): hemangioblastomas, carcinoma renal e feocromocitoma.\n\nMallory-Weiss (B): laceração da junção esofagogástrica após vômitos.\n\nEscorbuto (C): sangramento gengival e petéquias perifoliculares por falta de vitamina C, sem telangiectasias.",
    "reference": "Critérios de Curaçao / Harrison — Medicina Interna",
    "tags": [
      "gastroenterologia",
      "telangiectasia hemorrágica hereditária",
      "hemorragia digestiva"
    ]
  },
  {
    "id": "huse2026-99",
    "module": "Ginecologia e Obstetrícia",
    "text": "São fatores de risco para placenta prévia, exceto:",
    "options": [
      "(A) Número de cesáreas prévias.",
      "(B) Multiparidade.",
      "(C) Idade materna avançada.",
      "(D) Gestações múltiplas.",
      "(E) Etilismo."
    ],
    "correctAnswer": 4,
    "explanation": "Fatores de risco para placenta prévia: cesáreas e cirurgias uterinas prévias, multiparidade, idade materna avançada, gestação múltipla, tabagismo, curetagens e reprodução assistida. O etilismo não é fator de risco reconhecido.",
    "commentary": "Cesáreas prévias (A), multiparidade (B), idade materna avançada (C) e gestação múltipla (D): são fatores de risco.",
    "reference": "FEBRASGO — Placenta prévia / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "placenta prévia",
      "fatores de risco"
    ]
  },
  {
    "id": "icci2026-1",
    "module": "Saúde Coletiva",
    "text": "Sobre a saúde durante o Brasil colônia, é correto afirmar que os primeiros hospitais foram",
    "options": [
      "os hospitais reais lusitanos.",
      "as Santas Casas de Misericórdia.",
      "as clínicas privadas de médicos formados na Europa.",
      "os hospitais de campanha estabelecidos durante guerras."
    ],
    "correctAnswer": 1,
    "explanation": "Os primeiros hospitais do Brasil colonial foram as Santas Casas de Misericórdia, instituições filantrópicas ligadas à Igreja e às irmandades. A primeira foi fundada em Santos, por Brás Cubas, em 1543. Elas prestavam assistência caritativa aos pobres e desvalidos, numa época sem política pública de saúde.",
    "commentary": "Hospitais reais lusitanos (A): existiram hospitais militares, mas não foram os primeiros nem os principais.\n\nClínicas privadas de médicos europeus (C): os médicos formados eram raríssimos na colônia.\n\nHospitais de campanha (D): não foram a origem da assistência hospitalar.",
    "tip": "Primeiro hospital do Brasil: Santa Casa de Santos (1543).",
    "reference": "Polignano MV. História das políticas de saúde no Brasil: uma pequena revisão. Paim JS. O que é o SUS, 2009.",
    "tags": [
      "história da saúde pública",
      "santas casas de misericórdia",
      "brasil colônia",
      "saúde coletiva"
    ]
  },
  {
    "id": "idor2026-39",
    "module": "Pediatria",
    "text": "O diagnóstico de febre reumática, uma importante complicação da infecção da cavidade oral por estreptococos beta-hemolíticos do grupo A, é baseado nos critérios de Jones, os quais são divididos em critérios maiores e menores.\n\nDentre as opções abaixo, aquela que representa um critério menor para o diagnóstico de febre reumática é:",
    "options": [
      "Cardite reumática.",
      "Eritema marginado.",
      "Nódulos subcutâneos.",
      "Nível sérico de PCR acima de 3,0 mg/dL."
    ],
    "correctAnswer": 3,
    "explanation": "Pelos critérios de Jones revisados (AHA 2015), os critérios menores incluem febre, artralgia (em população de baixo risco), VHS ≥ 60 mm na 1ª hora e/ou PCR ≥ 3,0 mg/dL, e PR prolongado no ECG (se não houver cardite como critério maior). Os maiores são cardite, artrite, coreia, eritema marginado e nódulos subcutâneos.",
    "commentary": "Cardite (A), eritema marginado (B) e nódulos subcutâneos (C): são critérios maiores de Jones.",
    "reference": "Gewitz et al. – Revision of the Jones Criteria (AHA, Circulation 2015); SBC – Diretrizes Brasileiras para o Diagnóstico, Tratamento e Prevenção da Febre Reumática (2009)",
    "tags": [
      "febre reumática",
      "critérios de Jones",
      "cardiologia pediátrica",
      "pediatria"
    ],
    "tip": "Menores: febre, artralgia, VHS/PCR altos, PR longo."
  },
  {
    "id": "ipsemg2025-50",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 12 semanas apresenta sorologia positiva para toxoplasmose. Qual é o próximo passo mais indicado para avaliar a infecção fetal?",
    "options": [
      "Realizar amniocentese para análise do líquido amniótico.",
      "Iniciar tratamento antibiótico profilático.",
      "Suspender qualquer intervenção.",
      "Repetir a sorologia no terceiro trimestre."
    ],
    "correctAnswer": 1,
    "explanation": "Diante de suspeita de toxoplasmose aguda na gestação (IgM e IgG positivas, avidez baixa ou indisponível), inicia-se espiramicina para reduzir a transmissão vertical, enquanto se investiga a infecção fetal (PCR no líquido amniótico após 18 semanas). A banca considerou o início do tratamento 'profilático' (espiramicina) como próximo passo. Na prática, antes de 16 semanas, o ideal é fazer avidez de IgG na mesma amostra: alta avidez indica infecção antiga e dispensa tratamento.",
    "commentary": "Amniocentese (A): só tem boa sensibilidade após 18 semanas e 4 semanas após a infecção; com 12 semanas, não é o próximo passo.\n\nSuspender intervenções (C): pode haver infecção aguda com risco fetal.\n\nRepetir no 3º trimestre (D): atraso inaceitável diante de possível infecção aguda.",
    "reference": "Ministério da Saúde – Protocolo de Notificação e Investigação: Toxoplasmose Gestacional e Congênita (2018)",
    "tags": [
      "toxoplasmose na gestação",
      "espiramicina",
      "pré-natal",
      "obstetrícia"
    ],
    "tip": "Toxo aguda na gestação: espiramicina; PCR no líquido após 18 semanas."
  },
  {
    "id": "iscmsp2025-54",
    "module": "Pediatria",
    "text": "Menina de 12 anos é levada ao pronto-socorro por seus pais após apresentar vômitos frequentes, dor abdominal, respiração rápida e hálito com odor frutado nas últimas 24 horas. Ela tem histórico recente de perda de peso significativa, poliúria e polidipsia. Na chegada, encontra-se letárgica, com respiração de Kussmaul, glicemia capilar: 450 mg/dL, pH arterial: 7,1 e cetonas urinárias positivas. Na fisiopatologia dessa condição, encontra-se:",
    "options": [
      "Aumento da utilização periférica de glicose.",
      "Resistência periférica à insulina, causando hiperglicemia moderada sem cetonemia.",
      "Glicogenólise hepática aumentada.",
      "Hipersecreção de cortisol e catecolaminas.",
      "Hipoinsulinemia, resultando em lipólise descontrolada."
    ],
    "correctAnswer": 4,
    "explanation": "Cetoacidose diabética (glicemia 450, pH 7,1, cetonúria, Kussmaul, hálito cetônico) em adolescente com poliúria, polidipsia e emagrecimento — abertura de DM tipo 1. O mecanismo central é a deficiência absoluta de insulina, associada ao excesso de hormônios contrarreguladores: a lipólise descontrolada libera ácidos graxos que o fígado converte em corpos cetônicos.",
    "commentary": "Aumento da utilização periférica de glicose (A): é o contrário — sem insulina, a captação periférica cai.\n\nResistência periférica com hiperglicemia sem cetonemia (B): descreve o estado hiperglicêmico hiperosmolar do DM2.\n\nGlicogenólise aumentada (C): ocorre, mas não é o mecanismo que explica a cetoacidose.\n\nHipersecreção de cortisol e catecolaminas (D): os contrarreguladores contribuem, mas o evento primário é a falta de insulina.",
    "reference": "Sociedade Brasileira de Diabetes – Diretriz 2024: Cetoacidose diabética em crianças e adolescentes; ISPAD Clinical Practice Consensus Guidelines 2022",
    "tags": [
      "cetoacidose diabética",
      "diabetes mellitus tipo 1",
      "pediatria"
    ],
    "tip": "CAD = falta de insulina → lipólise → cetonas."
  }
];
