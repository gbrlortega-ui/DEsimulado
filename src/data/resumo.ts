// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 6069;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 1177,
  "Clínica Médica": 1308,
  "Cirurgia": 1136,
  "Ginecologia e Obstetrícia": 1193,
  "Saúde Coletiva": 1087,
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
    "label": "PSU-GO 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 100
  },
  {
    "label": "PSU-MG 2025",
    "kind": "Residência",
    "year": 2025,
    "count": 75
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
    "label": "PSU-GO 2026",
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
  },
  {
    "label": "OPTY 2027",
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
    "key": "PSU-GO",
    "label": "PSU-GO",
    "kind": "Residência",
    "years": "2025–2026",
    "count": 200
  },
  {
    "key": "PSU-MG",
    "label": "PSU-MG",
    "kind": "Residência",
    "years": "2025",
    "count": 75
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
  },
  {
    "key": "OPTY",
    "label": "OPTY",
    "kind": "Residência",
    "years": "2027",
    "count": 100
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
  "Saúde Coletiva|MACKENZIE": 14,
  "Pediatria|PSU-GO": 40,
  "Ginecologia e Obstetrícia|PSU-GO": 40,
  "Clínica Médica|PSU-GO": 62,
  "Saúde Coletiva|PSU-GO": 22,
  "Cirurgia|PSU-GO": 36,
  "Clínica Médica|OPTY": 20,
  "Cirurgia|OPTY": 20,
  "Saúde Coletiva|OPTY": 19,
  "Pediatria|OPTY": 20,
  "Ginecologia e Obstetrícia|OPTY": 21,
  "Clínica Médica|PSU-MG": 16,
  "Cirurgia|PSU-MG": 15,
  "Pediatria|PSU-MG": 17,
  "Ginecologia e Obstetrícia|PSU-MG": 15,
  "Saúde Coletiva|PSU-MG": 12
};

/** Questões por especialidade ou região da topografia ("1.1", "8"). */
export const TOPOGRAPHY_COUNT: Record<string, number> = {
  "8": 171,
  "9": 141,
  "10": 265,
  "11": 732,
  "12": 47,
  "13": 122,
  "14": 274,
  "15": 1006,
  "16": 451,
  "1.2": 20,
  "1.3": 52,
  "7.2": 93,
  "4.2": 66,
  "1.1": 158,
  "1.5": 67,
  "6.1": 102,
  "3.1": 275,
  "4.1": 165,
  "2.1": 196,
  "6.2": 44,
  "2.2": 237,
  "3.2": 93,
  "3.3": 81,
  "7.1": 59,
  "1.4": 8,
  "3.4": 61,
  "5.1": 550,
  "5.2": 570
};

/** Questões por assunto, na chave "1.1|Cefaleias". */
export const TOPIC_COUNT: Record<string, number> = {
  "11|Puericultura": 70,
  "1.2|Catarata": 6,
  "11|Icterícia neonatal": 26,
  "11|Obesidade infantil": 16,
  "1.3|Amigdalite/faringoamigdalite": 22,
  "7.2|Urticária": 2,
  "1.2|Uveíte": 2,
  "4.2|Estenose de uretra": 3,
  "11|Calendário vacinal": 32,
  "1.1|TCE": 25,
  "11|Maus-tratos infantis": 27,
  "11|Prematuridade": 12,
  "11|Anemia ferropriva": 28,
  "9|Trombocitopenias": 10,
  "11|Aleitamento materno": 43,
  "1.5|Hipotireoidismo": 13,
  "11|Síndrome do desconforto respiratório neonatal": 14,
  "14|Emergências pediátricas": 38,
  "6.1|Artrite reumatoide": 14,
  "9|Talassemias": 3,
  "11|ITU pediátrica": 18,
  "11|Diarreia aguda": 17,
  "14|Trauma": 77,
  "11|Cardiopatias congênitas": 47,
  "3.1|Constipação intestinal": 11,
  "10|Raiva": 13,
  "1.1|Cefaleias": 17,
  "1.3|Surdez": 2,
  "11|Desenvolvimento neuropsicomotor": 46,
  "9|Anemia falciforme": 17,
  "11|Asma infantil": 34,
  "11|Doença de Kawasaki": 9,
  "1.5|Hipertireoidismo": 16,
  "11|Desidratação": 22,
  "11|Sepse neonatal": 11,
  "9|Leucemias": 19,
  "1.3|Otite média aguda": 4,
  "11|Convulsão febril": 18,
  "11|Pneumonia infantil": 27,
  "11|Refluxo gastroesofágico": 6,
  "11|Bronquiolite": 30,
  "11|Desnutrição": 10,
  "10|Sífilis": 36,
  "4.1|Síndrome nefrítica": 7,
  "2.1|Bronquiectasias": 2,
  "8|Insuficiência adrenal": 12,
  "6.2|Escoliose": 2,
  "14|Intoxicações": 27,
  "15|Ética médica": 43,
  "4.1|Síndrome nefrótica": 14,
  "1.3|Laringite": 5,
  "7.2|Dermatite atópica": 6,
  "14|Sepse e choque séptico": 27,
  "8|Síndrome de Cushing": 6,
  "4.2|Torção testicular": 9,
  "2.2|Arritmias": 14,
  "9|Anemias": 6,
  "10|Tétano": 1,
  "8|Feocromocitoma": 6,
  "9|Linfomas": 4,
  "8|Cetoacidose diabética": 37,
  "3.1|Diarreia crônica": 4,
  "1.2|Erros refrativos": 1,
  "10|Dengue": 37,
  "4.1|Distúrbios hidroeletrolíticos": 25,
  "4.1|Lesão renal aguda": 32,
  "8|Diabetes mellitus tipo 1 e 2": 58,
  "1.1|Demências": 14,
  "6.1|Lúpus eritematoso sistêmico": 17,
  "1.1|Epilepsia": 19,
  "10|Tuberculose": 51,
  "2.1|DPOC": 36,
  "9|Anemia ferropriva": 13,
  "3.2|Hepatites virais": 13,
  "2.2|Dislipidemia": 13,
  "2.2|Insuficiência cardíaca": 37,
  "2.2|Hipertensão arterial sistêmica": 56,
  "4.1|Cistite": 12,
  "13|Dependência química": 11,
  "3.1|DRGE": 24,
  "2.1|Asma": 20,
  "2.1|Pneumonia comunitária": 28,
  "13|Abstinência alcoólica": 11,
  "6.1|Osteoartrose": 6,
  "2.1|Tuberculose pulmonar": 1,
  "7.2|Herpes-zóster": 4,
  "1.1|AVC": 36,
  "7.2|Erisipela": 3,
  "7.2|Melanoma": 9,
  "4.1|Nefrolitíase": 16,
  "2.2|Valvopatias": 11,
  "6.1|Fibromialgia": 7,
  "2.2|Infarto agudo do miocárdio": 21,
  "2.1|Embolia pulmonar": 23,
  "2.1|Câncer de pulmão": 13,
  "4.1|Pielonefrite": 10,
  "4.1|Doença renal crônica": 20,
  "3.1|Doença inflamatória intestinal": 27,
  "3.1|Doença celíaca": 8,
  "3.2|Cirrose hepática": 6,
  "1.1|Meningite": 18,
  "1.1|Parkinson": 3,
  "9|Anemia hemolítica": 10,
  "3.2|Encefalopatia hepática": 7,
  "13|Esquizofrenia": 19,
  "6.1|Gota": 7,
  "7.2|Hanseníase": 12,
  "7.2|Escabiose": 12,
  "2.2|Síndrome coronariana aguda": 19,
  "4.1|Glomerulonefrite": 5,
  "10|HIV/AIDS": 23,
  "12|Delirium": 15,
  "3.1|Gastrite": 5,
  "9|Síndrome de lise tumoral": 4,
  "2.1|Insuficiência respiratória": 1,
  "10|Sepse": 5,
  "6.1|Osteoporose": 16,
  "7.2|Carcinoma basocelular": 3,
  "9|Anemia megaloblástica": 14,
  "2.1|Derrame pleural": 25,
  "13|Transtornos de ansiedade": 13,
  "1.5|Tempestade tireotóxica": 6,
  "12|Demências": 2,
  "13|Depressão maior": 18,
  "8|Hiperaldosteronismo primário": 3,
  "16|Feridas": 49,
  "16|Pré-operatório": 44,
  "16|Hérnias": 61,
  "3.3|Colangite aguda": 19,
  "3.1|Hemorragia digestiva baixa": 14,
  "7.1|Doença arterial periférica": 11,
  "6.2|Fraturas": 9,
  "1.1|Hipertensão intracraniana": 4,
  "14|Queimaduras": 26,
  "1.3|Câncer de cabeça e pescoço": 5,
  "1.2|Ceratite": 3,
  "14|Choque": 14,
  "16|Trauma abdominal": 38,
  "6.2|Hérnia de disco": 3,
  "16|Obstrução intestinal": 50,
  "7.1|Trombose venosa profunda": 18,
  "4.2|Câncer de próstata": 10,
  "3.1|Hemorragia digestiva alta": 30,
  "3.1|Doença hemorroidária": 12,
  "7.1|Aneurisma de aorta abdominal": 10,
  "3.2|Hepatocarcinoma": 12,
  "10|Doença de Chagas": 4,
  "1.4|Doença periodontal": 1,
  "3.3|Colecistite aguda": 15,
  "16|Trauma torácico": 37,
  "16|Apendicite aguda": 36,
  "16|Perfuração de víscera oca": 22,
  "3.3|Colangiocarcinoma": 6,
  "3.4|Pancreatite aguda": 41,
  "3.1|Câncer colorretal": 24,
  "8|Obesidade": 25,
  "7.1|Isquemia arterial aguda": 5,
  "7.2|Celulite": 2,
  "16|Pós-operatório": 63,
  "7.1|Insuficiência venosa crônica": 5,
  "6.2|Lesões do manguito rotador": 3,
  "16|Isquemia mesentérica": 13,
  "1.5|Nódulos tireoidianos": 13,
  "16|Abdome agudo": 12,
  "6.2|Lombalgia": 8,
  "7.2|Carcinoma espinocelular": 3,
  "6.2|Luxações": 1,
  "3.3|Colelitíase": 16,
  "5.1|Sangramento uterino anormal": 38,
  "5.1|Climatério e menopausa": 49,
  "5.1|Contracepção": 61,
  "5.1|Câncer de colo uterino": 66,
  "5.1|Vaginose bacteriana": 20,
  "5.2|Diabetes gestacional": 43,
  "5.2|Assistência ao parto": 27,
  "5.2|Puerpério": 31,
  "5.2|Infecções na gestação": 73,
  "5.2|Rotura prematura de membranas": 17,
  "15|Rastreamento": 58,
  "5.1|Câncer de endométrio": 19,
  "5.2|Gravidez ectópica": 20,
  "5.2|Diagnóstico de gravidez": 6,
  "5.2|Pré-natal": 77,
  "5.2|Hemorragia pós-parto": 28,
  "5.2|Trabalho de parto": 64,
  "5.1|Mioma uterino": 29,
  "5.1|Endometriose": 32,
  "5.1|Infertilidade": 29,
  "5.1|Prolapso genital": 19,
  "5.1|Câncer de ovário": 17,
  "15|Saúde da mulher": 19,
  "5.2|Pré-eclâmpsia": 43,
  "5.2|Abortamento": 33,
  "5.1|Síndrome dos ovários policísticos": 23,
  "5.1|Doença inflamatória pélvica": 21,
  "5.1|Candidíase vaginal": 9,
  "5.2|Eclâmpsia": 4,
  "5.2|Descolamento prematuro de placenta": 21,
  "5.2|Isoimunização Rh": 13,
  "5.1|Tricomoníase": 5,
  "5.2|Síndrome HELLP": 3,
  "5.1|Planejamento reprodutivo": 9,
  "8|Prolactinoma": 3,
  "10|Infecções sexualmente transmissíveis": 30,
  "15|Bioética": 9,
  "5.2|Idade gestacional": 7,
  "4.2|Incontinência urinária": 19,
  "5.2|Placenta prévia": 17,
  "15|Atenção Primária": 203,
  "15|Saúde do idoso": 11,
  "15|SUS": 135,
  "12|Polifarmácia": 5,
  "15|Imunização": 84,
  "15|Saúde do trabalhador": 56,
  "15|Estudos epidemiológicos": 90,
  "15|Epidemiologia": 108,
  "15|Vigilância epidemiológica": 80,
  "15|Testes diagnósticos": 56,
  "15|Estratégia Saúde da Família": 17,
  "12|Quedas": 5,
  "13|Risco de suicídio": 12,
  "13|Transtorno bipolar": 7,
  "10|Infecções relacionadas à assistência": 9,
  "15|Saúde da criança": 7,
  "2.2|Doença arterial coronariana crônica": 7,
  "3.2|Hipertensão portal": 14,
  "3.2|Icterícia": 3,
  "2.2|Febre reumática": 13,
  "4.1|Distúrbios ácido-base": 15,
  "14|Anafilaxia": 13,
  "10|Malária": 6,
  "9|Coagulopatias": 14,
  "4.2|Hiperplasia prostática benigna": 4,
  "2.1|Fibrose pulmonar": 8,
  "7.1|Linfedema": 1,
  "6.1|Artrite séptica": 4,
  "15|Bioestatística": 14,
  "3.2|Ascite": 7,
  "14|Crise hipertensiva": 5,
  "7.2|Dermatite de contato": 4,
  "1.1|Esclerose múltipla": 5,
  "3.1|Úlcera péptica": 16,
  "9|Neutropenia febril": 6,
  "13|Transtornos alimentares": 8,
  "4.2|Fimose": 1,
  "3.4|Câncer de pâncreas": 10,
  "3.4|Pancreatite crônica": 6,
  "3.1|Diverticulose/diverticulite": 26,
  "6.1|Espondilite anquilosante": 6,
  "3.2|Colestase": 2,
  "1.5|Tireoidites": 2,
  "13|TOC": 1,
  "3.1|Fissura anal": 6,
  "6.1|Vasculites": 9,
  "3.3|Coledocolitíase": 12,
  "14|Emergências obstétricas": 10,
  "13|Transtornos de personalidade": 1,
  "2.2|Fibrilação atrial": 19,
  "6.2|Síndrome da cauda equina": 1,
  "7.2|Impetigo": 4,
  "3.2|Peritonite bacteriana espontânea": 11,
  "7.1|Dissecção de aorta": 7,
  "4.2|Câncer de bexiga": 1,
  "4.2|Retenção urinária": 2,
  "1.3|Vertigem": 7,
  "6.2|Lesão do ligamento cruzado anterior": 1,
  "8|Distúrbios do cálcio": 6,
  "14|Parada cardiorrespiratória": 22,
  "4.1|Nefropatia diabética": 9,
  "2.2|Choque cardiogênico": 2,
  "12|Cuidados paliativos": 14,
  "10|Toxoplasmose": 4,
  "1.5|Câncer de tireoide": 6,
  "2.2|Endocardite infecciosa": 13,
  "2.1|Tabagismo": 17,
  "1.5|Hiperparatireoidismo": 6,
  "3.3|Câncer de vesícula": 4,
  "3.1|Diarreia aguda": 6,
  "5.2|Restrição de crescimento fetal": 20,
  "11|Púrpura de Henoch-Schönlein": 7,
  "5.1|Adenomiose": 2,
  "7.2|Pênfigo e penfigoide": 1,
  "1.4|Câncer de boca": 2,
  "2.1|Pneumonia hospitalar": 4,
  "6.1|Esclerose sistêmica": 5,
  "10|Meningococcemia": 4,
  "6.2|Pé diabético": 7,
  "1.2|Perda visual súbita": 1,
  "11|Alimentação complementar": 11,
  "10|Febre amarela": 5,
  "9|Transfusão sanguínea": 5,
  "7.2|Psoríase": 2,
  "1.2|Retinopatia diabética": 3,
  "8|Hipoglicemia": 1,
  "2.1|Pneumotórax": 6,
  "1.3|Sinusite/rinossinusite": 4,
  "16|Nutrição cirúrgica": 6,
  "10|Leptospirose": 6,
  "1.4|Herpes simples": 4,
  "3.1|Dispepsia funcional": 1,
  "1.1|Encefalite": 3,
  "1.4|Sialolitíase": 1,
  "2.2|Síncope": 2,
  "1.2|Glaucoma": 1,
  "14|Insuficiência respiratória": 6,
  "2.1|SDRA": 6,
  "14|Distúrbios hidroeletrolíticos": 1,
  "13|TEPT": 5,
  "6.1|Pseudogota": 2,
  "2.2|Miocardite": 3,
  "3.3|Pancreatite biliar": 5,
  "8|SIADH": 3,
  "2.2|Cardiomiopatias": 2,
  "10|Chikungunya": 2,
  "1.2|Conjuntivite": 2,
  "6.1|Bursites e tendinopatias": 2,
  "10|Endocardite": 1,
  "2.1|Apneia do sono": 1,
  "12|Síndrome da fragilidade": 4,
  "14|Emergências neurológicas": 2,
  "8|Diabetes insipidus": 2,
  "3.2|Esteatose hepática/MASLD": 2,
  "3.1|Síndrome do intestino irritável": 3,
  "14|Acidose e alcalose": 2,
  "1.3|Otite externa": 1,
  "1.3|Rinite alérgica": 2,
  "9|CIVD": 2,
  "10|Zika": 1,
  "4.2|Câncer renal": 3,
  "12|Incontinência urinária": 1,
  "12|Depressão no idoso": 1,
  "3.2|Síndrome hepatorrenal": 2,
  "3.2|Insuficiência hepática aguda": 2,
  "8|Estado hiperosmolar": 2,
  "8|Dislipidemia": 1,
  "6.2|Síndrome compartimental": 1,
  "2.2|Pericardite": 2,
  "6.1|Osteomielite": 2,
  "9|Mieloma múltiplo": 2,
  "6.1|Síndrome de Sjögren": 1,
  "1.5|Hipoparatireoidismo": 1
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
    "id": "tp2022-27",
    "topography": "4.1",
    "topic": "Nefrolitíase",
    "module": "Clínica Médica",
    "text": "Feminino, 38 anos, dor lombar direita de forte intensidade, início há 12 horas, Giordano positivo à direita, afebril. Qual a principal hipótese diagnóstica?",
    "options": [
      "(A) Pielonefrite",
      "(B) Lombociatalgia",
      "(C) Cálculo ureteral",
      "(D) Abscesso renal"
    ],
    "correctAnswer": 2,
    "explanation": "Dor lombar unilateral intensa, de início súbito, sem febre e sem sintomas urinários, com Giordano positivo, é a apresentação típica da cólica renal por cálculo ureteral. A obstrução distende a pelve e a cápsula renal, o que explica a dor e o Giordano; a taquicardia acompanha a dor intensa.\n\nO exame de escolha para confirmar é a tomografia de abdome sem contraste; o ultrassom é alternativa, sobretudo em gestantes. O tratamento inicial é analgesia (anti-inflamatório e, se preciso, opioide). Se surgir febre com obstrução, é urgência: a via urinária precisa ser desobstruída.",
    "commentary": "Pielonefrite (A): também dá dor lombar e Giordano positivo, mas costuma vir com febre, calafrios e sintomas urinários, ausentes aqui.\n\nLombociatalgia (B): dor mecânica que piora com o movimento e pode irradiar para a perna; não costuma dar Giordano positivo.\n\nAbscesso renal (D): quadro infeccioso, com febre geralmente prolongada e estado geral comprometido.",
    "tip": "Dor lombar súbita, forte, unilateral, sem febre = cálculo ureteral. Febre + obstrução = desobstruir com urgência.",
    "reference": "ZERATI FILHO, Miguel et al. Urologia fundamental. 1. ed. São Paulo: Planmark, 2010.",
    "tags": [
      "urologia",
      "nefrologia"
    ]
  },
  {
    "id": "tp2022-72",
    "topography": "4.1",
    "topic": "Nefrolitíase",
    "module": "Cirurgia",
    "text": "Lombalgia súbita irradiada para testículo, acordando o paciente, associada a febre. Qual a investigação inicial?",
    "options": [
      "(A) USG de abdome e enzimas pancreáticas.",
      "(B) Ressonância Magnética e urina I.",
      "(C) Tomografia de abdome/pelve sem contraste, hemograma e urina I.",
      "(D) Raio X simples e amilase."
    ],
    "correctAnswer": 2,
    "explanation": "Dor lombar intensa e súbita, irradiada para o testículo, que acorda o paciente de madrugada, com punho-percussão dolorosa, é a apresentação típica de cólica ureteral por cálculo. A febre muda o cenário: sugere obstrução com infecção (pielonefrite obstrutiva), uma urgência urológica pelo risco de sepse.\n\nA tomografia de abdome e pelve sem contraste é o exame de referência para cálculo urinário: tem alta sensibilidade, mostra tamanho e localização do cálculo e o grau de dilatação. Hemograma, PCR e urina tipo I avaliam a infecção.\n\nConfirmada a litíase obstrutiva infectada, a conduta é antibiótico e desobstrução urgente da via urinária (cateter duplo J ou nefrostomia), deixando a retirada do cálculo para depois que a infecção for controlada.",
    "commentary": "Ultrassonografia com amilase e gama-GT (A): o ultrassom é alternativa útil (gestantes, crianças), mas depende do operador e enxerga mal cálculos no ureter médio; enzimas pancreáticas e hepáticas não têm relação com a hipótese.\n\nRessonância magnética (B): tem baixa sensibilidade para cálculos urinários, é mais demorada e mais cara; não é exame de pronto-socorro para essa suspeita.\n\nRaio X simples com amilase (D): não detecta cálculos radiotransparentes nem os sobrepostos a estruturas ósseas, e não mostra a dilatação da via urinária; amilase de novo é irrelevante.",
    "tip": "Cólica renal + febre = cálculo obstrutivo infectado: TC sem contraste, exames de infecção e desobstruir com urgência.",
    "reference": "Diretrizes SBU - Urolitíase.",
    "tags": [
      "urologia",
      "emergência"
    ]
  },
  {
    "id": "tp2022-88",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher 52 anos, menopausa há 4 anos, fogachos intensos. Útero presente, endométrio 3mm, mioma intramural de 10mm. Mamografia BI-RADS 2. Sobre TH:",
    "options": [
      "(A) Está indicada apenas a TH com estrogênio.",
      "(B) Pode receber TH combinada (estrogênio + progestagênio).",
      "(C) A presença de mioma contraindica o uso de TH.",
      "(D) Categoria 2 no BI-RADS contraindica o uso de estrogênio."
    ],
    "correctAnswer": 1,
    "explanation": "Mulher de 52 anos, menopausada há 4 anos, com fogachos intensos que atrapalham sua vida: tem indicação de terapia hormonal (TH). Ela está na chamada janela de oportunidade (menos de 60 anos e menos de 10 anos de menopausa), quando os benefícios superam os riscos, e não apresenta contraindicações: não tem câncer de mama, trombose, doença hepática grave nem sangramento genital sem explicação.\n\nComo tem útero, precisa receber estrogênio associado a progestagênio. O progestagênio protege o endométrio da hiperplasia e do câncer que o estrogênio isolado provocaria.",
    "commentary": "Apenas estrogênio (A): a TH só com estrogênio é reservada a mulheres sem útero (histerectomizadas); com útero, aumenta o risco de câncer de endométrio.\n\nMioma contraindica a TH (C): um mioma pequeno (10 mm) e assintomático não contraindica; recomenda-se apenas acompanhar o tamanho e os sintomas.\n\nBI-RADS 2 contraindica o estrogênio (D): a categoria 2 indica achado benigno; o que contraindica a TH é câncer de mama atual ou passado, não uma mamografia benigna.",
    "tip": "Fogacho, menos de 60 anos e menos de 10 anos de menopausa, sem contraindicação: TH. Tem útero? Estrogênio + progestagênio.",
    "reference": "Consenso Brasileiro de Terapêutica Hormonal da Menopausa, 2018.",
    "tags": [
      "climatério",
      "terapia hormonal"
    ]
  },
  {
    "id": "tp2022-103",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Gestante atendida em UBS após crise convulsiva recebe medicação, cadastro no pré-natal e encaminhamento ao neurologista da rede municipal. Quais princípios doutrinários do SUS foram atendidos?",
    "options": [
      "(A) Universalidade e Regionalização.",
      "(B) Intersetorialidade e Equidade.",
      "(C) Universalidade e Integralidade.",
      "(D) Integralidade e Territorialização."
    ],
    "correctAnswer": 2,
    "explanation": "O acesso à UBS (Universalidade) e o cuidado que vai da atenção primária à especializada (Integralidade) exemplificam esses princípios.",
    "commentary": "A universalidade garante o acesso. A integralidade é vista no atendimento que considera todas as necessidades da paciente, articulando diferentes níveis de complexidade.",
    "reference": "Lei nº 8.080/1990.",
    "tags": [
      "SUS",
      "políticas de saúde"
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
    "id": "unifesp2025-3",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Homem, 24 anos de idade, é admitido no PS por acidente automobilístico. Exame físico: via aérea pérvia, pneumotórax esquerdo com fratura linear da 3ª, 4ª e 5ª costelas, estável hemodinamicamente, sinais de trauma raquimedular em L3-L4, múltiplas fraturas em membros superiores e inferiores. Exames de imagem: ausência de outras lesões no abdômen e na pelve.\n\nCom relação à drenagem da via urinária, qual é a conduta mais adequada?",
    "options": [
      "(A) Sondagem vesical de demora.",
      "(B) Cistostomia supra-púbica.",
      "(C) Cateterismo intermitente.",
      "(D) Nefrostomia bilateral guiada por radiointervenção."
    ],
    "correctAnswer": 0,
    "explanation": "Politraumatizado com trauma raquimedular lombar alto evolui com bexiga neurogênica na fase de choque medular (retenção urinária), e precisa de controle rigoroso da diurese na fase aguda.\n\nSem lesão uretral (não há sangue no meato, hematoma perineal ou fratura de pelve), a conduta é a sondagem vesical de demora. Ela garante a drenagem e permite medir o débito urinário durante a reanimação. O cateterismo intermitente fica para depois, quando o paciente estiver estável e a reposição volêmica estabilizada.",
    "commentary": "Cistostomia (B): reservada para lesão de uretra ou impossibilidade de cateterismo transuretral, ausentes no caso.\n\nCateterismo intermitente (C): é o método de escolha a longo prazo na bexiga neurogênica, mas não na fase aguda do politrauma, quando é preciso monitorar a diurese.\n\nNefrostomia bilateral (D): trata obstrução do trato urinário alto, que não existe aqui.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed. / Diretrizes de bexiga neurogênica no trauma raquimedular (SBU)",
    "tags": [
      "trauma",
      "trauma raquimedular",
      "bexiga neurogênica",
      "urologia"
    ]
  },
  {
    "id": "hosbos2025-10",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "O agente anestésico inalatório não indicado em presença de espaços aéreos fechados, como procedimentos laparoscópicos, pneumotórax, obstrução intestinal, operações do ouvido médio ou retina, é o",
    "options": [
      "(A) óxido nitroso.",
      "(B) halotano.",
      "(C) propofol.",
      "(D) etomidato.",
      "(E) tiopental."
    ],
    "correctAnswer": 0,
    "explanation": "O óxido nitroso é cerca de 30 vezes mais solúvel no sangue que o nitrogênio. Ele entra nas cavidades fechadas de gás mais rápido do que o nitrogênio consegue sair, aumentando o volume ou a pressão dessas cavidades.\n\nPor isso é evitado em pneumotórax, obstrução intestinal, pneumoperitônio, cirurgia de ouvido médio e cirurgia de retina com bolha de gás intraocular.",
    "commentary": "Halotano (B): anestésico inalatório halogenado; suas restrições são arritmias e hepatite, não espaços aéreos fechados.\n\nPropofol (C): é um anestésico venoso, não inalatório.\n\nEtomidato (D): venoso; o efeito marcante é a supressão adrenal.\n\nTiopental (E): barbitúrico venoso.",
    "reference": "Miller's Anesthesia, 9ª ed. — Anestésicos inalatórios",
    "tags": [
      "anestesiologia",
      "óxido nitroso",
      "anestésicos inalatórios"
    ]
  },
  {
    "id": "susba2025-4",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Clínica Médica",
    "text": "Homem, 62 anos de idade, portador de hepatite C crônica, comparece ao Pronto-Socorro com hematêmese volumosa e melena há três dias. O paciente apresenta-se ictérico, com PA: 90x60mmHg, FR: 115bpm e confusão mental. Ao exame, há ascite moderada. A avaliação laboratorial revela hemoglobina de 5,8g/dL, plaquetas de 70.000/mm³, RNI: 2,5.\n\nConsiderando o caso descrito, a conduta imediata mais adequada envolve:",
    "options": [
      "(A) Iniciar terlipressina e ceftriaxone intravenosos.",
      "(B) Infusão de albumina e noradrenalina.",
      "(C) Passagem do balão de Sengstaken-Blakemore.",
      "(D) Endoscopia digestiva alta com ligadura elástica."
    ],
    "correctAnswer": 0,
    "explanation": "Cirrótico por hepatite C com hematêmese volumosa, melena, hipotensão, taquicardia, encefalopatia, ascite e Hb 5,8 g/dL: hemorragia digestiva alta varicosa grave (Child-Pugh C).\n\nAlém da reanimação (via aérea, acessos, transfusão restritiva com alvo de Hb 7–8 g/dL), na suspeita de sangramento varicoso deve-se iniciar imediatamente um vasoconstritor esplâncnico (terlipressina, octreotida ou somatostatina) e antibiótico profilático (ceftriaxona 1 g/dia por até 7 dias), que reduz infecção, ressangramento e mortalidade. A endoscopia vem depois, nas primeiras 12 horas, com o paciente estabilizado.",
    "commentary": "Albumina e noradrenalina (B): combinação usada na síndrome hepatorrenal, não na hemorragia varicosa.\n\nBalão de Sengstaken-Blakemore (C): é ponte temporária para sangramento refratário ao tratamento clínico e endoscópico, não a primeira medida.\n\nEndoscopia com ligadura (D): é o tratamento definitivo, mas só após estabilização hemodinâmica e início das drogas vasoativas; não é a conduta imediata.",
    "reference": "Baveno VII (2022) / Consenso da Sociedade Brasileira de Hepatologia — Hemorragia digestiva varicosa",
    "tags": [
      "hepatologia",
      "cirrose",
      "hemorragia digestiva alta",
      "varizes esofágicas",
      "terlipressina"
    ],
    "tip": "HDA no cirrótico: vasoconstritor + ceftriaxona já na chegada; endoscopia em até 12 h."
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
    "id": "famema2026-87",
    "topography": "13",
    "topic": "Transtornos de ansiedade",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que inclui os transtornos psiquiátricos prevalentes nos Centros de Atenção Primária, os chamados “transtornos mentais comuns”.",
    "options": [
      "Ansiedade, depressão e somatização.",
      "Transtorno bipolar e esquizofrenia.",
      "Transtorno de personalidade e transtorno de sintomas neurológicos funcionais.",
      "Transtorno de déficit de atenção e hiperatividade e transtorno obsessivo-compulsivo."
    ],
    "correctAnswer": 0,
    "explanation": "Transtornos mentais comuns são quadros de sofrimento psíquico frequentes na atenção primária, que combinam sintomas depressivos, ansiosos e somáticos (insônia, fadiga, irritabilidade, esquecimento, dificuldade de concentração, queixas físicas sem causa orgânica). Têm prevalência alta (cerca de 30–50% dos atendimentos na APS) e são manejados majoritariamente pela própria atenção primária, com apoio matricial.",
    "commentary": "Transtorno bipolar e esquizofrenia (B): são transtornos mentais graves e persistentes, menos prevalentes e geralmente acompanhados também pelos CAPS.\n\nTranstorno de personalidade e sintomas neurológicos funcionais (C): não são o núcleo dos transtornos mentais comuns.\n\nTDAH e TOC (D): têm prevalência menor e não compõem o conceito.",
    "tip": "Transtornos mentais comuns = ansiedade + depressão + somatização. Muito prevalentes na APS; rastreio com SRQ-20.",
    "reference": "Ministério da Saúde. Caderno de Atenção Básica nº 34 – Saúde Mental, 2013. Goldberg D, Huxley P. Common mental disorders: a bio-social model, 1992.",
    "tags": [
      "transtornos mentais comuns",
      "atenção primária",
      "saúde mental"
    ]
  },
  {
    "id": "hsrc2026-30",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Paciente de 15 anos de idade, com dor abdominal há 5 dias, foi submetido a procedimento cirúrgico cujo achado revelou apendicite aguda grau IV, com presença de coleção purulenta na fossa ilíaca direita. A sutura do coto apendicular foi realizada com bom resultado, sendo deixado dreno na cavidade abdominal. Com relação à utilização de dreno na apendicite aguda, assinale a alternativa correta.",
    "options": [
      "A apendicectomia sempre deve ser drenada.",
      "O dreno deve ser retirado no primeiro dia pós-operatório.",
      "Não há necessidade de drenagem após limpeza e lavagem da cavidade.",
      "Nesse caso, o dreno deve ficar por, ao menos, sete dias.",
      "No caso relatado, o dreno deve ficar até, ao menos, o terceiro dia, ou enquanto sair secreção purulenta."
    ],
    "correctAnswer": 4,
    "explanation": "Quando um dreno é deixado na cavidade, como neste caso de apendicite complicada com coleção purulenta, ele deve permanecer pelo menos até o terceiro dia ou enquanto houver saída de secreção purulenta, sendo retirado quando o débito diminui e muda de aspecto.\n\nVale lembrar que a drenagem rotineira na apendicite complicada é controversa: estudos não mostram benefício e indicam mais tempo de internação, de modo que hoje muitos serviços não drenam.",
    "commentary": "Sempre drenar (A): a apendicectomia não complicada não é drenada, e mesmo na complicada a drenagem é seletiva.\n\nRetirar no primeiro dia (B): em cavidade com pus, a retirada precoce perde o objetivo do dreno.\n\nNão há necessidade de drenagem (C): é a tendência atual da literatura, mas o enunciado pergunta sobre o caso em que o dreno foi deixado.\n\nAo menos sete dias (D): não há tempo fixo tão longo; o critério é o débito.",
    "reference": "Sabiston — Apêndice / WSES Jerusalem Guidelines 2020",
    "tags": [
      "apendicite aguda",
      "drenos cirúrgicos",
      "apendicite complicada"
    ],
    "tip": "Dreno na apendicite complicada: retirar quando o pus cessar (geralmente após o 3º dia)."
  },
  {
    "id": "amrigs2025-96",
    "topography": "15",
    "topic": "Testes diagnósticos",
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
    "id": "cerman2026-6",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Paciente com diabetes mellitus tipo 2 e HbA1c 9,8% após metformina em dose máxima. Próxima medida mais indicada:",
    "options": [
      "(A) Continuar apenas com metformina e reavaliar em 6 meses.",
      "(B) Não tratar, orientar dieta apenas.",
      "(C) Suspender metformina e iniciar sulfonilureia exclusiva.",
      "(D) Adicionar segunda droga — considerar insulina ou agente hipoglicemiante injetável/oral conforme perfil."
    ],
    "correctAnswer": 3,
    "explanation": "HbA1c de 9,8% com metformina em dose máxima: a meta não foi atingida e é preciso intensificar o tratamento acrescentando um segundo agente. A escolha depende do perfil: iSGLT2 ou agonista de GLP-1 se houver doença cardiovascular, insuficiência cardíaca ou renal, ou obesidade; insulina se houver sintomas de catabolismo ou HbA1c muito alta.",
    "commentary": "Manter só metformina por 6 meses (A): é inércia terapêutica; a reavaliação deve ser a cada 3 meses, com intensificação.\n\nSó dieta (B): a hiperglicemia precisa de tratamento farmacológico.\n\nTrocar metformina por sulfonilureia (C): a metformina é mantida como base; a sulfonilureia isolada tem risco de hipoglicemia e ganho de peso.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes (2024) — Tratamento farmacológico do DM2",
    "tags": [
      "diabetes mellitus tipo 2",
      "intensificação do tratamento",
      "metformina",
      "hemoglobina glicada"
    ]
  },
  {
    "id": "feluma2027-8",
    "topography": "16",
    "topic": "Pós-operatório",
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
    "id": "viv2026-6",
    "topography": "3.2",
    "topic": "Peritonite bacteriana espontânea",
    "module": "Clínica Médica",
    "text": "Paciente cirrótico com ascite volumosa apresenta febre, dor abdominal difusa e confusão mental. A paracentese diagnóstica revela líquido ascítico com 600 polimorfonucleares/mm³. A conduta terapêutica imediata é:",
    "options": [
      "Realizar paracentese de alívio total com reposição de albumina",
      "Aguardar o resultado da cultura do líquido ascítico para iniciar antibióticos",
      "Iniciar antibioticoterapia empírica com cefalosporina de terceira geração (ex: Cefotaxima ou Ceftriaxona)",
      "Administrar diuréticos em altas doses para reduzir a ascite"
    ],
    "correctAnswer": 2,
    "explanation": "Cirrótico com ascite, febre, dor abdominal e confusão, com mais de 250 polimorfonucleares/mm³ no líquido ascítico (600): peritonite bacteriana espontânea. Inicia-se imediatamente antibiótico empírico com cefalosporina de 3ª geração (ceftriaxona ou cefotaxima), sem esperar a cultura, associado a albumina (1,5 g/kg no dia 1 e 1 g/kg no dia 3) para prevenir a síndrome hepatorrenal.",
    "commentary": "Paracentese de alívio total (A): na PBE, a paracentese de grande volume aumenta o risco de disfunção renal; o foco é o antibiótico.\n\nAguardar a cultura (B): atrasa o tratamento e aumenta a mortalidade; o diagnóstico é pela contagem de PMN.\n\nDiuréticos em altas doses (D): podem precipitar lesão renal e encefalopatia na PBE.",
    "reference": "EASL Clinical Practice Guidelines for decompensated cirrhosis (2018)",
    "tags": [
      "peritonite bacteriana espontânea",
      "cirrose",
      "ceftriaxona",
      "hepatologia"
    ],
    "tip": "PMN > 250 no líquido ascítico: cefalosporina de 3ª + albumina."
  },
  {
    "id": "fmj2026-3",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Assinale a opção correta, em relação à hérnia umbilical na criança.",
    "options": [
      "Orientais, síndrome de Down e peso acima de 3 kg no nascimento são os principais fatores de risco",
      "Grande parte dessas hérnias fecham espontaneamente até o quarto ou quinto ano de vida",
      "Essa condição é incomum nos recém‑nascidos, mas, quando se faz presente, apresenta um alto risco de encarceramento",
      "O ultrassom da parede abdominal deve ser solicitado, em caso de indicação de cirurgia",
      "Não é recomendada atividade física até que a hérnia seja resolvida"
    ],
    "correctAnswer": 1,
    "explanation": "A hérnia umbilical é muito comum em recém-nascidos e lactentes (sobretudo prematuros, negros e com síndrome de Down ou hipotireoidismo) e a maioria fecha espontaneamente até 4–5 anos. Por isso a conduta é expectante; a cirurgia é indicada se persistir após 4–5 anos, se o anel for muito grande (> 1,5–2 cm) ou se houver encarceramento.",
    "commentary": "Orientais, síndrome de Down e peso > 3 kg (A): os fatores de risco são prematuridade/baixo peso, raça negra, síndrome de Down e hipotireoidismo.\n\nIncomum com alto risco de encarceramento (C): é comum e o encarceramento é raro.\n\nUltrassom antes da cirurgia (D): o diagnóstico é clínico.\n\nRestringir atividade física (E): não há necessidade.",
    "reference": "Sociedade Brasileira de Cirurgia Pediátrica; Nelson – Tratado de Pediatria",
    "tags": [
      "hérnia umbilical",
      "cirurgia pediátrica",
      "parede abdominal"
    ],
    "tip": "Hérnia umbilical na criança: esperar até 4–5 anos."
  },
  {
    "id": "hecihifa2026-11",
    "topography": "1.5",
    "topic": "Hipertireoidismo",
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
    "id": "hnmd2025-42",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Uma paciente com 48 anos de idade, diagnosticada com esquizofrenia há 20 anos, faz uso de haloperidol 15 mg/dia desde o diagnóstico. Há cerca de 1 ano, iniciou movimentos repetitivos involuntários em lábios, língua e membros superiores. Sobre esse caso clínico, é correto afirmar que provavelmente trata-se de:",
    "options": [
      "(A) acatisia.",
      "(B) distonia aguda.",
      "(C) Síndrome Neuroléptica Maligna.",
      "(D) discinesia tardia.",
      "(E) necessário aumento da dose do Haloperidol."
    ],
    "correctAnswer": 3,
    "explanation": "Movimentos involuntários, repetitivos e estereotipados de boca, língua e membros após anos de uso de antipsicótico típico (haloperidol): discinesia tardia. A conduta é reduzir ou trocar o antipsicótico (clozapina, quetiapina) e considerar inibidores do VMAT2.",
    "commentary": "Acatisia (A): é inquietação motora com necessidade subjetiva de se mexer.\n\nDistonia aguda (B): contrações musculares sustentadas nos primeiros dias de uso.\n\nSíndrome neuroléptica maligna (C): febre, rigidez, alteração da consciência e instabilidade autonômica.\n\nAumentar o haloperidol (E): mascara temporariamente os movimentos, mas piora a discinesia a longo prazo.",
    "reference": "APA Practice Guideline for the Treatment of Patients With Schizophrenia (2020)",
    "tags": [
      "psiquiatria",
      "discinesia tardia",
      "antipsicóticos",
      "efeitos extrapiramidais"
    ]
  },
  {
    "id": "hob2025-8",
    "topography": "6.1",
    "topic": "Osteoporose",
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
    "id": "silvestre2026-53",
    "topography": "8",
    "module": "Pediatria",
    "text": "Recém-nascido, sexo feminino, 2 meses, nascido de parto normal em casa. Vem a segunda consulta ambulatorial, e é internada para avaliação, já que tem dificuldade para mamar e desde o nascimento ganhou 400 gramas. Ao exame hipoativa e chama atenção hipertrofia de clitóris. Exames laboratoriais iniciais evidenciam glicemia 39mg/dl, Na 129 mEq/L, K 7,0 mmol/L, sem outras alterações. Qual a principal hipótese diagnóstica?",
    "options": [
      "(A) Síndrome Meniere",
      "(B) Síndrome de down",
      "(C) Hiperplasia congênita da suprarrenal.",
      "(D) Erro inato do metabolismo",
      "(E) Sepse - Infecção bacteriana aguda."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente com genitália ambígua (clitoromegalia), baixo ganho de peso, hipoglicemia, hiponatremia e hipercalemia: hiperplasia adrenal congênita por deficiência de 21-hidroxilase, forma perdedora de sal. Falta cortisol e aldosterona, e o excesso de andrógenos virilizou a menina.",
    "commentary": "Síndrome de Ménière (A): doença do ouvido interno do adulto.\n\nSíndrome de Down (B): não causa distúrbio hidroeletrolítico nem virilização.\n\nErro inato do metabolismo (D): pode causar hipoglicemia, mas não explica a virilização com perda de sal.\n\nSepse (E): não explica a clitoromegalia; a hipercalemia com hiponatremia aponta deficiência mineralocorticoide.",
    "reference": "SBEM/SBP — Hiperplasia adrenal congênita / Ministério da Saúde — Triagem neonatal (17-OH-progesterona)",
    "tags": [
      "endocrinologia pediátrica",
      "hiperplasia adrenal congênita",
      "distúrbios da diferenciação sexual"
    ]
  },
  {
    "id": "vida2026-58",
    "topography": "1.1",
    "topic": "Demências",
    "module": "Clínica Médica",
    "text": "Em demência tipo Alzheimer de início senil, qual o domínio cognitivo tipicamente mais comprometido nas fases iniciais do quadro?",
    "options": [
      "(A) Linguagem expressiva com afasia fluente grave.",
      "(B) Práxia construtiva com apraxia ideomotora exuberante.",
      "(C) Funções executivas com desinibição comportamental intensa.",
      "(D) Memória episódica recente com esquecimentos de eventos cotidianos."
    ],
    "correctAnswer": 3,
    "explanation": "Na doença de Alzheimer típica, o primeiro e principal domínio afetado é a memória episódica recente (aquisição de novas informações), pelo acometimento precoce do hipocampo e do córtex entorrinal. Linguagem, praxias e funções executivas são comprometidas depois.",
    "commentary": "Afasia fluente grave (A): sugere variantes de linguagem (afasia progressiva primária) ou fase avançada.\n\nApraxia exuberante (B): sugere atrofia cortical posterior ou fase avançada.\n\nDisfunção executiva com desinibição (C): perfil da demência frontotemporal variante comportamental.",
    "reference": "Academia Brasileira de Neurologia — Recomendações para o diagnóstico da doença de Alzheimer (2022)",
    "tags": [
      "neurologia",
      "doença de Alzheimer",
      "demências",
      "geriatria"
    ]
  },
  {
    "id": "huse2026-73",
    "topography": "15",
    "topic": "Epidemiologia",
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
    "id": "iamspe2026-65",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "RN a termo, 48 h de vida, em aleitamento materno exclusivo, bom estado geral, sem colúria ou acolia. Exame físico com icterícia até tronco. Bilirrubina total 11,8 mg/dL, direta 0,4 mg/dL. Indique o mecanismo fisiopatológico predominante para o quadro descrito:",
    "options": [
      "Aumentar hemólise por defeito intrínseco eritrocitário hereditário.",
      "Reduzir conjugação hepática por deficiência enzimática severa de UGT1A1.",
      "Aumentar circulação entero-hepática por desconjugação intestinal e reabsorção de bilirrubina.",
      "Obstruir fluxo biliar por colestase neonatal extra-hepática.",
      "Induzir icterícia por hipotireoidismo congênito como causa principal."
    ],
    "correctAnswer": 2,
    "explanation": "Icterícia fisiológica em RN a termo de 48 h, em aleitamento exclusivo, com hiperbilirrubinemia indireta moderada (11,8 mg/dL; zona 3 de Kramer). Entre as opções, o mecanismo predominante é o aumento da circulação êntero-hepática: a β-glicuronidase intestinal desconjuga a bilirrubina, que é reabsorvida — fenômeno acentuado quando a ingesta é menor nos primeiros dias.",
    "commentary": "Hemólise hereditária (A): esferocitose ou G6PD cursariam com anemia e reticulocitose.\n\nDeficiência grave de UGT1A1 (B): síndrome de Crigler-Najjar, rara e com níveis muito altos.\n\nColestase (D): haveria bilirrubina direta elevada, colúria e acolia.\n\nHipotireoidismo (E): causa icterícia prolongada, não é a principal causa aos 2 dias.",
    "tip": "Icterícia por baixa ingesta no aleitamento: 1ª semana, ↑ circulação êntero-hepática — corrigir a técnica da amamentação.",
    "reference": "Sociedade Brasileira de Pediatria — Icterícia no RN com idade gestacional ≥ 35 semanas, 2021.",
    "tags": [
      "icterícia neonatal",
      "circulação êntero-hepática",
      "aleitamento materno",
      "neonatologia"
    ]
  },
  {
    "id": "idor2026-32",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Lactente do sexo masculino com 2 meses chega à unidade de emergência trazido pela mãe, que se queixa de que o bebê se encontra com coriza e cansaço para mamar há dois dias. Nega febre ou sintomas associados. Ao exame físico, a criança está normocorada e hidratada, tendo ausculta pulmonar com sibilos difusos e esforço respiratório leve a moderado, com saturação periférica de oxigênio de 95%.\n\nA melhor orientação para o caso é:",
    "options": [
      "Prescrever macrolídeo por via oral para início imediato ao nível do domicílio.",
      "Internar o paciente em CTI pediátrico e proceder acesso à via aérea definitiva, visando instituir ventilação invasiva.",
      "Internar o paciente, prescrever resgate com salbutamol e oxigênio em máscara, se saturação de oxigênio abaixo de 94%.",
      "Prescrever lavagem nasal com soro fisiológico seguida de aspiração nasal, orientando alta com tal conduta no domicílio."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 2 meses com coriza seguida de sibilos e desconforto leve a moderado: bronquiolite viral aguda (VSR). O tratamento é de suporte — lavagem e aspiração nasal, hidratação, alimentação fracionada. Com saturação de 95% (acima do limiar de 90–92%), sem apneia, sem desidratação e aceitando alimentação, o gabarito considera seguro o manejo domiciliar com orientação de sinais de alarme. Na prática, a idade < 3 meses é fator de risco para gravidade e exige reavaliação próxima.",
    "commentary": "Macrolídeo (A): bronquiolite é viral; antibiótico não está indicado.\n\nCTI e ventilação invasiva (B): não há insuficiência respiratória, apneia ou hipoxemia.\n\nInternar com salbutamol (C): broncodilatadores não são recomendados de rotina na bronquiolite (sem benefício); oxigênio só se SatO₂ < 90–92%.",
    "reference": "SBP – Diretrizes para o manejo da infecção causada pelo VSR (2017); AAP – Bronchiolitis Guideline (2014)",
    "tags": [
      "bronquiolite viral aguda",
      "VSR",
      "lactente sibilante",
      "pediatria"
    ],
    "tip": "Bronquiolite: suporte; sem salbutamol, sem corticoide, sem antibiótico."
  },
  {
    "id": "ipsemg2025-50",
    "topography": "5.2",
    "topic": "Infecções na gestação",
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
    "id": "iscmsp2025-60",
    "topography": "1.1",
    "topic": "Meningite",
    "module": "Clínica Médica",
    "text": "Dos achados abaixo, no exame do líquor, são mais indicativos de meningite bacteriana:",
    "options": [
      "Pleocitose linfocitária, hiperproteinorraquia.",
      "Proteinorraquia elevada, glicorraquia normal.",
      "Glicorraquia diminuída, pleocitose linfocitária.",
      "Pleocitose neutrofílica, hipoglicorraquia."
    ],
    "correctAnswer": 3,
    "explanation": "O líquor típico da meningite bacteriana tem pleocitose neutrofílica (em geral > 1.000 células/mm³), hiperproteinorraquia e hipoglicorraquia (glicose liquórica < 40 mg/dL ou relação líquor/sangue < 0,4), pelo consumo de glicose por bactérias e neutrófilos.",
    "commentary": "Pleocitose linfocitária com proteína alta (A): padrão de meningite viral, tuberculosa ou fúngica.\n\nProteína elevada com glicose normal (B): sugere meningite viral, processos inflamatórios ou dissociação proteinocitológica (Guillain-Barré).\n\nGlicose baixa com linfócitos (C): sugere tuberculose ou fungos (criptococo).",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde, 6ª ed. (meningites); van de Beek D et al. – ESCMID guideline: diagnosis and treatment of acute bacterial meningitis, 2016",
    "tags": [
      "meningite bacteriana",
      "líquor",
      "neuroinfecção"
    ],
    "tip": "Bacteriana: neutrófilos ↑, proteína ↑, glicose ↓."
  },
  {
    "id": "mackenzie2026-30",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Cirurgia",
    "text": "Paciente de 44 anos apresenta dor epigástrica intensa, diarreia crônica e perda ponderal. Endoscopia mostra múltiplas úlceras duodenais distais. Dosagem sérica: gastrina = 1.500 pg/mL (VR < 150). Teste de secretina positivo (elevação paradoxal da gastrina). Uma TC de abdome sugere nódulo pancreático na cabeça.\n\nA conduta mais adequada, nesse caso, será",
    "options": [
      "ressecção cirúrgica do gastrinoma, após localização tumoral adequada.",
      "apenas tratamento clínico com IBP em altas doses, sem investigação adicional.",
      "pancreatectomia total profilática, devido ao risco de múltiplos tumores.",
      "radioterapia abdominal como tratamento de primeira escolha.",
      "colectomia subtotal, pois diarreia é o principal sintoma."
    ],
    "correctAnswer": 0,
    "explanation": "Úlceras duodenais distais, diarreia, gastrina > 10 vezes o normal e teste da secretina positivo confirmam síndrome de Zollinger-Ellison; a TC sugere gastrinoma na cabeça do pâncreas. No gastrinoma esporádico localizado e sem metástases, o tratamento é a ressecção cirúrgica após localização adequada (TC, ultrassom endoscópico, PET com análogo de somatostatina), com IBP em altas doses para controle sintomático até a cirurgia.",
    "commentary": "Apenas IBP (B): controla a acidez, mas não trata um tumor com potencial maligno.\n\nPancreatectomia total profilática (C): cirurgia mórbida e não indicada; mesmo na NEM-1 a conduta é individualizada.\n\nRadioterapia (D): não é tratamento de gastrinoma.\n\nColectomia (E): a diarreia decorre da hipersecreção ácida, não de doença colônica.",
    "reference": "NCCN Guidelines – Neuroendocrine and Adrenal Tumors, 2024; ENETS Consensus Guidelines",
    "tags": [
      "gastrinoma",
      "síndrome de Zollinger-Ellison",
      "tumor neuroendócrino",
      "pâncreas"
    ],
    "tip": "Gastrinoma esporádico localizado = ressecar."
  },
  {
    "id": "psugo2025-60",
    "topography": "6.1",
    "topic": "Fibromialgia",
    "module": "Clínica Médica",
    "text": "O tratamento farmacológico da fibromialgia inclui diferentes classes de fármacos, tais como, anticonvulsivantes, antidepressivos e relaxantes musculares, como opções primárias e secundárias. Para o tratamento desta doença, quais são as opções que correspondem, respectivamente, a essas classes?",
    "options": [
      "(A) Carbamazepina, duloxetina e amitriptilina.",
      "(B) Pregabalina, venlafaxina e amitriptilina.",
      "(C) Pregabalina, amitriptilina e ciclobenzaprina.",
      "(D) Gabapentina, duloxetina e carisoprodol."
    ],
    "correctAnswer": 2,
    "explanation": "Na fibromialgia, os fármacos com melhor evidência são: anticonvulsivante — pregabalina (ou gabapentina); antidepressivo — amitriptilina (ou duloxetina, milnaciprano); relaxante muscular — ciclobenzaprina. A alternativa C traz um representante correto de cada classe, na ordem pedida.",
    "commentary": "Carbamazepina (A): não tem eficácia na fibromialgia; e amitriptilina não é relaxante muscular.\n\nVenlafaxina e amitriptilina (B): a terceira deveria ser relaxante muscular, e amitriptilina é antidepressivo.\n\nCarisoprodol (D): não é opção recomendada na fibromialgia.",
    "reference": "SBR — Recomendações para o tratamento da fibromialgia, 2017; EULAR revised recommendations, 2017",
    "tags": [
      "fibromialgia",
      "pregabalina",
      "amitriptilina",
      "ciclobenzaprina"
    ]
  }
];
