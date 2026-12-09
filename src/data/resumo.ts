// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5694;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 1100,
  "Clínica Médica": 1210,
  "Cirurgia": 1065,
  "Ginecologia e Obstetrícia": 1117,
  "Saúde Coletiva": 1034,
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
    "label": "MACKENZIE 2026",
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
    "key": "MACKENZIE",
    "label": "MACKENZIE",
    "kind": "Residência",
    "years": "2026",
    "count": 100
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
  "Saúde Coletiva|ISCMSP": 39,
  "Clínica Médica|MACKENZIE": 25,
  "Cirurgia|MACKENZIE": 20,
  "Pediatria|MACKENZIE": 20,
  "Ginecologia e Obstetrícia|MACKENZIE": 21,
  "Saúde Coletiva|MACKENZIE": 14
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
    "id": "tp2023-28",
    "topography": "13",
    "topic": "Dependência química",
    "module": "Clínica Médica",
    "text": "JM está em situação de rua e na primeira vez em que experimentou cocaína teve uma sensação de intensa euforia, bem-estar, desinibição, perda de apetite e aumento da energia e libido; porém, com o uso prolongado da droga, passou a ter que usar cada vez mais a cocaína para obter esses mesmos efeitos. O nome que corresponde a esse efeito causado pelo consumo prolongado de drogas é:",
    "options": [
      "(A) Abuso",
      "(B) Abstinência",
      "(C) Tolerância",
      "(D) Overdose"
    ],
    "correctAnswer": 2,
    "explanation": "Precisar de doses cada vez maiores para obter o mesmo efeito, ou ter efeito menor com a mesma dose, é a definição de tolerância. Ela surge com o uso repetido, por adaptação do organismo à substância (mudanças nos receptores, na neurotransmissão e no metabolismo).\n\nA tolerância é um dos critérios do transtorno por uso de substâncias e costuma andar junto com a abstinência e a perda de controle sobre o consumo, por isso é peça central na evolução para a dependência.",
    "commentary": "Abuso (A): designa um padrão de uso que traz prejuízos (sociais, legais, de saúde), não a necessidade de aumentar a dose; o DSM-5 substituiu abuso e dependência por transtorno por uso de substâncias.\n\nAbstinência (B): são os sintomas que surgem ao parar ou reduzir o uso; na cocaína, disforia, cansaço, sonolência, aumento do apetite e fissura.\n\nOverdose (D): é a intoxicação grave por dose excessiva, com risco de arritmia, infarto, convulsão e hipertermia.",
    "tip": "Mais droga para o mesmo efeito = tolerância. Sintomas ao parar = abstinência.",
    "reference": "DIEHL, A.; CORDEIRO, D. C.; LARANJEIRA, R. (Orgs.). Dependência química: prevenção, tratamento e políticas públicas. 2. ed. Porto Alegre: Artmed, 2018. 554 p.",
    "tags": [
      "psiquiatria"
    ]
  },
  {
    "id": "tp2022-61",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Paciente de 25 anos, masculino, será submetido a correção de hérnia inguinal direita por via convencional - inguinotomia. Visando a ligadura dos vasos superficiais do subcutâneo, o fechamento da aponeurose e o fechamento da pele, quais seriam os fios utilizados, respectivamente?",
    "options": [
      "(A) Algodão, PDS (polidioxanona), monocryl (poliglecaprona 25).",
      "(B) Vicryl (poliglactina 370), nylon, monocryl (poliglecaprona 25).",
      "(C) PDS (polidioxanona), monocryl (poligecaprina 25), algodão.",
      "(D) Catgut, monocryl (poliglecaprona 25), nylon."
    ],
    "correctAnswer": 0,
    "explanation": "Algodão para vasos superficiais, PDS (fio de longa absorção) para aponeurose e Monocryl para sutura intradérmica na pele.",
    "commentary": "Para ligaduras superficiais, o algodão é tradicional. A aponeurose exige um fio que suporte tração por tempo prolongado (PDS). Na pele, o monocryl evita cicatrizes exageradas.",
    "reference": "Sabiston - Tratado de Cirurgia - 18ª Ed.",
    "tags": [
      "cirurgia geral",
      "suturas"
    ]
  },
  {
    "id": "tp2023-88",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "26 anos, secundigesta com 1 abortamento anterior há 3 anos, portadora do vírus HIV, em uso regular de tenofovir, lamivudina e dolutegravir. Apresenta carga viral menor que 1000 cópias/mL com 36 semanas, tendo indicação de zidovudina intravenosa até o clampeamento do cordão. Apresentação cefálica. A conduta em relação ao parto é:",
    "options": [
      "(A) Interromper por cesárea com 39 semanas.",
      "(B) Induzir com ocitocina na 37ª semana.",
      "(C) Aguardar pelo parto vaginal.",
      "(D) Iniciar prostaglandina via vaginal com 37 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "Pelo protocolo do Ministério da Saúde para prevenção da transmissão vertical do HIV, a via de parto é decidida pela carga viral medida a partir de 34 semanas. Quando ela está inferior a 1.000 cópias/mL, a cesariana eletiva não reduz de forma relevante a transmissão, e a via de parto segue a indicação obstétrica.\n\nEsta gestante usa a terapia antirretroviral corretamente, tem carga viral inferior a 1.000 cópias/mL com 36 semanas e feto cefálico, então o correto é aguardar o trabalho de parto espontâneo e o parto vaginal. A cesariana nas mulheres vivendo com HIV tem mais complicações pós-operatórias e só é eletiva quando a carga viral é igual ou maior que 1.000 cópias/mL ou desconhecida.",
    "commentary": "Cesárea com 39 semanas (A): a cesariana eletiva por HIV fica para carga viral igual ou maior que 1.000 cópias/mL ou desconhecida após 34 semanas (nesse caso, programada com 38 semanas), não para esta paciente.\n\nIndução com ocitocina na 37ª semana (B): não há indicação obstétrica para antecipar o parto; o HIV controlado não justifica indução.\n\nProstaglandina vaginal com 37 semanas (D): da mesma forma, não há motivo para preparar o colo e induzir; o caminho é esperar o trabalho de parto espontâneo.",
    "tip": "HIV na gestação: carga viral abaixo de 1.000 após 34 semanas = parto vaginal; acima ou desconhecida = cesárea eletiva.",
    "reference": "Ministério da saúde. Protocolo clínico e diretrizes terapêuticas para prevenção da transmissão vertical de hiv, sífilis e hepatites virais. Página 108. 2022. Disponível em https://bvsms.saude.gov.br/bvs/publicacoes/protocolo_clinico_hiv_sifilis_hepatites.pdf",
    "tags": [
      "obstetrícia",
      "infecções"
    ]
  },
  {
    "id": "tp2024-116",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Sobre o Método Clínico Centrado na Pessoa (MCCP), é correto afirmar:",
    "options": [
      "O componente \"Sendo Realista\" foca apenas nos recursos financeiros do paciente.",
      "O acrônimo SIFE refere-se à anamnese técnica por sistemas.",
      "Deve-se seguir rigidamente a ordem dos quatro componentes em todas as consultas.",
      "O primeiro componente foca em entender a experiência da doença para o indivíduo (ideias, sentimentos, expectativas)."
    ],
    "correctAnswer": 3,
    "explanation": "O Método Clínico Centrado na Pessoa organiza a consulta em quatro componentes: explorar a saúde, a doença e a experiência de adoecer; entender a pessoa como um todo (história de vida, família, contexto); elaborar um plano conjunto de manejo; e intensificar a relação médico-pessoa.\n\nO primeiro componente vai além do diagnóstico biomédico: busca saber como a pessoa vive aquele problema. Para isso usa-se o acrônimo SIFE — Sentimentos, Ideias, Funcionalidade (o impacto no dia a dia) e Expectativas em relação à consulta. É essa compreensão que permite chegar a um plano que a pessoa aceite e consiga seguir.",
    "commentary": "Sendo realista restrito ao dinheiro do paciente (A): a ideia de ser realista diz respeito ao uso sensato do tempo, dos recursos do serviço e da equipe e das próprias habilidades do médico, e não só às finanças da pessoa.\n\nSIFE como anamnese por sistemas (B): o SIFE explora a experiência subjetiva da doença (sentimentos, ideias, funcionalidade e expectativas); o interrogatório sobre os diversos aparelhos é outra ferramenta.\n\nOrdem rígida dos componentes (C): os componentes se entrelaçam e são retomados conforme a conversa e o vínculo evoluem; não existe sequência obrigatória em cada consulta.",
    "tip": "MCCP, 1º componente = SIFE: Sentimentos, Ideias, Funcionalidade e Expectativas do paciente sobre a doença.",
    "reference": "Consulta centrada na pessoa, José Mauro Ceratti Lopes; Lêda Chaves Dias, Tratado de Medicina de Família e Comunidade, Capítulo 15, 2ª edição, Gustavo Gusso, 2019. Método clínico centrado na pessoa, Marcelo Garcia Kolling, Medicina Ambulatorial – Condutas de Atenção Primária baseadas em Evidências, Cap 11, 5ª edição, Artmed, 2022",
    "tags": [
      "MCCP",
      "relação médico-paciente",
      "APS"
    ]
  },
  {
    "id": "tp2022-19",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Ciências Básicas",
    "text": "Homem de 55 anos, em situação de rua e etilista, foi internado devido a pneumonia multilobar grave. Desenvolveu quadro de insuficiência respiratória grave. Foi solicitada uma baciloscopia de escarro, que revelou bastonetes gram-negativos encapsulados. O organismo é fermentador de lactose em ágar de MacConkey e é muito mucoide. O agente etiológico mais provável é:",
    "options": [
      "(A) Nocardia abscessos",
      "(B) Clostridium difficile",
      "(C) Streptococcus pneumoniae",
      "(D) Klebsiella pneumoniae"
    ],
    "correctAnswer": 3,
    "explanation": "Klebsiella pneumoniae é um bacilo Gram-negativo encapsulado, fermentador de lactose, associado a pneumonias graves em etilistas.",
    "commentary": "A Klebsiella pneumoniae (família Enterobacteriaceae) é um bastonete Gram-negativo, lactose positivo e apresenta uma cápsula proeminente que resulta em colônias muito mucoides. O S. pneumoniae é Gram-positivo. Clostridium é anaeróbio.",
    "reference": "TRABULSI, L. R.; ALTERTHUM, F. (Ed.). Microbiologia. 5. ed. São Paulo: Atheneu, 2010.",
    "tags": [
      "microbiologia",
      "pneumologia",
      "infectologia"
    ]
  },
  {
    "id": "enamed-2026-3",
    "topography": "14",
    "topic": "Emergências obstétricas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 32 semanas é socorrida por equipe de atendimento pré-hospitalar após sofrer acidente automobilístico. A paciente está conversando. Apresenta: escala de Glasgow 12; FC 108 bpm; PA 90 x 60 mmHg. É imobilizada em prancha rígida com colar cervical.\n\nQual é a conduta indicada para otimizar o retorno venoso materno, durante o transporte, sem risco de comprometer a estabilização da coluna vertebral da paciente?",
    "options": [
      "(A) Colocá-la em posição de Trendelemburg.",
      "(B) Imobilizá-la na prancha em decúbito lateral esquerdo.",
      "(C) Realizar o deslocamento manual do útero para a esquerda.",
      "(D) Elevar os membros inferiores."
    ],
    "correctAnswer": 2,
    "explanation": "A partir da 20ª semana, o útero gravídico em decúbito dorsal comprime a veia cava inferior, reduzindo o retorno venoso e o débito cardíaco (síndrome da hipotensão supina). A paciente está imobilizada em prancha com colar cervical e já tem PA limítrofe e taquicardia.\n\nO deslocamento manual do útero para a esquerda alivia a compressão aortocava sem mobilizar a coluna, preservando a imobilização. Se não houver quem faça o deslocamento manual, a alternativa é inclinar toda a prancha (15–30°) para a esquerda, mantendo o alinhamento.",
    "commentary": "Trendelemburg e elevação de membros não descomprimem a cava. Imobilizar em decúbito lateral esquerdo fora da prancha comprometeria a estabilização da coluna. (Gabarito preliminar do INEP.)",
    "reference": "ATLS 10ª edição — trauma na gestante",
    "tags": [
      "obstetrícia",
      "trauma",
      "atendimento pré-hospitalar"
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
    "id": "usprp2025-50",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Secundigesta (G2P0A1), 26 anos, com atraso menstrual de 18 semanas, inicia pré-natal hoje após teste de gravidez positivo. Nega doenças ou intercorrências até o momento. Exame físico geral sem alterações. A altura uterina é de 26cm. Fez ultrassonografia hoje, com achado de gestação gemelar dicoriônica, com idade gestacional de 24 semanas, achados fetais e anexiais normais.\n\nCom relação à profilaxia de pré-eclâmpsia, nesse caso, a alternativa correta é:",
    "options": [
      "(A) Iniciar ácido acetilsalicílico e cálcio.",
      "(B) Prescrever ácido acetilsalicílico.",
      "(C) Prescrever ácido acetilsalicílico e enoxaparina.",
      "(D) Não deve ser prescrita."
    ],
    "correctAnswer": 3,
    "explanation": "A gestação gemelar é fator de alto risco para pré-eclâmpsia e indicaria AAS em dose baixa (com cálcio se a ingesta for baixa). Mas o benefício do AAS depende do início precoce, idealmente entre 12 e 16 semanas, pois ele atua na placentação.\n\nA ultrassonografia, mais confiável que a DUM incerta, data a gestação em 24 semanas. Fora da janela recomendada pelas diretrizes brasileiras (até 16–20 semanas), o gabarito entende que não deve ser prescrito.",
    "commentary": "AAS e cálcio (A): seria a conduta se a gestação estivesse dentro da janela de início.\n\nAAS isolado (B): mesmo problema de época de início.\n\nAAS e enoxaparina (C): a enoxaparina não previne pré-eclâmpsia.",
    "reference": "Febrasgo/RBEHG — Prevenção da pré-eclâmpsia / ACOG Committee Opinion 743",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia",
      "ácido acetilsalicílico",
      "gestação gemelar"
    ],
    "alert": "Gabarito discutível: a ACOG admite iniciar o AAS até 28 semanas (idealmente antes de 16). O gabarito segue a janela das diretrizes brasileiras e considera que, com 24 semanas, não se deve prescrever."
  },
  {
    "id": "unimedpb2026-50",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Um pai leva sua filha de um ano para vacinação de rotina e menciona que ela apresenta fezes amolecidas há três dias. A criança é avaliada, recebe o imunizante, soro de hidratação oral e orientações alimentares. De acordo com os níveis clássicos de prevenção, o conjunto das ações realizadas corresponde a:",
    "options": [
      "Prevenção secundária e terciária.",
      "Prevenção primária e secundária.",
      "Apenas prevenção primária.",
      "Apenas prevenção terciária.",
      "Prevenção quaternária."
    ],
    "correctAnswer": 1,
    "explanation": "Pelos níveis de prevenção de Leavell e Clark:\n\n• A vacina é proteção específica antes da doença → prevenção primária.\n• Avaliar a diarreia já presente, prescrever soro de reidratação oral e orientar a alimentação é diagnóstico e tratamento precoce para evitar desidratação → prevenção secundária.\n\nPortanto, o atendimento envolveu prevenção primária e secundária.",
    "commentary": "Secundária e terciária (A): não houve reabilitação nem redução de sequelas (terciária), e a vacina é primária.\n\nApenas primária (C): o manejo da diarreia, que já existe, é secundário.\n\nApenas terciária (D): terciária é reabilitação após dano estabelecido.\n\nQuaternária (E): é evitar intervenções desnecessárias (iatrogenia); não descreve as ações realizadas.",
    "reference": "Leavell & Clark — Medicina Preventiva / Ministério da Saúde — Cadernos de Atenção Básica",
    "tags": [
      "saúde coletiva",
      "níveis de prevenção",
      "história natural da doença",
      "vacinação"
    ],
    "tip": "Vacina = primária. Tratar doença inicial = secundária. Reabilitar = terciária. Evitar excesso = quaternária."
  },
  {
    "id": "hpp2026-40",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Segundo a Associação Americana de Anestesiologia (ASA), uma paciente com 40 anos, diabética bem controlada com medicamentos e que tem exame físico e laboratorial normal no pré-operatório, pode ser classificada como:",
    "options": [
      "ASA I.",
      "ASA II.",
      "ASA III.",
      "ASA IV."
    ],
    "correctAnswer": 1,
    "explanation": "Na classificação ASA, o ASA II corresponde ao paciente com doença sistêmica leve, sem limitação funcional: hipertensão ou diabetes bem controlados, tabagismo, obesidade leve, gestação.\n\nA diabética bem controlada com exames normais é ASA II.",
    "commentary": "ASA I (A): paciente saudável, sem doença sistêmica.\n\nASA III (C): doença sistêmica grave com limitação funcional (diabetes ou hipertensão mal controlados, DPOC, obesidade mórbida, IAM há mais de 3 meses).\n\nASA IV (D): doença sistêmica grave que é ameaça constante à vida (IAM recente, insuficiência cardíaca descompensada, sepse).",
    "reference": "American Society of Anesthesiologists — ASA Physical Status Classification System (2020)",
    "tags": [
      "classificação ASA",
      "avaliação pré-operatória",
      "risco anestésico"
    ],
    "tip": "Doença sistêmica controlada = ASA II; com limitação = ASA III."
  },
  {
    "id": "famema2025-67",
    "topography": "1.2",
    "topic": "Retinopatia diabética",
    "module": "Clínica Médica",
    "text": "Assinale a alternativa correta sobre a retinopatia diabética.",
    "options": [
      "As avaliações de retina em diabéticos devem ser feitas a cada 10 anos.",
      "A progressão da retinopatia diabética tem pouca relação com a glicemia e a pressão arterial.",
      "Tem início súbito e evolução rápida.",
      "É uma das principais causas de cegueira irreversível no Brasil."
    ],
    "correctAnswer": 3,
    "explanation": "A retinopatia diabética é uma das principais causas de cegueira irreversível no Brasil e a principal em adultos em idade produtiva. A evolução é silenciosa: a visão costuma estar preservada até fases avançadas (edema macular, retinopatia proliferativa com hemorragia vítrea ou descolamento tracional).\n\nPor isso o rastreamento com fundo de olho é anual: no DM2 desde o diagnóstico e no DM1 após 5 anos de doença (ou na puberdade). Controle glicêmico e pressórico reduz a progressão.",
    "commentary": "Avaliação a cada 10 anos (A): o exame é anual (pode ser a cada 1–2 anos se exames seguidos normais).\n\nPouca relação com glicemia e PA (B): estudos como DCCT e UKPDS mostraram que o controle glicêmico e pressórico reduz o surgimento e a progressão.\n\nInício súbito e evolução rápida (C): a evolução é lenta e assintomática, ao longo de anos; daí a necessidade do rastreamento.",
    "tip": "Retinopatia diabética: silenciosa. Fundo de olho anual — DM2 desde o diagnóstico, DM1 após 5 anos.",
    "reference": "Sociedade Brasileira de Diabetes. Diretriz 2024 – Retinopatia diabética. Conselho Brasileiro de Oftalmologia. Diretrizes de retinopatia diabética.",
    "tags": [
      "retinopatia diabética",
      "rastreamento",
      "cegueira"
    ]
  },
  {
    "id": "famerp2026-2",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Nos Textos de História da Medicina do Trabalho, da lavra de autores brasileiros, é costume referir-se como \"Pai da Medicina do Trabalho\", inclusive quem padronizou a célebre pergunta ao trabalhador, que auxilia no diagnóstico das patologias relacionadas ao trabalho - \"qual é a sua profissão?\":",
    "options": [
      "Hipócrates",
      "Bernardino Ramazzini",
      "Sir Robert Backer",
      "Bernardo Bedrikow"
    ],
    "correctAnswer": 1,
    "explanation": "Bernardino Ramazzini (1633–1714), médico italiano, é o \"Pai da Medicina do Trabalho\". Em 1700 publicou De Morbis Artificum Diatriba (As doenças dos trabalhadores), descrevendo doenças de mais de 50 ocupações, e acrescentou à anamnese hipocrática a pergunta \"qual é a sua ocupação?\", base da investigação do nexo entre trabalho e doença.",
    "commentary": "Hipócrates (A): é o pai da medicina; descreveu a intoxicação por chumbo em mineiros, mas não sistematizou a medicina do trabalho.\n\nRobert Baker (C): foi um dos primeiros médicos inspetores de fábricas na Inglaterra, após o Factory Act de 1833.\n\nBernardo Bedrikow (D): médico brasileiro, pioneiro da medicina do trabalho no país, mas não é o \"pai\" da especialidade.",
    "tip": "Ramazzini, 1700, De Morbis Artificum: \"qual é a sua ocupação?\".",
    "reference": "Ramazzini B. As doenças dos trabalhadores (De Morbis Artificum Diatriba). Trad. Fundacentro, 4ª ed., 2016. Mendes R. Patologia do Trabalho, 3ª ed.",
    "tags": [
      "história da medicina do trabalho",
      "pai da medicina do trabalho",
      "saúde do trabalhador"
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
    "id": "cerman2026-61",
    "module": "Pediatria",
    "text": "Você é o pediatra da rotina na UTI e a enfermeira vem avisar sobre recém-nascido de 30 horas de vida que nasceu prematuro de 36 semanas, AIG, portador de Síndrome de Down. No pré-natal, mãe teve história de polidrâmnio. RN ainda não evacuou e somente eliminou pouca quantidade de mecônio ao toque retal. Vômitos biliosos e desidratado. Exame físico sem outras alterações. RX simples de abdome evidencia o sinal da dupla bolha. Este quadro indica:",
    "options": [
      "(A) Má rotação de intestino médio.",
      "(B) Invaginação intestinal.",
      "(C) Atresia duodenal.",
      "(D) Doença de Hirschsprung."
    ],
    "correctAnswer": 2,
    "explanation": "Recém-nascido com síndrome de Down, polidrâmnio no pré-natal, vômitos biliosos nas primeiras horas, pouca eliminação de mecônio e sinal da dupla bolha (estômago e duodeno distendidos, sem ar distal): atresia duodenal. Cerca de 30% dos casos têm trissomia do 21. O tratamento é a duodenoduodenostomia.",
    "commentary": "Má rotação intestinal (A): pode dar dupla bolha com ar distal, e o volvo causa vômitos biliosos com piora rápida; a associação com Down e polidrâmnio favorece a atresia.\n\nInvaginação (B): ocorre em lactentes, entre 6 meses e 2 anos.\n\nDoença de Hirschsprung (D): retarda a eliminação de mecônio, mas a radiografia mostra distensão difusa de alças, não dupla bolha.",
    "reference": "Nelson Textbook of Pediatrics, 21ª ed. — Atresia duodenal",
    "tags": [
      "atresia duodenal",
      "sinal da dupla bolha",
      "síndrome de Down",
      "obstrução intestinal neonatal"
    ]
  },
  {
    "id": "fubog2025-28",
    "module": "Pediatria",
    "text": "Com base no protocolo do Ministério da Saúde para a avaliação e conduta da epilepsia na atenção básica, o principal critério para o diagnóstico de epilepsia em crianças é:",
    "options": [
      "A presença de crises convulsivas provocadas por infecções agudas",
      "A presença de uma única crise convulsiva acompanhada de febre alta",
      "A ocorrência de crises convulsivas exclusivamente durante o sono",
      "A presença de duas ou mais crises não provocadas com intervalo maior do que 24 horas"
    ],
    "correctAnswer": 3,
    "explanation": "Epilepsia é definida (ILAE) por pelo menos duas crises não provocadas (ou reflexas) com intervalo superior a 24 horas, ou por uma crise não provocada com alto risco de recorrência (≥ 60%), ou pelo diagnóstico de uma síndrome epiléptica. Esse é o critério adotado pelo Ministério da Saúde.",
    "commentary": "Crises provocadas por infecções agudas (A): crises sintomáticas agudas (provocadas) não definem epilepsia.\n\nCrise única com febre alta (B): é crise febril, que não é epilepsia.\n\nCrises exclusivamente durante o sono (C): o momento da crise não é critério diagnóstico.",
    "reference": "Fisher RS et al. ILAE practical clinical definition of epilepsy (2014); Ministério da Saúde – PCDT Epilepsia (2019)",
    "tags": [
      "epilepsia",
      "crise convulsiva",
      "neurologia pediátrica"
    ],
    "tip": "Epilepsia: 2 crises não provocadas com mais de 24 h de intervalo."
  },
  {
    "id": "viv2026-25",
    "module": "Pediatria",
    "text": "O critério clínico obrigatório para o diagnóstico da Doença de Kawasaki clássica é:",
    "options": [
      "Exantema vesicular disseminado",
      "Conjuntivite purulenta bilateral",
      "Febre persistente por pelo menos 5 dias",
      "Linfadenopatia cervical generalizada"
    ],
    "correctAnswer": 2,
    "explanation": "Na doença de Kawasaki clássica, a febre por pelo menos 5 dias é critério obrigatório, associada a pelo menos 4 de 5 critérios: conjuntivite bilateral não exsudativa; alterações de lábios e cavidade oral (fissuras, língua em framboesa); exantema polimorfo; alterações de extremidades (edema, eritema e, depois, descamação periungueal); e linfadenopatia cervical, em geral unilateral, ≥ 1,5 cm.",
    "commentary": "Exantema vesicular (A): o exantema de Kawasaki é polimorfo, não vesicular.\n\nConjuntivite purulenta (B): a conjuntivite é não exsudativa.\n\nLinfadenopatia generalizada (D): a linfadenopatia é cervical, geralmente unilateral.",
    "reference": "McCrindle BW et al. AHA Scientific Statement on Kawasaki Disease (2017); SBP",
    "tags": [
      "doença de Kawasaki",
      "vasculites",
      "cardiologia pediátrica"
    ],
    "tip": "Kawasaki: febre ≥ 5 dias + 4 de 5 critérios (CRASH)."
  },
  {
    "id": "fmj2026-26",
    "module": "Clínica Médica",
    "text": "Um homem de 68 anos de idade, diabético, hipertenso e dislipidêmico dirigiu‑se à emergência do pronto‑socorro apresentando tosse, escarro produtivo, febre, confusão mental, hipotensão (PA 85/50 mmHg), taquipneia (FR de 26 irpm), oligúria e tempo de enchimento capilar de 4 segundos. O paciente negou internação recente ou intercorrências nos últimos meses.\n\nAssinale a opção correta que apresenta a conduta, com maior prioridade no quadro em questão.",
    "options": [
      "coleta de culturas e início precoce de antibiótico de amplo espectro",
      "administração de corticosteroide em altas doses",
      "início imediato de vasopressor antes da ressuscitação volêmica",
      "restrição volêmica até resultado de ecocardiograma ou pocus",
      "transfusão sanguínea imediata"
    ],
    "correctAnswer": 0,
    "explanation": "Pneumonia com choque séptico (hipotensão, confusão, oligúria, enchimento capilar lento). Pelo pacote da primeira hora da Surviving Sepsis Campaign: coletar lactato e hemoculturas, iniciar antibiótico de amplo espectro o mais cedo possível (até 1 hora), reposição volêmica com 30 mL/kg de cristaloide e vasopressor se a PA média seguir < 65 mmHg. Entre as opções, a prioridade é culturas e antibiótico precoce.",
    "commentary": "Corticoide em alta dose (B): hidrocortisona em dose baixa é indicada apenas no choque refratário a vasopressor.\n\nVasopressor antes da volemia (C): pode ser iniciado junto com a reposição em hipotensão grave, mas não substitui o volume.\n\nRestrição volêmica até ecocardiograma (D): atrasaria a ressuscitação.\n\nTransfusão imediata (E): sem anemia descrita, não há indicação.",
    "reference": "Surviving Sepsis Campaign: International Guidelines (2021); Instituto Latino-Americano de Sepse",
    "tags": [
      "choque séptico",
      "sepse",
      "pneumonia",
      "antibioticoterapia",
      "terapia intensiva"
    ],
    "tip": "Sepse: culturas + antibiótico na 1ª hora + 30 mL/kg + vasopressor se PAM < 65."
  },
  {
    "id": "hecihifa2026-29",
    "module": "Pediatria",
    "text": "Lactente de 18 meses, em aleitamento materno exclusivo e sem introdução de alimentos ricos em ferro, apresenta palidez e irritabilidade. O hemograma revela hemoglobina de 8,5 g/dL, VCM de 68 fL (baixo) e RDW de 18% (alto).\n\nQual o achado laboratorial a seguir é o MAIS precoce e sensível para o diagnóstico de deficiência de ferro, mesmo antes do desenvolvimento da anemia franca?",
    "options": [
      "(A) Reticulócitos aumentados.",
      "(B) VCM aumentado.",
      "(C) Ferritina sérica baixa.",
      "(D) Esferócitos no esfregaço."
    ],
    "correctAnswer": 2,
    "explanation": "A deficiência de ferro evolui em três fases: depleção dos estoques (ferritina cai), eritropoese deficiente em ferro (cai a saturação de transferrina, sobe a protoporfirina eritrocitária e o RDW) e, por fim, anemia microcítica e hipocrômica. A ferritina sérica, que reflete os estoques, é o primeiro marcador a se alterar.\n\nRessalva: como é proteína de fase aguda, pode estar falsamente normal na vigência de inflamação.",
    "commentary": "Reticulócitos aumentados (A): na ferropenia os reticulócitos estão normais ou baixos; aumentam na resposta ao tratamento ou em anemias hemolíticas.\n\nVCM aumentado (B): a ferropenia causa microcitose (VCM baixo), que é achado tardio; VCM alto sugere deficiência de B12/folato.\n\nEsferócitos (D): sugerem esferocitose hereditária ou hemólise imune, não ferropenia.",
    "reference": "SBP — Consenso sobre anemia ferropriva (2021); Nelson — Tratado de Pediatria",
    "tags": [
      "anemia ferropriva",
      "ferritina",
      "hematologia pediátrica",
      "nutrição infantil"
    ]
  },
  {
    "id": "hnmd2025-49",
    "module": "Pediatria",
    "text": "Uma criança com 4 meses de idade é trazida pelos pais ao pronto-socorro com coriza, espirro, obstrução nasal e febre baixa há 2 dias. Há 24 horas apresenta recusa alimentar, tosse e taquidispneia. Após atendimento inicial e internação, recebeu diagnóstico de bronquiolite viral aguda. O principal agente etiológico nesse caso é:",
    "options": [
      "(A) Vírus Influenza.",
      "(B) Streptococcus pneumoniae.",
      "(C) Vírus Sincicial Respiratório.",
      "(D) Vírus Covid-19.",
      "(E) Enterovírus."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente com pródromo de vias aéreas superiores seguido de tosse, taquidispneia e dificuldade alimentar: bronquiolite viral aguda. O vírus sincicial respiratório é o principal agente, responsável pela maioria dos casos, sobretudo no outono e inverno.",
    "commentary": "Influenza (A): pode causar bronquiolite, mas é bem menos frequente.\n\nStreptococcus pneumoniae (B): é bactéria, causa pneumonia, não bronquiolite.\n\nCOVID-19 (D): agente pouco frequente de bronquiolite.\n\nEnterovírus (E): causa ocasional, não o principal.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo vírus sincicial respiratório (2017) / AAP Clinical Practice Guideline: Bronchiolitis (2014)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "vírus sincicial respiratório"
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
    "id": "silvestre2026-48",
    "module": "Pediatria",
    "text": "Lactente, sexo masculino, 2 meses de idade, em aleitamento materno exclusivo, é levada à emergência com relato de regurgitação frequente; com choro concomitante, desde que saiu da maternidade. Nasceu com 3.200g; atualmente pesa 4.050 g. Os pais mostram-se muito angustiados. Ao exame físico, não foram detectados sinais de anormalidade. Diante das informações, qual a principal suspeita diagnóstica para o lactente?",
    "options": [
      "(A) Esofagite eosinofilica",
      "(B) Intolerância alimentar",
      "(C) Refluxo Gastroesofágico fisiológico",
      "(D) Alergia a leite de vaca",
      "(E) Refluxo Gastroesofágico patológico."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente de 2 meses em aleitamento exclusivo, com regurgitações desde o nascimento e exame físico normal: a banca considerou refluxo gastroesofágico fisiológico (o \"regurgitador feliz\"), que é a regra nessa faixa etária e melhora até o primeiro ano.",
    "commentary": "Esofagite eosinofílica (A): rara nessa idade, com disfagia, impactação e recusa alimentar.\n\nIntolerância alimentar (B): termo vago; não há diarreia nem distensão.\n\nAlergia à proteína do leite de vaca (D): teria sangue nas fezes, eczema ou baixo ganho de peso marcante.\n\nRGE patológico (E): exigiria complicações (baixo ganho de peso, esofagite, sintomas respiratórios).\n\nObservação: o ganho de 850 g em 2 meses (cerca de 14 g/dia) está abaixo do esperado (20–30 g/dia), o que poderia levantar a hipótese de RGE patológico ou de problema na técnica de amamentação; o gabarito valorizou o exame normal e a ausência de outros sinais de alarme.",
    "reference": "NASPGHAN/ESPGHAN — Pediatric GER Guidelines (2018) / SBP",
    "tags": [
      "gastroenterologia pediátrica",
      "refluxo gastroesofágico",
      "lactente"
    ]
  },
  {
    "id": "vida2026-49",
    "module": "Clínica Médica",
    "text": "A Bupropiona é um antidepressivo frequentemente utilizado, inclusive para cessação do tabagismo, como um dos medicamentos ofertados na Atenção Básica, que apresenta um perfil de efeitos colaterais distinto. O mecanismo de ação farmacológico principal desta droga baseia-se na:",
    "options": [
      "(A) Inibição seletiva da recaptação de serotonina (ISRS).",
      "(B) Inibição da recaptação de noradrenalina e dopamina.",
      "(C) Antagonismo de receptores 5-HT2A e agonismo parcial 5-HT1A.",
      "(D) Inibição da enzima monoaminoxidase (IMAO)."
    ],
    "correctAnswer": 1,
    "explanation": "A bupropiona inibe a recaptação de noradrenalina e dopamina (IRND), sem ação serotoninérgica relevante. Por isso não causa disfunção sexual nem ganho de peso, ajuda na cessação do tabagismo e pode reduzir o limiar convulsivo.",
    "commentary": "ISRS (A): fluoxetina, sertralina etc.\n\nAntagonismo 5-HT2A com agonismo 5-HT1A (C): perfil de trazodona/vilazodona e de alguns atípicos.\n\nIMAO (D): tranilcipromina, selegilina.",
    "reference": "Stahl — Psicofarmacologia / INCA — Protocolo Clínico de Tratamento do Tabagismo",
    "tags": [
      "psiquiatria",
      "bupropiona",
      "tabagismo",
      "antidepressivos"
    ]
  },
  {
    "id": "huse2026-53",
    "module": "Pediatria",
    "text": "Doença infecciosa aguda, de natureza viral, transmissível e extremamente contagiosa. No início da doença surge febre, acompanhada de tosse produtiva, corrimento seromucoso do nariz, conjuntivite e fotofobia. Nas últimas 24 horas deste período surge, na altura dos pré-molares, o sinal de Koplik – pequenas manchas brancas com halo eritematoso, consideradas sinal patognomônico de:",
    "options": [
      "(A) Sarampo.",
      "(B) Rubéola.",
      "(C) Escarlatina.",
      "(D) Eritema infeccioso.",
      "(E) Eritema súbito."
    ],
    "correctAnswer": 0,
    "explanation": "Pródromo de febre, tosse, coriza e conjuntivite com fotofobia, seguido de manchas de Koplik (pontos branco-acinzentados com halo eritematoso na mucosa jugal, junto aos pré-molares/molares): sinal patognomônico do sarampo, que antecede o exantema.",
    "commentary": "Rubéola (B): pode ter manchas de Forchheimer (petéquias no palato), não Koplik.\n\nEscarlatina (C): língua em framboesa e exantema áspero.\n\nEritema infeccioso (D): face esbofeteada.\n\nExantema súbito (E): exantema após o fim da febre alta.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (sarampo) / SBP",
    "tags": [
      "infectologia pediátrica",
      "sarampo",
      "sinal de Koplik",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "iamspe2026-18",
    "module": "Ciências Básicas",
    "text": "Paciente de 62 anos, com diagnóstico de hipertensão arterial e histórico de taquicardia supraventricular, inicia tratamento com um fármaco que também é utilizado para controle de tremores essenciais. A melhora do quadro hipertensivo se dá pela redução do débito cardíaco e da resistência vascular periférica. Assinale a alternativa que descreve o mecanismo de ação principal do propranolol:",
    "options": [
      "Inibição da enzima conversora de angiotensina, impedindo a formação de angiotensina II.",
      "Atuação como diurético de alça, aumentando a excreção de sódio e água nos túbulos renais.",
      "Antagonismo não seletivo dos receptores beta-adrenérgicos, bloqueando os efeitos da adrenalina e noradrenalina.",
      "Bloqueio dos canais de cálcio nas células musculares lisas dos vasos, resultando em vasodilatação.",
      "Estímulo de receptores alfa-2 adrenérgicos centrais, diminuindo o fluxo simpático para a periferia."
    ],
    "correctAnswer": 2,
    "explanation": "O propranolol é betabloqueador não seletivo (β1 e β2): reduz frequência e contratilidade (débito cardíaco) e a liberação de renina. Por bloquear β2, é útil no tremor essencial, na profilaxia de enxaqueca e na hipertensão portal, mas é contraindicado na asma.",
    "commentary": "Inibição da ECA (A): mecanismo de captopril e enalapril.\n\nDiurético de alça (B): furosemida.\n\nBloqueio de canais de cálcio (D): anlodipino, nifedipino.\n\nAgonista α2 central (E): clonidina, metildopa.",
    "tip": "Propranolol: não seletivo, lipofílico — tremor, enxaqueca, varizes de esôfago, tireotoxicose.",
    "reference": "Goodman & Gilman — As Bases Farmacológicas da Terapêutica, 13ª ed.",
    "tags": [
      "propranolol",
      "betabloqueador",
      "hipertensão",
      "farmacologia"
    ]
  },
  {
    "id": "iccii2026-41",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual é a estrutura embrionária que geralmente regride nos fetos femininos?",
    "options": [
      "Ducto paramesonéfrico.",
      "Ducto mesonéfrico.",
      "Seio urogenital.",
      "Cristas genitais."
    ],
    "correctAnswer": 1,
    "explanation": "Nos fetos femininos (sem testosterona), o ducto mesonéfrico (de Wolff) regride, restando vestígios (epoóforo, paraoóforo, ducto de Gartner). Sem hormônio antimülleriano, o ducto paramesonéfrico (de Müller) se desenvolve em tubas, útero e terço superior da vagina.",
    "commentary": "Ducto paramesonéfrico (A): regride no feto masculino (por ação do AMH).\n\nSeio urogenital (C): forma bexiga, uretra e parte inferior da vagina.\n\nCristas genitais (D): originam as gônadas.",
    "tip": "Feminino: Müller fica, Wolff some; masculino: o contrário.",
    "reference": "Moore KL — Embriologia Clínica, 11ª ed. — Sistema urogenital.",
    "tags": [
      "embriologia",
      "ducto mesonéfrico",
      "ducto paramesonéfrico",
      "diferenciação sexual"
    ]
  },
  {
    "id": "ipsemg2025-26",
    "module": "Clínica Médica",
    "text": "No tratamento de pneumonia adquirida na comunidade em adultos hospitalizados, quais são os fatores de risco que indicam a necessidade de cobertura para Pseudomonas aeruginosa?",
    "options": [
      "Presença de comorbidades como diabetes e hipertensão.",
      "História recente de uso de antibióticos e hospitalizações.",
      "Idade acima de 50 anos.",
      "Síndrome gripal associada."
    ],
    "correctAnswer": 1,
    "explanation": "Na pneumonia adquirida na comunidade, a cobertura para Pseudomonas aeruginosa (e MRSA) é indicada quando há isolamento prévio desses germes ou fatores de risco validados localmente: hospitalização com uso de antibiótico IV nos últimos 90 dias, uso recente de antibióticos, além de doença pulmonar estrutural (bronquiectasias, DPOC grave) e imunossupressão.",
    "commentary": "Diabetes e hipertensão (A): comorbidades que podem aumentar gravidade, mas não indicam cobertura antipseudomonas.\n\nIdade > 50 anos (C) e síndrome gripal (D): não são fatores de risco para Pseudomonas; a influenza associa-se mais a S. aureus.",
    "reference": "ATS/IDSA – Diagnosis and Treatment of Adults with Community-acquired Pneumonia (2019); SBPT (2018)",
    "tags": [
      "pneumonia adquirida na comunidade",
      "pneumologia"
    ],
    "tip": "Antibiótico IV/internação nos últimos 90 dias → cobrir Pseudomonas/MRSA."
  },
  {
    "id": "iscmsp2025-11",
    "module": "Clínica Médica",
    "text": "Um homem de 34 anos, com alcoolismo grave, é internado devido a politraumatismo com várias fraturas, sendo que uma delas requer tratamento cirúrgico, que deverá ser realizado em 24 horas. Decorridas 18 horas da internação, paciente passa a apresentar alucinações visuais e grande agitação psicomotora. A droga de escolha nesse momento é",
    "options": [
      "propofol.",
      "quetiapina.",
      "benzodiazepínico.",
      "morfina.",
      "cetamina."
    ],
    "correctAnswer": 2,
    "explanation": "Etilista grave internado, sem acesso ao álcool, que desenvolve alucinações visuais e agitação psicomotora intensa: síndrome de abstinência alcoólica grave (iniciando delirium tremens). O tratamento de escolha são os benzodiazepínicos (diazepam, lorazepam/midazolam se hepatopatia), que agem no mesmo receptor GABA-A do álcool e previnem convulsões. Associar tiamina antes da glicose.",
    "commentary": "Propofol (A): reservado para abstinência refratária a altas doses de benzodiazepínicos, já em intubação.\n\nQuetiapina (B): antipsicóticos podem complementar o controle de alucinações, mas reduzem o limiar convulsivo e não tratam a abstinência isoladamente.\n\nMorfina (D): analgésico; não trata abstinência e pode piorar o rebaixamento.\n\nCetamina (E): adjuvante em casos refratários, não primeira escolha.",
    "reference": "Associação Brasileira de Psiquiatria / AMB – Diretrizes: Abuso e dependência do álcool (síndrome de abstinência); ASAM Clinical Practice Guideline on Alcohol Withdrawal Management, 2020",
    "tags": [
      "síndrome de abstinência alcoólica",
      "delirium tremens",
      "benzodiazepínicos",
      "alcoolismo"
    ],
    "tip": "Abstinência alcoólica: benzodiazepínico + tiamina."
  },
  {
    "id": "iscmsp2026-61",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, na 22ª semana de gestação, cardiopata crônica, tem como recomendação a vacina:",
    "options": [
      "Pneumocóccica.",
      "Tríplice viral.",
      "Dengue.",
      "HPV nonavalente.",
      "Varicela."
    ],
    "correctAnswer": 0,
    "explanation": "Gestante cardiopata crônica pertence a grupo de risco para doença pneumocócica invasiva: pelos CRIE, tem indicação de vacina pneumocócica (VPC13/VPC20 e/ou VPP23), que é inativada e pode ser feita na gestação. Também deve receber influenza, dTpa (a partir de 20 semanas), hepatite B e VSR conforme calendário.",
    "commentary": "Tríplice viral (B) e varicela (E): vacinas de vírus vivos atenuados, contraindicadas na gestação.\n\nDengue (C): as vacinas disponíveis (Qdenga, Butantan-DV) são de vírus vivo atenuado e contraindicadas em gestantes.\n\nHPV (D): não recomendada durante a gestação (adiar para o pós-parto).",
    "reference": "Ministério da Saúde – Manual dos CRIE, 6ª ed. (2023); FEBRASGO – Vacinação da gestante",
    "tags": [
      "vacinação na gestação",
      "vacina pneumocócica",
      "cardiopatia",
      "CRIE"
    ],
    "tip": "Gestante: vacinas inativadas podem; vírus vivo não."
  }
];
