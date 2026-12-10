// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5794;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 1120,
  "Clínica Médica": 1249,
  "Cirurgia": 1081,
  "Ginecologia e Obstetrícia": 1137,
  "Saúde Coletiva": 1039,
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
    "key": "PSU-GO",
    "label": "PSU-GO",
    "kind": "Residência",
    "years": "2025",
    "count": 100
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
  "Saúde Coletiva|MACKENZIE": 14,
  "Pediatria|PSU-GO": 20,
  "Ginecologia e Obstetrícia|PSU-GO": 20,
  "Clínica Médica|PSU-GO": 39,
  "Saúde Coletiva|PSU-GO": 5,
  "Cirurgia|PSU-GO": 16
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
    "id": "tp2023-34",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Homem, 70 anos, queixa-se de dispneia aos pequenos esforços e tosse com expectoração clara matinal há cerca de 2 anos. Não apresenta comorbidades, nem usava medicações previamente. Tabagista de 40 maços/ano. Há cerca de 3 dias houve piora da dispneia, agora presente em repouso, com aumento e mudança da expectoração para amarelada, febre referida com calafrios e perda do apetite. Determine o diagnóstico mais provável para o quadro agudo:",
    "options": [
      "(A) Pleurite aguda",
      "(B) Crise de asma",
      "(C) Exacerbação de DPOC",
      "(D) Tuberculose pulmonar"
    ],
    "correctAnswer": 2,
    "explanation": "Homem idoso com carga tabágica alta (40 maços-ano), dispneia progressiva e tosse produtiva matinal há 2 anos: é o quadro de DPOC, que se confirma com espirometria mostrando obstrução que não reverte com broncodilatador (VEF1/CVF menor que 0,70 pós-broncodilatador).\n\nNos últimos 3 dias houve piora aguda da dispneia, aumento do volume e purulência do escarro e febre. Essa piora aguda dos sintomas respiratórios além da variação do dia a dia é a exacerbação da DPOC, na maioria das vezes desencadeada por infecção respiratória. Aumento da dispneia, do volume e da purulência do escarro (critérios de Anthonisen) indicam antibiótico, além de broncodilatador de curta ação e corticoide sistêmico.",
    "commentary": "Pleurite aguda (A): o sintoma principal é dor torácica que piora com a respiração, que o paciente não tem; não explica a história de 2 anos.\n\nCrise de asma (B): a asma costuma começar na infância ou juventude, com sintomas variáveis e episódicos; um tabagista pesado de 70 anos com sintomas contínuos tem DPOC.\n\nTuberculose pulmonar (D): tosse por mais de 3 semanas com febre vespertina, sudorese noturna e emagrecimento; aqui a febre e a mudança do escarro surgiram de forma aguda, há 3 dias.",
    "tip": "Tabagista com tosse e dispneia crônicas que piora em dias, com mais escarro e escarro purulento = exacerbação de DPOC.",
    "reference": "GLOBAL INITIATIVE FOR CHRONIC OBSTRUCTIVE LUNG DISEASE. Global strategy for Diagnosis, Management and Prevention of Chronic Obstructive Pulmonary Disease 2023 REPORT.",
    "tags": [
      "pneumologia"
    ]
  },
  {
    "id": "tp2022-65",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Mulher, 30 anos, apresenta cefaleia pós-raquianestesia. Qual a conduta inicial recomendada?",
    "options": [
      "(A) Blood-patch imediato em enfermaria.",
      "(B) Blood-patch contraindicado pela idade.",
      "(C) Repouso no leito e hidratação cristaloide generosa.",
      "(D) Blood-patch imediato em UTI."
    ],
    "correctAnswer": 2,
    "explanation": "A cefaleia pós-raquianestesia ocorre porque o líquor vaza pelo orifício da dura-máter, a pressão liquórica cai e as estruturas sensíveis à dor são tracionadas. É típica a piora ao sentar ou ficar de pé e a melhora ao deitar. Mulheres jovens, agulhas mais calibrosas e cortantes e várias tentativas de punção aumentam o risco.\n\nA maioria dos casos melhora em poucos dias, e o tratamento inicial é conservador: repouso conforme o conforto, hidratação, analgésicos comuns e cafeína. Se a dor for incapacitante ou não ceder, indica-se o tampão sanguíneo peridural (blood patch), feito por anestesiologista em ambiente adequado, com injeção de sangue autólogo no espaço peridural.",
    "commentary": "Blood patch imediato na enfermaria (A): não é a primeira medida, fica para casos refratários ou muito incapacitantes; e é feito por anestesiologista, com técnica asséptica e ambiente apropriado.\n\nContraindicado pela idade (B): a idade não contraindica o procedimento; ser jovem é, na verdade, fator de risco para a cefaleia.\n\nBlood patch imediato na UTI pelo intensivista (D): não é a conduta inicial, a cefaleia pós-raqui não exige UTI e o procedimento é do anestesiologista.",
    "tip": "Cefaleia pós-raqui (piora em pé, alivia deitado): conservador primeiro; refratária, blood patch peridural.",
    "reference": "Manica, James - Anestesiologia - 4ª Ed.",
    "tags": [
      "anestesiologia"
    ]
  },
  {
    "id": "tp2022-82",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 32 anos, nuligesta, resultado de citologia oncótica: ASC-US (células escamosas atípicas de significado indeterminado). Conduta preconizada pelo Ministério da Saúde:",
    "options": [
      "(A) Repetir a colpocitologia em 6 meses.",
      "(B) Repetir a colpocitologia em 12 meses.",
      "(C) Fazer a colposcopia em 18 meses.",
      "(D) Colposcopia com biópsia dirigida."
    ],
    "correctAnswer": 0,
    "explanation": "ASC-US (atipias de células escamosas de significado indeterminado) é a alteração citológica mais frequente e, na maioria das vezes, corresponde a alterações transitórias ou lesões de baixo grau que regridem sozinhas. Só uma pequena parte esconde lesão de alto grau.\n\nPor isso, nas diretrizes brasileiras de rastreamento citológico (INCA/Ministério da Saúde), a conduta para mulheres de 30 anos ou mais com ASC-US é repetir a citologia em 6 meses. Se a repetição vier normal, faz-se outra em 6 meses e, com dois exames normais, ela volta ao rastreamento de rotina. Se a alteração persistir (ASC-US ou mais grave), encaminha-se para colposcopia. Entre 25 e 29 anos, o intervalo de repetição é de 12 meses.",
    "commentary": "Repetir em 12 meses (B): é o intervalo indicado para mulheres de 25 a 29 anos com ASC-US; esta paciente tem 32 anos.\n\nColposcopia em 18 meses (C): esse intervalo não existe nas diretrizes; a colposcopia é feita quando a atipia persiste na repetição, sem esperar tanto.\n\nColposcopia com biópsia de imediato (D): é a conduta para atipias mais suspeitas (ASC-H, lesão de alto grau, AGC); para um único ASC-US seria excesso de intervenção.",
    "tip": "ASC-US: 30 anos ou mais repete em 6 meses; 25 a 29 anos repete em 12 meses. Persistiu, colposcopia.",
    "reference": "Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, INCA 2016.",
    "tags": [
      "ginecologia geral",
      "rastreamento"
    ]
  },
  {
    "id": "tp2023-106",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Os estudos epidemiológicos podem se diferenciar em relação à unidade de análise (individual ou agregado), posicionamento do investigador (observacional ou de intervenção) e dimensão temporal (instantâneo/corte ou serial/longitudinal). Em relação aos tipos de estudos, assinale a alternativa correta seguindo, respectivamente, a sequência descrita no enunciado:",
    "options": [
      "(A) Estudos caso-controle: agregado; de intervenção; longitudinal.",
      "(B) Ensaios clínicos: individual; de intervenção; longitudinal.",
      "(C) Estudos transversais: agregado; observacional; longitudinal.",
      "(D) Estudos de coorte: individual; observacional; instantâneo."
    ],
    "correctAnswer": 1,
    "explanation": "No ensaio clínico, o pesquisador decide quem recebe a intervenção (estudo de intervenção ou experimental), analisa dados de cada participante (unidade individual) e acompanha os grupos ao longo do tempo até o desfecho (longitudinal). Por isso a alternativa B é a única com as três classificações corretas.\n\nVale fixar o quadro: ecológico é o desenho de unidade agregada; transversal é instantâneo; coorte, caso-controle e ensaio clínico envolvem a dimensão temporal; e só os ensaios são de intervenção.",
    "commentary": "Caso-controle (A): usa dados individuais e é observacional, pois o pesquisador não atribui a exposição; não é agregado nem de intervenção.\n\nTransversal (C): é individual e observacional, mas instantâneo, já que exposição e desfecho são medidos no mesmo momento; não é longitudinal nem agregado.\n\nCoorte (D): é individual e observacional, mas longitudinal, pois acompanha expostos e não expostos ao longo do tempo até o desfecho.",
    "tip": "Ensaio clínico = individual + intervenção + longitudinal. Ecológico é o agregado; transversal é o instantâneo.",
    "reference": "MEDRONHO, R.A (ed) Epidemiologia. 2 ed. São Paulo: Atheneu, 2011.",
    "tags": [
      "epidemiologia",
      "bioestatística"
    ]
  },
  {
    "id": "tp2021-4",
    "module": "Ciências Básicas",
    "text": "Paciente foi submetida a tratamento cirúrgico de câncer de mama e apresentou uma complicação denominada “escápula alada”, resultante de lesão do nervo:",
    "options": [
      "(A) Toracodorsal.",
      "(B) Peitoral medial.",
      "(C) Torácico longo.",
      "(D) Peitoral lateral."
    ],
    "correctAnswer": 2,
    "explanation": "A complicação de \"escápula alada\" resulta da lesão do nervo torácico longo (que inerva o músculo serrátil anterior), frequentemente decorrente de dissecção axilar na mastectomia.",
    "commentary": "Durante a mastectomia com linfadenectomia axilar, o nervo torácico longo (nervo de Bell) pode ser lesionado pelo curso anatômico rente à parede lateral do tórax. Sua lesão suspende o suprimento motor ao serrátil anterior, músculo responsável por ancorar a borda medial da escápula contra a parede torácica posterior.",
    "reference": "MOORE, K. et al. Anatomia orientada para a clínica. 8. ed. São Paulo: Guanabara Koogan, 2019. ROHEN, J. et al. Anatomy: A photographic atlas. 8th ed. Philidelphia: Schattauer, 2016.",
    "tags": [
      "anatomia",
      "ginecologia",
      "cirurgia"
    ]
  },
  {
    "id": "enamed-2026-61",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 46 anos, sem comorbidades e assintomática, procura Unidade Básica de Saúde para mostrar resultado de exame realizado para prevenção do câncer de colo uterino: teste de DNA-HPV oncogênico positivo para HPV 51. Informa ter realizado citologia oncótica há 1 ano, sem alterações.\n\nQual é a conduta inicial indicada nesse caso?",
    "options": [
      "(A) Repetir o teste de DNA-HPV oncogênico.",
      "(B) Solicitar citologia reflexa.",
      "(C) Encaminhar para colposcopia.",
      "(D) Indicar vacina contra o HPV."
    ],
    "correctAnswer": 1,
    "explanation": "Pela nova diretriz de rastreamento com teste DNA-HPV oncogênico: positivo para HPV 16 e/ou 18 → colposcopia direta; positivo para outros tipos oncogênicos (como o 51) → citologia reflexa (no mesmo material).\n\nSe a citologia reflexa for normal, repete-se o teste DNA-HPV em 1 ano; se alterada, encaminha-se para colposcopia.",
    "commentary": "Repetir o DNA-HPV é a conduta após citologia reflexa negativa. A colposcopia direta é para HPV 16/18. A vacina não trata infecção existente. (Gabarito preliminar do INEP.)",
    "reference": "INCA/Ministério da Saúde. Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero — Parte I: rastreamento organizado com DNA-HPV, 2024",
    "tags": [
      "ginecologia",
      "rastreamento",
      "câncer de colo uterino"
    ]
  },
  {
    "id": "hosbos2027-53",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "R.D.S., 30 anos, primigesta, idade gestacional de 12 semanas, vem em segunda consulta de pré natal com resultado de glicemia de jejum de 94 mg/dL.\n\nDe acordo com o resultado de glicemia, assinale a alternativa correta.",
    "options": [
      "(A) Deve-se solicitar o TOTG (teste oral de tolerância à glicose) com idade gestacional entre 24-28 semanas.",
      "(B) Trata-se de diabetes gestacional.",
      "(C) Trata-se de overt diabetes.",
      "(D) Deve-se solicitar a hemoglobina glicada para diagnóstico.",
      "(E) Deve-se introduzir insulina para controle glicêmico."
    ],
    "correctAnswer": 1,
    "explanation": "No protocolo brasileiro (OPAS/MS/Febrasgo/SBD, 2017), a glicemia de jejum colhida na primeira consulta (antes de 20 semanas) entre 92 e 125 mg/dL já define diabetes mellitus gestacional, sem necessidade de TOTG.\n\nCom 94 mg/dL, o diagnóstico é DMG. A conduta inicial é orientação nutricional, atividade física e automonitorização da glicemia.",
    "commentary": "TOTG com 24–28 semanas (A): reservado a quem tem jejum inicial < 92 mg/dL.\n\nOvert diabetes (C): exige jejum ≥ 126 mg/dL, HbA1c ≥ 6,5% ou glicemia aleatória ≥ 200 mg/dL.\n\nHbA1c para diagnóstico (D): não é usada para diagnosticar DMG.\n\nInsulina já (E): a primeira linha é dieta e atividade física; a insulina entra se a meta não for atingida.",
    "reference": "Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil — OPAS/MS/Febrasgo/SBD, 2017",
    "tags": [
      "obstetrícia",
      "diabetes mellitus gestacional",
      "pré-natal",
      "glicemia de jejum"
    ]
  },
  {
    "id": "scmbh2026-24",
    "topography": "4.1",
    "topic": "Cistite",
    "module": "Clínica Médica",
    "text": "Idosa de 68 anos, acamada por sequelas de AVC isquêmico, faz uso de sonda vesical há três semanas. A equipe de enfermagem relata sonolência, porém sem alteração importante do basal da paciente. Nega febre, dor lombar ou sintomas urinários. Exame físico: PA 128x76 mmHg, FC 84 bpm, SatO₂ 96%, afebril. Abdome flácido, bexiga não palpável. Exame de urina: leveduras ao microscópio; urocultura com 10⁵ UFC/mL de Candida albicans.\n\nQual a conduta MAIS adequada?",
    "options": [
      "(A) Iniciar fluconazol 200 mg ao dia por 14 dias.",
      "(B) Não tratar, manter a sonda.",
      "(C) Não tratar, apenas trocar ou retirar a sonda.",
      "(D) Caspofungina 70/50 mg por 14 dias."
    ],
    "correctAnswer": 2,
    "explanation": "Candidúria assintomática em paciente com sonda vesical de demora, sem febre nem sinais de infecção (a sonolência é basal).\n\nCandidúria assintomática não deve ser tratada, exceto em neutropênicos, recém-nascidos de baixo peso ou antes de procedimento urológico. A medida recomendada é remover ou trocar a sonda, o que resolve a maioria dos casos.",
    "commentary": "Fluconazol (A): sem indicação na candidúria assintomática.\n\nNão tratar e manter a sonda (B): a sonda é o fator de manutenção; deve ser retirada ou trocada.\n\nCaspofungina (D): equinocandinas têm baixa concentração urinária e não estão indicadas.",
    "reference": "IDSA — Clinical Practice Guideline for the Management of Candidiasis (2016)",
    "tags": [
      "infectologia",
      "candidúria",
      "sonda vesical",
      "infecção urinária"
    ]
  },
  {
    "id": "iog2026-41",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Considere um determinado teste diagnóstico de uma infecção sendo utilizado em uma cidade onde sua prevalência é 10%. O que se espera dos valores preditivos positivo (VPP), negativo (VPN) e da especificidade (E) deste teste, se ele for aplicado em outra cidade onde a prevalência da infecção é 20%?",
    "options": [
      "Aumentará; diminuirá; será mantida.",
      "Diminuirá; aumentará; aumentará.",
      "Diminuirá; aumentará; será mantida.",
      "Aumentará; aumentará; diminuirá."
    ],
    "correctAnswer": 0,
    "explanation": "Sensibilidade e especificidade são propriedades do teste e não mudam com a prevalência. Já os valores preditivos dependem dela: quando a prevalência sobe (de 10% para 20%), o VPP aumenta (um positivo tem mais chance de ser verdadeiro) e o VPN diminui (um negativo tem mais chance de ser falso).\n\nResposta: VPP aumenta, VPN diminui, especificidade mantida.",
    "commentary": "B: o VPP não diminui e a especificidade não aumenta com a prevalência.\n\nC: inverte o comportamento do VPP e do VPN.\n\nD: o VPN não aumenta, e a especificidade não muda.",
    "reference": "Fletcher — Epidemiologia Clínica / Medronho — Epidemiologia",
    "tags": [
      "epidemiologia clínica",
      "testes diagnósticos",
      "valor preditivo",
      "prevalência"
    ],
    "tip": "Prevalência ↑ → VPP ↑ e VPN ↓. Sensibilidade e especificidade não mudam."
  },
  {
    "id": "hpp2026-76",
    "topography": "14",
    "topic": "Emergências obstétricas",
    "module": "Ginecologia e Obstetrícia",
    "text": "São situações clínicas de urgência/emergência obstétrica que devem ser avaliadas em contexto hospitalar de acordo com o Manual de Gestação de Alto Risco 2022:",
    "options": [
      "Vômitos incoercíveis não responsivos ao tratamento e anemia grave (Hb <8,5 g/dl).",
      "Prurido gestacional e Suspeita de pielonefrite.",
      "Idade gestacional de 40 semanas ou mais e sinais premonitórios de eclâmpsia.",
      "Crise hipertensiva e suspeita de trombose venosa superficial."
    ],
    "correctAnswer": 1,
    "explanation": "O Manual de Gestação de Alto Risco (2022) lista as situações que exigem avaliação hospitalar de urgência. Entre elas estão o prurido gestacional (suspeita de colestase intra-hepática, com risco de óbito fetal) e a suspeita de pielonefrite (risco de sepse e de trabalho de parto prematuro, exigindo antibiótico venoso).\n\nAs duas condições da alternativa B estão na lista.",
    "commentary": "Anemia com Hb < 8,5 g/dL (A): a anemia grave que exige avaliação hospitalar é Hb < 7 g/dL (ou sintomática).\n\nIdade gestacional de 40 semanas (C): o critério é IG ≥ 41 semanas.\n\nTrombose venosa superficial (D): o critério é a suspeita de trombose venosa profunda.",
    "reference": "Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "urgências obstétricas",
      "colestase gestacional",
      "pielonefrite na gestação"
    ],
    "tip": "Alto risco 2022: prurido, pielonefrite, Hb < 7, IG ≥ 41 sem, suspeita de TVP → hospital."
  },
  {
    "id": "famema2026-17",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Homem, 24 anos, previamente saudável, refere dor periumbilical há 12 horas que migrou para fossa ilíaca direita, acompanhada de anorexia, náuseas e febre (37,8 °C). À inspeção: dor à palpação e defesa localizada em FID, sinal de Blumberg positivo. Leucócitos 18.500/mm³ com desvio à esquerda; PCR levemente elevada.\n\nQual é a conduta mais adequada nesse cenário?",
    "options": [
      "Internar, analgesia e observar 48 horas antes de decidir cirurgia.",
      "Solicitar TC abdominopélvico com contraste e operar somente se confirmado por imagem.",
      "Realizar apendicectomia laparoscópica sem necessidade de exame de imagem adicional.",
      "Iniciar antibioticoterapia e programar apendicectomia eletiva em 2 – 4 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "Homem jovem com dor periumbilical que migrou para a fossa ilíaca direita, anorexia, náuseas, febre, defesa e Blumberg positivo, com leucocitose e desvio: quadro clássico de apendicite aguda (escore de Alvarado alto, cerca de 9). Com diagnóstico clínico claro, não é preciso exame de imagem; a conduta é apendicectomia, de preferência laparoscópica, com antibiótico profilático.\n\nImagem fica para casos duvidosos, mulheres em idade fértil, idosos, crianças e suspeita de complicação.",
    "commentary": "Observar 48 horas (A): atrasar a cirurgia aumenta o risco de perfuração.\n\nTC obrigatória (B): em homem jovem com quadro típico, a TC apenas atrasa a cirurgia e expõe a radiação.\n\nAntibiótico e apendicectomia de intervalo (D): a cirurgia tardia é para plastrão ou abscesso; na apendicite não complicada a opção não operatória com antibiótico existe, mas com recidiva alta e não com cirurgia programada em 2–4 semanas.",
    "tip": "Apendicite com quadro típico em homem jovem (Alvarado ≥ 7): cirurgia sem necessidade de imagem.",
    "reference": "Di Saverio S et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg, 2020.",
    "tags": [
      "apendicite aguda",
      "escore de Alvarado",
      "apendicectomia laparoscópica"
    ]
  },
  {
    "id": "famerp2026-56",
    "topography": "1.5",
    "topic": "Nódulos tireoidianos",
    "module": "Clínica Médica",
    "text": "Paciente de 38 anos, gênero feminino, procura atendimento ambulatorial após realizar Ultrassom de tireoide feito pelo histórico familiar de carcinoma papilífero com evidência de nódulo tireoidiano de 0,9x0,7x0,6cm, em lobo esquerdo, TIRADS 5. Clinicamente está assintomática.\n\nQual deve ser a conduta correta neste momento?",
    "options": [
      "Cintilografia de tireoide",
      "PAAF guiada por US",
      "Dosagem de TSH",
      "Ultrassom anual"
    ],
    "correctAnswer": 3,
    "explanation": "Nódulo de 0,9 cm, TI-RADS 5 (altamente suspeito), em paciente assintomática. Pelo ACR TI-RADS, a PAAF no TR5 está indicada a partir de 1,0 cm; entre 0,5 e 0,9 cm, recomenda-se seguimento ultrassonográfico (anual, por até 5 anos). Por isso o gabarito escolheu o ultrassom anual.\n\nO histórico familiar de carcinoma papilífero aumenta o risco e, em algumas diretrizes, permite considerar PAAF em nódulos suspeitos menores, mas não muda a recomendação de base do TI-RADS. O TSH também faz parte da avaliação inicial de qualquer nódulo.",
    "commentary": "Cintilografia (A): só é indicada se o TSH estiver baixo (para identificar nódulo hiperfuncionante).\n\nPAAF (B): pelo ACR TI-RADS, no TR5 a punção é indicada a partir de 1 cm; abaixo disso, seguimento.\n\nDosagem de TSH (C): é feita na avaliação inicial de todo nódulo, mas não é a conduta que a questão pede para o nódulo TR5 subcentimétrico.",
    "alert": "Questão com nuance: o TSH deve ser dosado em todo nódulo, e o histórico familiar de câncer de tireoide é fator de risco que algumas diretrizes consideram para punção de nódulos suspeitos menores. O gabarito oficial é D (ultrassom anual pelo ACR TI-RADS).",
    "tip": "ACR TI-RADS PAAF: TR3 ≥ 2,5 cm; TR4 ≥ 1,5 cm; TR5 ≥ 1,0 cm. TR5 entre 0,5 e 0,9 cm = USG anual.",
    "reference": "Tessler FN et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS): White Paper. J Am Coll Radiol, 2017. Haugen BR et al. 2015 ATA Guidelines for thyroid nodules and differentiated thyroid cancer.",
    "tags": [
      "nódulo tireoidiano",
      "TI-RADS",
      "PAAF",
      "câncer de tireoide"
    ]
  },
  {
    "id": "amrigs2025-38",
    "module": "Cirurgia",
    "text": "Sobre os hormônios dos eixos enteroencefálico e enteroinsular e a cirurgia bariátrica, assinale a alternativa correta.",
    "options": [
      "A grelina é produzida pelas células parietais do corpo gástrico.",
      "GLP-1 promove redução do esvaziamento gástrico.",
      "Após bypass gástrico, ocorre redução da expressão de PYY.",
      "A liberação de NPY não é influenciada pela grelina circulante."
    ],
    "correctAnswer": 1,
    "explanation": "O GLP-1, liberado pelas células L do íleo distal e do cólon, retarda o esvaziamento gástrico, aumenta a saciedade e estimula a secreção de insulina dependente de glicose (efeito incretina). Após o bypass gástrico, o alimento chega mais rápido ao íleo e o GLP-1 aumenta, o que contribui para a perda de peso e a melhora do diabetes.",
    "commentary": "Grelina das células parietais (A): é produzida pelas células X/A (P/D1) oxínticas do fundo gástrico, não pelas parietais.\n\nRedução de PYY após bypass (C): o PYY (também das células L) aumenta após o bypass.\n\nNPY independente da grelina (D): a grelina estimula neurônios NPY/AgRP do núcleo arqueado, aumentando a fome.",
    "reference": "Sabiston — Tratado de Cirurgia (cirurgia bariátrica e metabólica)",
    "tags": [
      "cirurgia bariátrica",
      "GLP-1",
      "grelina",
      "PYY",
      "incretinas"
    ],
    "tip": "Bypass: sobem GLP-1 e PYY, cai a grelina."
  },
  {
    "id": "cerman2025-57",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher 30 anos, diabética com vasculopatia, deseja iniciar anticoncepção. Não quer em nenhuma hipótese usar DIU. De acordo com os critérios de elegibilidade da OMS (2015), a conduta adequada é prescrever:",
    "options": [
      "(A) anel vaginal",
      "(B) Injetável mensal",
      "(C) adesivo semanal",
      "(D) Implante de etonogestrel"
    ],
    "correctAnswer": 3,
    "explanation": "Diabetes com vasculopatia contraindica métodos com estrogênio (categoria 3/4 da OMS). Os métodos só de progestagênio são preferíveis: o implante de etonogestrel é categoria 2 (benefício maior que o risco) e é muito eficaz. Como a paciente recusa DIU, o implante é a melhor opção.",
    "commentary": "Anel vaginal (A): contém estrogênio — categoria 3/4.\n\nInjetável mensal (B): combinado (estrogênio + progestagênio) — categoria 3/4.\n\nAdesivo semanal (C): contém estrogênio — categoria 3/4.",
    "reference": "OMS — Critérios Médicos de Elegibilidade para Uso de Métodos Anticoncepcionais, 5ª ed. (2015)",
    "tags": [
      "contracepção",
      "critérios de elegibilidade da OMS",
      "diabetes",
      "implante de etonogestrel"
    ]
  },
  {
    "id": "enare2025-34",
    "module": "Cirurgia",
    "text": "O escore BISAP tem sido amplamente utilizado na avaliação prognóstica da pancreatite aguda.\n\nDentre os critérios abaixo, o único que NÃO faz parte desse escore é:",
    "options": [
      "presença de derrame pleural",
      "glicemia maior que 200 mg/dL",
      "ureia nitrogenada sérica maior que 25 mg/dL",
      "idade maior que 60 anos",
      "alteração do estado mental"
    ],
    "correctAnswer": 1,
    "explanation": "O BISAP (Bedside Index for Severity in Acute Pancreatitis) é um escore simples, aplicado nas primeiras 24 horas, com 5 critérios (1 ponto cada): BUN > 25 mg/dL, Impaired mental status (alteração do estado mental), SIRS (≥ 2 critérios), Age > 60 anos e Pleural effusion (derrame pleural). Pontuação ≥ 3 indica maior risco de mortalidade. A glicemia > 200 mg/dL faz parte dos critérios de Ranson (admissão), não do BISAP.",
    "commentary": "Derrame pleural (A), ureia nitrogenada > 25 mg/dL (C), idade > 60 anos (D) e alteração do estado mental (E): todos fazem parte do BISAP. O único critério que não pertence ao escore é a glicemia > 200 mg/dL (B).\n\nGabarito oficial do ENARE 2025.",
    "reference": "Wu BU et al. The early prediction of mortality in acute pancreatitis (BISAP), Gut 2008",
    "tags": [
      "pancreatite aguda",
      "BISAP",
      "escores prognósticos",
      "gastroenterologia"
    ],
    "tip": "BISAP = BUN, Impaired mental status, SIRS, Age > 60, Pleural effusion."
  },
  {
    "id": "fubog2025-70",
    "module": "Ginecologia e Obstetrícia",
    "text": "A principal função da progesterona durante a fase lútea do ciclo menstrual é:",
    "options": [
      "Manter o corpo lúteo",
      "Organizar as glândulas endometriais e cessar as mitoses",
      "Promover a proliferação do endométrio",
      "Estimular a secreção de FSH"
    ],
    "correctAnswer": 1,
    "explanation": "Na fase lútea, a progesterona produzida pelo corpo lúteo transforma o endométrio proliferativo em secretor: interrompe as mitoses estimuladas pelo estrogênio, organiza e torna tortuosas as glândulas, que passam a secretar glicogênio, e torna o estroma edemaciado — preparando o endométrio para a implantação.",
    "commentary": "Manter o corpo lúteo (A): quem mantém o corpo lúteo é o LH e, na gestação, o hCG.\n\nPromover a proliferação do endométrio (C): é função do estrogênio na fase folicular.\n\nEstimular a secreção de FSH (D): a progesterona exerce feedback negativo sobre as gonadotrofinas.",
    "reference": "Speroff – Endocrinologia Ginecológica Clínica e Infertilidade, 9ª ed.",
    "tags": [
      "ciclo menstrual",
      "progesterona",
      "fase lútea",
      "fisiologia"
    ],
    "tip": "Estrogênio prolifera; progesterona organiza (endométrio secretor)."
  },
  {
    "id": "viv2026-62",
    "module": "Ginecologia e Obstetrícia",
    "text": "O principal mecanismo de ação dos anticoncepcionais orais combinados (estrogênio e progestagênio) na prevenção da gravidez é:",
    "options": [
      "Inibição da ovulação através da supressão das gonadotrofinas",
      "Alteração do muco cervical, tornando-o hostil aos espermatozoides",
      "Atrofia do endométrio, impedindo a implantação",
      "Redução da motilidade tubária"
    ],
    "correctAnswer": 0,
    "explanation": "O principal mecanismo dos contraceptivos orais combinados é a inibição da ovulação: estrogênio e progestagênio suprimem a secreção de GnRH, FSH e LH (sobretudo o pico de LH). Mecanismos adicionais incluem espessamento do muco cervical e alterações endometriais.",
    "commentary": "Alteração do muco cervical (B): é mecanismo secundário nos combinados (e principal nas minipílulas).\n\nAtrofia endometrial (C) e redução da motilidade tubária (D): são efeitos complementares, não o principal mecanismo.",
    "reference": "Speroff – Endocrinologia Ginecológica Clínica e Infertilidade; Febrasgo – Anticoncepção hormonal combinada",
    "tags": [
      "anticoncepcional oral combinado",
      "mecanismo de ação",
      "anticoncepção"
    ],
    "tip": "ACO combinado: inibe a ovulação (bloqueia o pico de LH)."
  },
  {
    "id": "hcpa2025-86",
    "module": "Saúde Coletiva",
    "text": "Um serviço para ser considerado de Atenção Primária à Saúde necessita apresentar alguns atributos, os quais podem ser divididos em essenciais ou derivados. Em uma UBS em condições precárias de atendimento, tais como horário limitado de agendamento, ausência de prontuários para registro das consultas e não disponibilidade de materiais para procedimentos cirúrgicos ambulatoriais, quais atributos estão sendo comprometidos respectivamente?",
    "options": [
      "Acesso, equidade e integralidade do cuidado",
      "Acesso, longitudinalidade e integralidade do cuidado",
      "Coordenação do cuidado, longitudinalidade e competência cultural",
      "Coordenação do cuidado, longitudinalidade e orientação comunitária"
    ],
    "correctAnswer": 1,
    "explanation": "Pelos atributos da APS (Starfield): horário restrito de agendamento compromete o acesso de primeiro contato; a ausência de prontuários compromete a longitudinalidade (e a coordenação), pois impede o acompanhamento ao longo do tempo; e a falta de materiais para procedimentos ambulatoriais compromete a integralidade (oferta de serviços que a APS deve resolver).",
    "commentary": "Acesso, equidade e integralidade (A): equidade não é atributo da APS de Starfield, e a falta de prontuário afeta a longitudinalidade.\n\nCoordenação, longitudinalidade e competência cultural (C) e coordenação, longitudinalidade e orientação comunitária (D): o horário limitado afeta o acesso, e a falta de materiais afeta a integralidade.",
    "reference": "Starfield B. Atenção Primária (UNESCO/MS, 2002)",
    "tags": [
      "atributos da atenção primária",
      "acesso",
      "longitudinalidade",
      "integralidade"
    ],
    "tip": "Horário → acesso; prontuário → longitudinalidade; materiais → integralidade."
  },
  {
    "id": "hiae2026-32",
    "module": "Pediatria",
    "text": "Menina de 1 ano e 8 meses, previamente saudável, apresenta febre há 3 dias, irritabilidade, recusa alimentar e vômitos isolados. Ao exame: mau estado geral, febril (38,8 °C), taquicárdica, com dor à palpação do flanco esquerdo. Exames: leucocitose de 16.000/mm³ com neutrofilia, leucocitúria +++, hematúria microscópica e nitrito positivo. Urocultura colhida por cateterismo, com antibiograma em 72 horas.\n\nQual o manejo terapêutico apropriado?",
    "options": [
      "(A) Ceftriaxona intravenosa e troca para antibiótico oral após 48 horas sem febre.",
      "(B) Cefalexina por via oral por 10 dias, com reavaliação ambulatorial em 48 horas.",
      "(C) Manutenção de suporte clínico até que saia o resultado da urocultura.",
      "(D) Ciprofloxacino por via intravenosa até que saia o resultado da urocultura."
    ],
    "correctAnswer": 0,
    "explanation": "Lactente com febre, dor em flanco e urina infecciosa: pielonefrite aguda. Em mau estado geral, com vômitos e recusa alimentar, indica-se antibiótico parenteral (ceftriaxona ou outra cefalosporina de 3ª geração) logo após a coleta da urocultura, com transição para via oral guiada pelo antibiograma após melhora clínica e 24–48 horas afebril, completando 7–14 dias.",
    "commentary": "Cefalexina oral (B): cefalosporina de 1ª geração com cobertura e concentração renal insuficientes para pielonefrite em criança toxemiada que vomita.\n\nAguardar a urocultura (C): o atraso do antibiótico na pielonefrite aumenta o risco de cicatriz renal.\n\nCiprofloxacino IV (D): fluoroquinolonas não são primeira escolha em pediatria; ficam para situações de resistência.",
    "reference": "SBP — Infecção do trato urinário na infância (Departamento de Nefrologia, 2021); AAP — Urinary Tract Infection Clinical Practice Guideline (2011, reafirmada 2016)",
    "tags": [
      "infecção do trato urinário",
      "pielonefrite",
      "nefrologia pediátrica",
      "ceftriaxona"
    ]
  },
  {
    "id": "hosbos2026-4",
    "module": "Cirurgia",
    "text": "Mulher de 42 anos, previamente hígida, procura pronto-socorro com dor intensa em hipocôndrio direito, febre (38,7 ºC) e icterícia progressiva. Ao exame: pressão arterial: 100 × 60 mmHg, FC: 110 bpm. Laboratório: leucocitose e bilirrubina total de 6 mg/dL. Ultrassonografia: vesícula com cálculos e dilatação de vias biliares intra e extra-hepáticas.\n\nQual é a conduta inicial mais apropriada nesse caso?",
    "options": [
      "(A) Colecistectomia laparoscópica de urgência.",
      "(B) Antibioticoterapia venosa e CPRE para descompressão biliar, seguida de colecistectomia.",
      "(C) Hidratação venosa, antibioticoterapia e analgesia potente com opioides.",
      "(D) Cirurgia aberta imediata para exploração da via biliar.",
      "(E) Radioterapia adjuvante."
    ],
    "correctAnswer": 1,
    "explanation": "Febre, dor em hipocôndrio direito e icterícia (tríade de Charcot), com hipotensão relativa e taquicardia, colelitíase e dilatação de vias biliares: colangite aguda por coledocolitíase. A conduta é antibiótico venoso e drenagem biliar por CPRE, seguida de colecistectomia após a resolução.",
    "commentary": "Colecistectomia de urgência (A): não resolve a obstrução do colédoco no paciente séptico.\n\nApenas suporte e analgesia (C): sem drenagem, a colangite progride para sepse.\n\nCirurgia aberta imediata (D): tem morbidade muito maior que a CPRE.\n\nRadioterapia (E): não tem papel.",
    "reference": "Tokyo Guidelines 2018 (TG18) — colangite aguda / ASGE Guideline on choledocholithiasis (2019)",
    "tags": [
      "cirurgia geral",
      "vias biliares",
      "colangite aguda",
      "CPRE"
    ]
  },
  {
    "id": "hob2025-97",
    "module": "Saúde Coletiva",
    "text": "A alternativa que apresenta um exemplo de índice multidimensional é:",
    "options": [
      "(A) Taxa de natalidade.",
      "(B) Coeficiente de mortalidade infantil.",
      "(C) Índice de Massa Corporal (IMC).",
      "(D) Proporção de casos de uma doença específica."
    ],
    "correctAnswer": 2,
    "explanation": "Pela banca, o IMC é um índice que combina duas dimensões (peso e altura) num único valor; por isso foi tomado como exemplo de índice multidimensional entre as opções. As demais alternativas são coeficientes ou proporções de uma única dimensão.",
    "commentary": "Taxa de natalidade (A): coeficiente simples (nascidos vivos ÷ população).\n\nMortalidade infantil (B): coeficiente simples (óbitos de menores de 1 ano ÷ nascidos vivos).\n\nProporção de casos de uma doença (D): proporção simples.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "indicadores de saúde",
      "índices compostos"
    ]
  },
  {
    "id": "vida2026-5",
    "module": "Clínica Médica",
    "text": "Paciente com polidipsia, poliúria e fadiga é diagnosticado com DM2, apresentando HbA1c = 7,2 %. Inicia-se metformina como terapia de primeira linha. Nessa situação, a HbA1c e o fármaco utilizado caracterizam, respectivamente:",
    "options": [
      "(A) Marcador exclusivo de hipoglicemia e agonista β₂-adrenérgico broncodilatador.",
      "(B) Índice isolado de função renal e inibidor direto da dipeptidil peptidase-4.",
      "(C) Critério diagnóstico de DM com HbA1c ≥ 6,5 % e ativador de AMPK com redução da produção hepática de glicose.",
      "(D) Critério de pré-diabetes com HbA1c < 6,5 % e bloqueador de canais de sódio dependentes de voltagem."
    ],
    "correctAnswer": 2,
    "explanation": "HbA1c ≥ 6,5% é critério diagnóstico de diabetes (7,2% confirma o DM2). A metformina, primeira linha, ativa a AMPK no fígado e reduz a gliconeogênese (produção hepática de glicose), além de melhorar a sensibilidade periférica à insulina.",
    "commentary": "Marcador de hipoglicemia e agonista β₂ (A): a HbA1c reflete a glicemia média de 3 meses; agonista β₂ é broncodilatador.\n\nFunção renal e inibidor de DPP-4 (B): a HbA1c não avalia o rim; a sitagliptina é que inibe DPP-4.\n\nPré-diabetes e bloqueador de sódio (D): pré-diabetes é 5,7–6,4%, e a metformina não atua em canais de sódio.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes (2024)",
    "tags": [
      "endocrinologia",
      "diabetes tipo 2",
      "metformina",
      "hemoglobina glicada"
    ]
  },
  {
    "id": "habm2026-78",
    "module": "Saúde Coletiva",
    "text": "Gestante de 28 anos, 24 semanas, comparece à consulta de pré-natal. Refere ter recebido todas as vacinas da infância, incluindo hepatite B. Não lembra de reforço de dT nos últimos anos. Não recebeu nenhuma vacina durante a gestação atual. De acordo com as recomendações do PNI, quais vacinas devem ser aplicadas neste momento?",
    "options": [
      "(A) Influenza e dTpa (tríplice bacteriana acelular do adulto), independentemente do histórico vacinal prévio.",
      "(B) Influenza, dTpa e hepatite B obrigatoriamente, pois a gestante sempre deve receber reforço desta última.",
      "(C) Apenas dTpa, pois a gestante já recebeu todas as demais vacinas anteriormente.",
      "(D) Influenza, dTpa e tríplice viral, pois gestantes são grupo de risco para sarampo."
    ],
    "correctAnswer": 0,
    "explanation": "Toda gestante deve receber dTpa a cada gestação (a partir de 20 semanas), independentemente de vacinas anteriores, para proteger o recém-nascido contra coqueluche, e influenza em qualquer idade gestacional na campanha. Com hepatite B completa, não precisa de reforço; vacinas de vírus vivo (tríplice viral) são contraindicadas na gestação.",
    "commentary": "Hepatite B obrigatória (B): com esquema completo documentado não há reforço.\n\nApenas dTpa (C): a influenza também é indicada.\n\nTríplice viral (D): vacina de vírus vivo atenuado, contraindicada na gestação.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação da Gestante / FEBRASGO",
    "tags": [
      "obstetrícia",
      "vacinação na gestação",
      "dTpa",
      "influenza"
    ]
  },
  {
    "id": "iamspe2025-61",
    "module": "Pediatria",
    "text": "O reflexo de Moro é avaliado rotineiramente no exame neurológico do recém-nascido. Qual achado observado durante a avaliação desse reflexo sugere anormalidade neurológica?",
    "options": [
      "Abertura simétrica dos braços seguida de flexão dos cotovelos.",
      "Resposta ausente unilateralmente, com movimento normal do membro contralateral.",
      "Presença do reflexo até os 4 meses de idade, com resposta simétrica.",
      "Resposta exagerada, com movimentos amplos e prolongados.",
      "Ausência bilateral do reflexo imediatamente após o nascimento."
    ],
    "correctAnswer": 4,
    "explanation": "A ausência bilateral do reflexo de Moro ao nascimento sugere depressão grave do sistema nervoso central (encefalopatia hipóxico-isquêmica, hemorragia, sedação). É o achado de maior gravidade neurológica entre as opções.",
    "commentary": "Abertura simétrica com flexão (A): é a resposta normal.\n\nAusência unilateral (B): também é anormal, mas sugere lesão periférica (plexo braquial, fratura de clavícula ou úmero), não do SNC.\n\nPresente até 4 meses (C): normal; desaparece entre 4 e 6 meses.\n\nResposta exagerada (D): pode ocorrer em hiperexcitabilidade, mas é menos específica.",
    "alert": "A ausência unilateral (B) também é anormal; o gabarito priorizou a ausência bilateral por indicar comprometimento central.",
    "tip": "Moro ausente bilateral = SNC; assimétrico = plexo braquial ou fratura.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Exame neurológico do RN.",
    "tags": [
      "reflexo de Moro",
      "recém-nascido",
      "exame neurológico",
      "reflexos primitivos"
    ]
  },
  {
    "id": "icci2026-43",
    "module": "Ginecologia e Obstetrícia",
    "text": "Avalie as seguintes condições: I- Obesidade. II- Histerectomia. III- Nuliparidade. IV- Idade avançada.\n\nQuais delas são consideradas fatores de risco para o prolapso de órgãos pélvicos?",
    "options": [
      "Apenas I e IV.",
      "Apenas I e III.",
      "Apenas II, III e IV.",
      "Apenas I, II e IV."
    ],
    "correctAnswer": 3,
    "explanation": "Fatores de risco para prolapso de órgãos pélvicos: paridade (principalmente parto vaginal), idade avançada, obesidade, histerectomia prévia, constipação, tosse crônica e doenças do colágeno. Nuliparidade não é fator de risco, ao contrário: é protetora.",
    "commentary": "Apenas I e IV (A): omite a histerectomia.\n\nApenas I e III (B): inclui a nuliparidade, que não é fator de risco.\n\nApenas II, III e IV (C): inclui a nuliparidade e exclui a obesidade.",
    "tip": "Prolapso: parto vaginal é o principal fator de risco.",
    "reference": "FEBRASGO — Prolapso de órgãos pélvicos, 2021.",
    "tags": [
      "prolapso de órgãos pélvicos",
      "fatores de risco",
      "uroginecologia",
      "ginecologia"
    ]
  },
  {
    "id": "into2026-45",
    "module": "Saúde Coletiva",
    "text": "Um estudo mostrou que uma nova vacina reduziu a incidência de uma doença em 80% em uma população.\n\nCom base nessa situação hipotética, é correto afirmar que esse é um exemplo de um tipo de medida epidemiológica denominado:",
    "options": [
      "Risco relativo.",
      "Incidência cumulativa.",
      "Redução de risco relativo.",
      "Redução de risco absoluto.",
      "Prevalência."
    ],
    "correctAnswer": 2,
    "explanation": "A redução de risco relativo (RRR) é a proporção do risco basal que a intervenção elimina: RRR = (risco no controle − risco no tratado) / risco no controle = 1 − RR. 'Reduziu a incidência em 80%' corresponde a RRR de 80% (RR = 0,2) — no caso de vacinas, isso é a eficácia vacinal.",
    "commentary": "Risco relativo (A): seria 0,2 (risco no vacinado / risco no não vacinado), não a redução percentual.\n\nIncidência cumulativa (B): proporção de casos novos em um período, uma medida de frequência.\n\nRedução de risco absoluto (D): diferença absoluta entre os riscos (ex.: 10% − 2% = 8%), não expressa em percentual do risco basal.\n\nPrevalência (E): proporção de casos existentes em um momento.",
    "reference": "Medronho – Epidemiologia (2ª ed.); Fletcher – Epidemiologia Clínica (5ª ed.)",
    "tags": [
      "redução de risco relativo",
      "medidas de associação",
      "eficácia vacinal",
      "epidemiologia"
    ],
    "tip": "'Reduziu em X%' = RRR; eficácia vacinal = 1 − RR."
  },
  {
    "id": "ipsemg2025-82",
    "module": "Pediatria",
    "text": "Quais são os critérios clínicos para diagnóstico de sepse neonatal, e qual é a importância de sua identificação precoce?",
    "options": [
      "Febre, taquicardia e irritabilidade, com baixa importância clínica.",
      "Hipotermia, letargia e apneia, indicando necessidade de tratamento imediato devido ao risco de complicações graves.",
      "Tosse, febre e dor de garganta, indicando infecção leve.",
      "Úlceras na boca e diarreia, que sugerem doenças virais."
    ],
    "correctAnswer": 1,
    "explanation": "A sepse neonatal tem manifestações inespecíficas: instabilidade térmica (hipotermia é mais comum que febre em RN, sobretudo prematuros), letargia/hipoatividade, apneia, dificuldade alimentar, desconforto respiratório, má perfusão, icterícia e distensão abdominal. A identificação precoce é crucial, pois a progressão para choque e meningite é rápida; inicia-se antibiótico empírico (ampicilina + gentamicina na precoce) após culturas.",
    "commentary": "Febre, taquicardia e irritabilidade de baixa importância (A): a sepse neonatal é grave e de alta mortalidade.\n\nTosse e dor de garganta (C): sintomas de IVAS em crianças maiores.\n\nÚlceras orais e diarreia (D): sugerem outras infecções virais, não os sinais típicos de sepse.",
    "reference": "Ministério da Saúde – Atenção à Saúde do Recém-Nascido, vol. 2 (2014); SBP",
    "tags": [
      "sepse neonatal",
      "neonatologia",
      "pediatria"
    ],
    "tip": "RN: sepse dá hipotermia, letargia e apneia — tratar cedo."
  },
  {
    "id": "iscmsp2026-15",
    "module": "Clínica Médica",
    "text": "Analisando-se grande número de pacientes com doença renal crônica, é mais provável nestes casos, dentre os abaixo, o achado de",
    "options": [
      "hipofosfatemia.",
      "plaquetopenia.",
      "hipoparatireoidismo.",
      "aumento da resistência à insulina.",
      "redução do ânion gap."
    ],
    "correctAnswer": 3,
    "explanation": "A uremia induz resistência periférica à insulina (toxinas urêmicas, acidose, inflamação, deficiência de vitamina D), e ela aparece mesmo em estágios moderados da DRC. Paradoxalmente, nos estágios avançados há tendência a hipoglicemia em diabéticos porque a depuração renal da insulina cai.",
    "commentary": "Hipofosfatemia (A): na DRC o fósforo se acumula (hiperfosfatemia).\n\nPlaquetopenia (B): na uremia há disfunção plaquetária (sangramento), com contagem geralmente normal.\n\nHipoparatireoidismo (C): o típico é hiperparatireoidismo secundário.\n\nRedução do ânion-gap (E): a acidose da DRC avançada aumenta o ânion-gap.",
    "reference": "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD",
    "tags": [
      "doença renal crônica",
      "resistência à insulina",
      "uremia"
    ],
    "tip": "DRC: resistência à insulina, mas menor depuração de insulina (hipoglicemia em diabéticos)."
  },
  {
    "id": "mackenzie2026-59",
    "module": "Pediatria",
    "text": "Dois irmãos, um de 4 anos e outro de 9 anos, são trazidos à consulta pediátrica de rotina, sem queixas. Seus dados antropométricos foram aferidos e plotados nos gráficos de crescimento. O menino de 4 anos encontrava-se com o índice de massa corporal (IMC) entre o escore Z +1 e +2; o de 9 anos, com o IMC acima do escore Z +3.\n\nAs classificações do IMC do menino de 4 anos e do de 9 anos são, respectivamente, de",
    "options": [
      "risco de sobrepeso e sobrepeso.",
      "risco de sobrepeso e obesidade grave.",
      "obesidade e obesidade grave.",
      "sobrepeso e obesidade.",
      "obesidade grave e obesidade."
    ],
    "correctAnswer": 1,
    "explanation": "Pelas curvas da OMS, até 5 anos: escore Z entre +1 e +2 é risco de sobrepeso, entre +2 e +3 é sobrepeso, > +3 é obesidade. De 5 a 19 anos: entre +1 e +2 é sobrepeso, entre +2 e +3 é obesidade, > +3 é obesidade grave. Assim, o menino de 4 anos tem risco de sobrepeso e o de 9 anos, obesidade grave.",
    "commentary": "Risco de sobrepeso e sobrepeso (A): o de 9 anos, acima de +3, tem obesidade grave.\n\nObesidade e obesidade grave (C) e obesidade grave e obesidade (E): a classificação do menino de 4 anos está errada.\n\nSobrepeso e obesidade (D): aplica os pontos de corte das duas faixas etárias de forma trocada.",
    "reference": "Ministério da Saúde – Orientações para a coleta e análise de dados antropométricos (SISVAN); SBP – Manual de Avaliação Nutricional, 2021",
    "tags": [
      "obesidade infantil",
      "IMC",
      "curvas de crescimento",
      "escore Z",
      "puericultura"
    ],
    "tip": "IMC/idade: < 5 anos o mesmo escore Z vale uma categoria abaixo (risco de sobrepeso → sobrepeso → obesidade)."
  }
];
