// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 5969;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 1157,
  "Clínica Médica": 1285,
  "Cirurgia": 1116,
  "Ginecologia e Obstetrícia": 1173,
  "Saúde Coletiva": 1070,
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
    "years": "2025",
    "count": 100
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
  "Pediatria|PSU-GO": 20,
  "Ginecologia e Obstetrícia|PSU-GO": 20,
  "Clínica Médica|PSU-GO": 39,
  "Saúde Coletiva|PSU-GO": 5,
  "Cirurgia|PSU-GO": 16,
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
    "id": "tp2022-23",
    "topography": "1.3",
    "topic": "Amigdalite/faringoamigdalite",
    "module": "Clínica Médica",
    "text": "Paciente masculino, 21 anos, procura atendimento médico com o seguinte quadro: febre há 4 dias, linfonodos cervicais fibroelásticos bilateral, discreta hepatomegalia. Hemograma: 12.000 leucócitos, sendo 55% de linfócitos e 11% de linfócitos atípicos. Qual a melhor opção diagnóstica?",
    "options": [
      "(A) Adenite bacteriana",
      "(B) Linfoma não Hodgkin",
      "(C) Tuberculose ganglionar",
      "(D) Síndrome da mononucleose"
    ],
    "correctAnswer": 3,
    "explanation": "Linfocitose com atipia linfocitária associada a febre e linfonodomegalia cervical em jovem é característico de mononucleose.",
    "commentary": "Esta questão caracteriza a síndrome da mononucleose: jovem com febre aguda, linfonodos cervicais fibroelásticos bilaterais e linfocitose com atipia.",
    "reference": "Infectologia. Bases clínicas e tratamento Reinaldo Salomão, edição 2017",
    "tags": [
      "infectologia",
      "hematologia"
    ]
  },
  {
    "id": "tp2022-70",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Politrauma com respiração ruidosa, hipertimpanismo à direita, choque, percussão pulmonar alterada e sínfise púbica alargada. Próximo passo?",
    "options": [
      "(A) Toracostomia de alívio e via aérea definitiva.",
      "(B) Fechamento de pelve e transfusão massiva.",
      "(C) Via aérea definitiva, drenagem torácica à direita e fechamento de pelve.",
      "(D) Via aérea, toracostomia de alívio e aguardar exames para fechar pelve."
    ],
    "correctAnswer": 2,
    "explanation": "O ABCDE exige: A (via aérea definitiva pela obstrução/consciência), B (drenagem pelo pneumo hipertensivo), C (pelve e restrição de cristaloides).",
    "commentary": "O fechamento temporário da pelve (lençol/cinta) é parte do controle de danos no \"C\" do trauma.",
    "reference": "ATLS 10ª Edição.",
    "tags": [
      "trauma",
      "emergência"
    ]
  },
  {
    "id": "tp2022-85",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Casal (mulher 35, homem 36) tentando engravidar. Ela tem histórico de infertilidade prévia. Ele já tem um filho. Sobre a investigação básica da infertilidade:",
    "options": [
      "(A) Solicitar espermograma, avaliação da ovulação, cavidade uterina e permeabilidade tubária.",
      "(B) O parceiro é dispensado do espermograma por já ter um filho.",
      "(C) CA-125 baixo descarta endometriose.",
      "(D) USG transvaginal convencional é o padrão para permeabilidade tubária."
    ],
    "correctAnswer": 0,
    "explanation": "A investigação inicial da infertilidade deve contemplar o casal, incluindo espermograma e avaliação tubária (histerossalpingografia).",
    "commentary": "O fato de o parceiro ter um filho não garante fertilidade atual. A permeabilidade tubária é avaliada idealmente pela histerossalpingografia.",
    "reference": "Infertilidade – Propedêutica do casal infértil, Febrasgo 2020.",
    "tags": [
      "infertilidade"
    ]
  },
  {
    "id": "tp2023-117",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Em um município existiam 100 casos de tuberculose pulmonar no início de 2022. No decorrer do ano foram diagnosticados 15 novos casos. A população total desse município é de 15.350 pessoas. Nesse mesmo ano morreram 15 pessoas por tuberculose. O coeficiente de letalidade da tuberculose nesse município, no ano de 2022, é:",
    "options": [
      "(A) 13% de mortes por tuberculose em relação aos pacientes diagnosticados pela doença no mesmo período.",
      "(B) 1 óbito por 100.000 habitantes.",
      "(C) 749 casos por 100.000 habitantes.",
      "(D) 53% de mortes por tuberculose em relação aos pacientes diagnosticados pela doença no mesmo período."
    ],
    "correctAnswer": 0,
    "explanation": "Letalidade mede a gravidade da doença: é a proporção de doentes que morreram por ela. O denominador são os doentes, não a população.\n\nNo município, havia 100 casos no início do ano e surgiram 15 novos, totalizando 115 pessoas com tuberculose em 2022. Foram 15 óbitos por tuberculose. Letalidade = 15 / 115 × 100 ≈ 13%.",
    "commentary": "1 óbito por 100.000 habitantes (B): tenta expressar mortalidade (óbitos sobre a população), mas a conta está errada: 15 / 15.350 dá cerca de 98 por 100 mil; e mortalidade não é letalidade.\n\n749 casos por 100.000 habitantes (C): é a prevalência no período (115 / 15.350), uma medida de frequência da doença, não de óbitos.\n\n53% (D): não corresponde a nenhuma divisão correta dos dados; o denominador da letalidade é o total de doentes (115).",
    "tip": "Letalidade = óbitos pela doença / doentes. Mortalidade = óbitos / população.",
    "reference": "ROUQUAYROL, Maria Zélia; SILVA, Marcelo Gurgel Carlos da. Epidemiologia & saúde. 7.ed. Rio de Janeiro: Medbook, 2013. Capítulo: Medida da Saúde coletiva, páginas 108 a 201.",
    "tags": [
      "epidemiologia",
      "bioestatística"
    ]
  },
  {
    "id": "tp2021-12",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Ciências Básicas",
    "text": "Homem, 70 anos, apresentou perda da consciência repentina e, após aproximadamente uma hora, despertou. Ao exame estava incapaz de falar e mover os membros à esquerda. Exame de imagem 6 meses após revelou áreas císticas no lobo parietal direito. As alterações decorrem do processo denominado:",
    "options": [
      "(A) Esteatonecrose.",
      "(B) Necrose liquefativa.",
      "(C) Apoptose.",
      "(D) Necrose caseosa."
    ],
    "correctAnswer": 1,
    "explanation": "A isquemia no sistema nervoso central gera tipicamente necrose liquefativa, cuja digestão enzimática rápida do tecido deixa cavidades ou áreas císticas residuais ao exame de imagem.",
    "commentary": "No encéfalo, a isquemia local (AVC) causa morte do tecido cerebral, mas os tecidos com alto teor lipídico e pouca matriz de sustentação sofrem necrose liquefativa em virtude da liberação maciça de emanação enzimática lisossômica, deixando áreas cavitárias ocupadas por líquido (cistos) em fases crônicas.",
    "reference": "KUMAR, V., ABBAS, A.; ASTER, J. Robbins & Cotran – Patologia - BASES PATOLÓGICAS DAS DOENÇAS. 9. ed. Rio de Janeiro: Elsevier, 2016.",
    "tags": [
      "patologia",
      "neurologia"
    ]
  },
  {
    "id": "enamed-2026-84",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Saúde Coletiva",
    "text": "Adolescente de 16 anos, assintomática, procura atendimento em uma Unidade de Saúde da Família, sozinha. Em consulta, informa que iniciou atividade sexual consentida com um colega da escola, de mesma idade, razão pela qual pede ao médico que coloque nela um implante contraceptivo de longa duração. Refere que seus pais têm ciência do namoro, mas não sabem que ela iniciou sua vida sexual.\n\nQual é a conduta adequada do médico nesse caso?",
    "options": [
      "(A) Encaminhar a paciente para o serviço ginecológico.",
      "(B) Acionar o Conselho Tutelar da Criança e do Adolescente.",
      "(C) Comunicar aos pais da paciente o desejo de anticoncepção.",
      "(D) Atender ao pedido feito pela paciente quanto à anticoncepção."
    ],
    "correctAnswer": 3,
    "explanation": "O Estatuto da Criança e do Adolescente e o Código de Ética Médica garantem ao adolescente direito à privacidade e ao sigilo, e o Ministério da Saúde reconhece seu direito à orientação e à oferta de métodos contraceptivos, inclusive LARC, sem necessidade de autorização dos pais.\n\nA relação é consentida e entre pares da mesma idade, sem indício de violência. A conduta é atender ao pedido, com orientação sobre uso de preservativo para prevenção de IST.",
    "commentary": "Encaminhar ao ginecologista cria barreira de acesso desnecessária. Acionar o Conselho Tutelar só se justificaria em suspeita de violência. Comunicar os pais quebraria o sigilo sem justa causa. (Gabarito preliminar do INEP.)",
    "reference": "Ministério da Saúde. Marco legal: saúde, um direito de adolescentes / Código de Ética Médica, art. 74",
    "tags": [
      "ética médica",
      "adolescência",
      "contracepção"
    ]
  },
  {
    "id": "hosbos2027-91",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Há 7 anos, um grupo de pesquisadores acompanha uma população de trabalhadores que trabalhava em determinada empresa, cujo processo de trabalho utilizava amianto. Além da avaliação de saúde, são feitos exames complementares para detecção de doenças relacionadas à exposição dessa fibra. Entre outros objetivos, busca-se calcular o coeficiente de incidência de cada doença.\n\nAssinale a alternativa correta sobre esse estudo.",
    "options": [
      "(A) Trata-se de um estudo de fácil execução, que fornece o risco atribuível apenas do conjunto das doenças.",
      "(B) Trata-se de um estudo de alto poder analítico, que pode fornecer o risco atribuível de cada doença.",
      "(C) É um estudo vulnerável a perdas, de baixo poder analítico.",
      "(D) É um estudo cujo ponto forte é o seu baixo custo e alto poder descritivo.",
      "(E) É um estudo cujo desenho é simples e adequado principalmente para doenças raras."
    ],
    "correctAnswer": 1,
    "explanation": "Acompanha-se por 7 anos uma população exposta ao amianto, medindo-se a incidência de cada doença: é um estudo de coorte (prospectivo).\n\nA coorte tem alto poder analítico, permite calcular incidência, risco relativo e risco atribuível para vários desfechos (cada doença) a partir de uma mesma exposição, e estabelece temporalidade. Por outro lado, é caro, longo e sujeito a perdas de seguimento.",
    "commentary": "Fácil execução e só risco do conjunto (A): coortes são complexas e permitem calcular o risco de cada desfecho.\n\nBaixo poder analítico (C): é vulnerável a perdas, mas tem alto poder analítico.\n\nBaixo custo e alto poder descritivo (D): coortes são caras; seu ponto forte é o poder analítico.\n\nAdequado para doenças raras (E): para doenças raras o desenho indicado é o caso-controle; a coorte serve para exposições raras.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "estudo de coorte",
      "incidência",
      "saúde do trabalhador"
    ]
  },
  {
    "id": "scmbh2026-53",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "“A equidade no SUS é operacionalizada pela alocação de recursos __________, ______________orientada por necessidades de saúde, barreiras de acesso e perfis epidemiológicos.”\n\nAssinale a alternativa que preenche CORRETAMENTE a lacuna.",
    "options": [
      "(A) Homogênea por habitante, independentemente do contexto.",
      "(B) Por ordem de chegada aos serviços, conforme demanda do dia.",
      "(C) Prioritária e fixa para alta complexidade, independentemente do território.",
      "(D) Proporcional às necessidades e vulnerabilidades identificadas."
    ],
    "correctAnswer": 3,
    "explanation": "A equidade, princípio doutrinário do SUS, significa tratar de forma desigual os desiguais: alocar recursos proporcionalmente às necessidades de saúde e às vulnerabilidades, considerando barreiras de acesso e perfis epidemiológicos, para reduzir desigualdades.",
    "commentary": "Homogênea por habitante (A): distribuição igualitária, não equitativa.\n\nPor ordem de chegada (B): não considera necessidade nem vulnerabilidade.\n\nPrioritária e fixa para alta complexidade (C): ignora o território e as necessidades locais.",
    "reference": "Lei nº 8.080/1990 / Paim JS — O que é o SUS",
    "tags": [
      "saúde coletiva",
      "equidade",
      "princípios do SUS"
    ]
  },
  {
    "id": "sespe2026-12",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Homem de 70 anos, com hemorragia digestiva alta por úlcera duodenal, tratada endoscopicamente há 10 dias, e hemoglobina atualmente estável, desenvolve início súbito de dispneia intensa, dor torácica pleurítica e taquicardia. A angiotomografia de tórax revela trombo extenso na artéria pulmonar principal direita, compatível com tromboembolismo pulmonar maciço, porém sem hipotensão ou sinais de choque.\n\nQual é a melhor conduta inicial?",
    "options": [
      "Iniciar varfarina oral com controle rigoroso de INR.",
      "Instalar filtro de veia cava inferior temporário.",
      "Indicar trombólise venosa imediata.",
      "Prescrever heparina de baixo peso molecular em dose reduzida.",
      "Apenas observar e reavaliar em 48 horas."
    ],
    "correctAnswer": 3,
    "explanation": "TEP extenso sem hipotensão (risco intermediário) em paciente com hemorragia digestiva tratada há 10 dias, hemodinamicamente estável e com Hb estável. A trombólise está contraindicada pelo sangramento recente e não é indicada sem choque.\n\nO gabarito oficial considera correta a anticoagulação com heparina de baixo peso molecular em dose reduzida, pensando em equilibrar o risco de novo sangramento. Na prática, as diretrizes indicam anticoagulação em dose plena logo que o sangramento esteja controlado; muitos serviços preferem heparina não fracionada (meia-vida curta e reversível com protamina) nessa situação, e o filtro de veia cava fica para contraindicação absoluta à anticoagulação.",
    "commentary": "Varfarina isolada (A): não se inicia varfarina sem heparina, e ela demora dias para agir.\n\nFiltro de veia cava (B): indicado só quando a anticoagulação está contraindicada; aqui a úlcera já foi tratada e a Hb está estável.\n\nTrombólise (C): contraindicada pelo sangramento digestivo recente e não indicada em TEP sem instabilidade.\n\nApenas observar (E): TEP extenso precisa ser tratado.\n\nAtenção: a \"dose reduzida\" de HBPM não é padrão nas diretrizes; o esperado seria anticoagulação plena, de preferência com droga de curta duração e reversível.",
    "reference": "ESC 2019 — Acute pulmonary embolism / ACCP/CHEST 2021",
    "tags": [
      "pneumologia",
      "tromboembolismo pulmonar",
      "anticoagulação",
      "sangramento digestivo"
    ],
    "tip": "TEP com sangramento recente controlado: anticoagula (com cuidado); trombólise está contraindicada."
  },
  {
    "id": "cesupa2025-26",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "No que diz respeito à avaliação de risco perioperatório em relação ao tipo de cirurgia, qual dos procedimentos abaixo é considerado de alto risco?",
    "options": [
      "Bypass femoro-poplíteo.",
      "Artroplastia total de quadril bilateral.",
      "Transplante renal.",
      "Tireoidectomia total."
    ],
    "correctAnswer": 0,
    "explanation": "Na estratificação do risco cardíaco perioperatório pelo tipo de cirurgia (risco de morte cardíaca ou infarto em 30 dias), são de alto risco (> 5%): cirurgias da aorta e vasculares maiores, revascularização arterial periférica aberta (como o bypass femoropoplíteo), amputação de membro por isquemia, transplante de pulmão ou fígado, entre outras.\n\nO bypass femoropoplíteo é de alto risco porque os pacientes com doença arterial periférica geralmente têm doença coronariana associada.",
    "commentary": "Artroplastia total de quadril (B): cirurgia ortopédica maior é de risco intermediário (1–5%).\n\nTransplante renal (C): considerado de risco intermediário.\n\nTireoidectomia total (D): cirurgia de tireoide é de baixo risco (< 1%).",
    "tip": "Alto risco cardíaco: aorta, vascular maior e periférica aberta, transplante de fígado/pulmão. Baixo risco: tireoide, mama, olho, superficial.",
    "reference": "Halvorsen S et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Sociedade Brasileira de Cardiologia. 3ª Diretriz de Avaliação Cardiovascular Perioperatória, 2017.",
    "tags": [
      "avaliação perioperatória",
      "risco cirúrgico",
      "pré-operatório"
    ]
  },
  {
    "id": "famema2026-57",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 29 semanas e 2 dias apresenta, em consulta de pré-natal, ultrassom evidenciando bordo inferior da placenta a 3,2 cm do orifício interno do colo uterino. De acordo com a nova classificação de placenta com inserção anômala, trata-se de placenta",
    "options": [
      "de inserção normal.",
      "baixa.",
      "prévia.",
      "marginal."
    ],
    "correctAnswer": 0,
    "explanation": "Pela classificação atual, a placenta prévia é aquela que cobre total ou parcialmente o orifício interno do colo, e a placenta de inserção baixa é aquela cuja borda fica a menos de 2 cm do orifício interno, sem cobri-lo. Com a borda inferior a 3,2 cm do orifício interno, a placenta tem inserção normal. Os termos 'marginal' e 'parcial' foram abandonados.\n\nO diagnóstico definitivo de placenta prévia ou baixa só é feito após 28 semanas, porque a placenta tende a 'migrar' com o crescimento do segmento inferior.",
    "commentary": "Baixa (B): exigiria borda a menos de 2 cm do orifício interno.\n\nPrévia (C): exigiria a placenta recobrindo o orifício interno.\n\nMarginal (D): termo antigo, que não é mais usado na classificação atual.",
    "tip": "Placenta: recobre o orifício interno = prévia; borda a < 2 cm = baixa; ≥ 2 cm = normal. Diagnóstico definitivo após 28 semanas.",
    "reference": "Jauniaux E et al. Placenta Praevia and Placenta Accreta: Diagnosis and Management (RCOG Green-top Guideline nº 27a). BJOG, 2019. FEBRASGO. Placenta prévia – Protocolo, 2021.",
    "tags": [
      "placenta prévia",
      "placenta baixa",
      "ultrassonografia obstétrica"
    ]
  },
  {
    "id": "hsrc2026-16",
    "topography": "11",
    "topic": "Desidratação",
    "module": "Pediatria",
    "text": "Um menino de 3 anos de idade apresenta quadro de diarreia aquosa intensa, irritabilidade e olhos fundos. Ao exame, o pulso é fraco, e o sinal da prega abdominal desaparece lentamente. Assinale a alternativa que apresenta o plano de reidratação recomendado segundo o fluxograma do Ministério da Saúde adotado pela SBP.",
    "options": [
      "Plano A – prevenção de desidratação",
      "Plano B – reidratação oral supervisionada",
      "Plano C – reidratação endovenosa",
      "Plano D – antibiótico e antiemético",
      "Plano E – observação e dieta zero"
    ],
    "correctAnswer": 2,
    "explanation": "Criança com diarreia e sinais de desidratação grave: pulso fraco e sinal da prega que desaparece muito lentamente (> 2 segundos), além de olhos fundos e irritabilidade. Pelo esquema do Ministério da Saúde, a presença de dois ou mais sinais de gravidade (letargia ou inconsciência, olhos muito fundos, pulso fraco, prega muito lenta, incapacidade de beber) indica o Plano C: reidratação venosa imediata.",
    "commentary": "Plano A (A): sem desidratação; tratamento em casa com aumento de líquidos.\n\nPlano B (B): desidratação sem gravidade; terapia de reidratação oral na unidade.\n\nPlanos D e E (D e E): não existem no protocolo.",
    "reference": "Ministério da Saúde — Manejo do paciente com diarreia (2023) / SBP",
    "tags": [
      "desidratação",
      "diarreia aguda",
      "plano C",
      "hidratação venosa"
    ],
    "tip": "Pulso fraco ou prega muito lenta = desidratação grave = Plano C (venoso)."
  },
  {
    "id": "amrigs2025-72",
    "module": "Pediatria",
    "text": "Em decorrência das enchentes que assolaram o Rio Grande do Sul neste ano, o risco para acidentes ofídicos aumentou na população pediátrica. O tipo de acidente mais prevalente, nesse caso, é o:",
    "options": [
      "Laquético.",
      "Elapídico.",
      "Crotálico.",
      "Botrópico."
    ],
    "correctAnswer": 3,
    "explanation": "No Brasil, e também no Rio Grande do Sul, o acidente ofídico mais frequente é o botrópico (jararacas, cerca de 70–90% dos casos). Enchentes desalojam as serpentes e as aproximam das pessoas, mas não mudam essa proporção.",
    "commentary": "Laquético (A): surucucu, restrita a florestas (Amazônia e Mata Atlântica do Nordeste/Sudeste); não ocorre no RS.\n\nElapídico (B): corais verdadeiras, menos de 1% dos acidentes.\n\nCrotálico (C): cascavel, segunda causa no país, bem menos frequente que o botrópico.",
    "reference": "Ministério da Saúde — Guia de Animais Peçonhentos do Brasil (2024) / Guia de Vigilância em Saúde",
    "tags": [
      "acidente ofídico",
      "acidente botrópico",
      "jararaca",
      "animais peçonhentos"
    ],
    "tip": "Acidente ofídico mais comum no Brasil: botrópico (jararaca)."
  },
  {
    "id": "cerman2025-77",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Sobre o desenvolvimento dos caracteres sexuais secundários, pode-se afirmar que:",
    "options": [
      "(A) O final da puberdade nos meninos é o odor axilar.",
      "(B) A telarca é o primeiro sinal de puberdade nas meninas.",
      "(C) O primeiro sinal de puberdade masculina é o nascimento dos pelos pubianos.",
      "(D) Nas meninas, a menarca ocorre simultaneamente à telarca, marcando o início da puberdade."
    ],
    "correctAnswer": 1,
    "explanation": "Nas meninas, o primeiro sinal de puberdade é a telarca (broto mamário, M2), em geral entre 8 e 13 anos. A menarca ocorre em média 2 a 2,5 anos depois, no estádio M4.",
    "commentary": "Odor axilar como final da puberdade masculina (A): odor axilar é sinal de adrenarca e aparece cedo.\n\nPelos pubianos como primeiro sinal masculino (C): o primeiro sinal no menino é o aumento testicular (volume ≥ 4 mL).\n\nMenarca simultânea à telarca (D): a menarca é evento tardio da puberdade.",
    "reference": "SBP — Departamento de Endocrinologia: Puberdade normal / Tanner JM",
    "tags": [
      "puberdade",
      "telarca",
      "estadiamento de Tanner",
      "adolescência"
    ]
  },
  {
    "id": "enare2025-65",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma criança do sexo feminino, de 2 anos de idade, chega encaminhada pelo seu pediatra. A mãe relata corrimento vaginal ora sanguinolento, ora aquoso e uma estrutura semelhante a “cachos de uva” de aspecto gelatinoso na entrada da vagina.\n\nA principal hipótese é:",
    "options": [
      "má higiene",
      "sarcoma botrioide",
      "corpo estranho",
      "contaminação com gel hormonal transdérmico da mãe",
      "estímulo hormonal remanescente do intraútero"
    ],
    "correctAnswer": 1,
    "explanation": "Menina de 2 anos com sangramento vaginal e massa polipoide, gelatinosa, em “cacho de uva” saindo pela vagina: sarcoma botrioide, variante embrionária do rabdomiossarcoma, o tumor maligno vaginal mais comum na infância (geralmente antes dos 5 anos). O diagnóstico é por biópsia, e o tratamento é multimodal (quimioterapia com cirurgia conservadora).",
    "commentary": "Má higiene (A): causa vulvovaginite inespecífica, com corrimento e prurido, mas não massa vaginal.\n\nCorpo estranho (C): causa corrimento fétido e sanguinolento, mas não massa polipoide em cacho de uva.\n\nContaminação por gel hormonal (D): causaria sinais de estímulo estrogênico (telarca, sangramento), não tumoração.\n\nEstímulo hormonal intrauterino (E): justifica sangramento discreto nos primeiros dias de vida, não aos 2 anos.\n\nGabarito oficial do ENARE 2025.",
    "reference": "Febrasgo – Ginecologia infanto-puberal; INCA – Câncer infantojuvenil",
    "tags": [
      "sarcoma botrioide",
      "rabdomiossarcoma",
      "ginecologia infanto-puberal",
      "oncologia pediátrica"
    ],
    "tip": "Massa vaginal em “cacho de uva” em menina pequena = sarcoma botrioide."
  },
  {
    "id": "fubog2025-92",
    "module": "Saúde Coletiva",
    "text": "O papel do Ministério da Saúde e do Sistema Único de Saúde (SUS) na saúde do trabalhador é:",
    "options": [
      "Coordenar a utilização de agrotóxicos e a educação ambiental",
      "Realizar a inspeção e fiscalização das condições e dos ambientes de trabalho",
      "Responsabilizar-se pela perícia médica, reabilitação profissional e pagamento de benefícios",
      "Executar ações de vigilância sanitária e epidemiológica, assim como de saúde do trabalhador"
    ],
    "correctAnswer": 3,
    "explanation": "Pela Constituição (art. 200) e pela Lei 8.080/1990, compete ao SUS executar ações de vigilância sanitária e epidemiológica e de saúde do trabalhador, o que inclui vigilância em saúde do trabalhador, assistência, notificação de agravos relacionados ao trabalho e atuação dos CEREST (Política Nacional de Saúde do Trabalhador e da Trabalhadora, 2012).",
    "commentary": "Coordenar uso de agrotóxicos e educação ambiental (A): o SUS participa do controle de substâncias tóxicas, mas a coordenação do uso de agrotóxicos envolve agricultura e meio ambiente.\n\nInspeção e fiscalização dos ambientes de trabalho (B): a fiscalização trabalhista é atribuição do Ministério do Trabalho (embora a vigilância em saúde do trabalhador do SUS também inspecione ambientes).\n\nPerícia, reabilitação profissional e benefícios (C): competências da Previdência Social (INSS).",
    "reference": "Constituição Federal de 1988, art. 200; Lei nº 8.080/1990; Política Nacional de Saúde do Trabalhador e da Trabalhadora (Portaria nº 1.823/2012)",
    "tags": [
      "saúde do trabalhador",
      "competências do SUS",
      "vigilância em saúde"
    ],
    "tip": "Saúde do trabalhador: SUS vigia e assiste; Ministério do Trabalho fiscaliza; INSS paga benefício."
  },
  {
    "id": "viv2026-82",
    "module": "Saúde Coletiva",
    "text": "A definição correta de Especificidade de um teste diagnóstico é:",
    "options": [
      "Probabilidade de um indivíduo ter a doença dado que o teste foi positivo",
      "Capacidade do teste de identificar corretamente os indivíduos que não possuem a doença (Verdadeiros Negativos)",
      "Capacidade do teste de identificar corretamente os indivíduos que possuem a doença (Verdadeiros Positivos)",
      "Probabilidade de um indivíduo não ter a doença dado que o teste foi negativo"
    ],
    "correctAnswer": 1,
    "explanation": "Especificidade é a capacidade do teste de identificar corretamente os que não têm a doença — a proporção de verdadeiros negativos entre os não doentes: VN / (VN + FP).",
    "commentary": "Probabilidade de doença dado teste positivo (A): é o valor preditivo positivo.\n\nIdentificar quem tem a doença (C): é a sensibilidade.\n\nProbabilidade de não ter a doença dado teste negativo (D): é o valor preditivo negativo.",
    "reference": "Fletcher RH, Fletcher SW. Epidemiologia Clínica: elementos essenciais, 5ª ed.",
    "tags": [
      "especificidade",
      "testes diagnósticos",
      "epidemiologia"
    ],
    "tip": "Especificidade = VN / (VN + FP)."
  },
  {
    "id": "hcpa2026-56",
    "module": "Cirurgia",
    "text": "Jogador de futebol, de 28 anos, apresentou dor súbita e intensa na região posterior da coxa esquerda ao realizar um sprint (movimento de arrancada). Trazido à Emergência, referiu sensação de estalo no momento da dor e dificuldade para caminhar. Ao exame físico, observaram-se equimose e falha palpável no músculo. Qual o diagnóstico e qual a conduta inicial mais apropriada?",
    "options": [
      "Lesão muscular grau II – retorno às atividades após uso de analgésicos",
      "Lesão muscular grau II – uso de órtese rígida e imobilização por 4 semanas",
      "Lesão muscular grau III – repouso, analgesia e encaminhamento a fisioterapia",
      "Lesão muscular grau III – repouso, analgesia e avaliação especializada para possível reparo cirúrgico"
    ],
    "correctAnswer": 3,
    "explanation": "Atleta com dor súbita na face posterior da coxa durante arrancada, estalo, equimose, dificuldade de caminhar e falha palpável no músculo: lesão dos isquiotibiais grau III (ruptura completa, possivelmente com avulsão proximal). A conduta inicial é repouso, analgesia e avaliação especializada com imagem (RM) para decidir reparo cirúrgico, indicado em avulsões completas com retração.",
    "commentary": "Grau II com retorno após analgésicos (A): a falha palpável indica ruptura completa (grau III); retorno precoce aumenta o risco.\n\nGrau II com órtese rígida por 4 semanas (B): a classificação está errada e a imobilização prolongada não é o padrão.\n\nGrau III com repouso e fisioterapia apenas (C): rupturas completas com retração podem exigir cirurgia; é preciso avaliação especializada.",
    "reference": "Sociedade Brasileira de Medicina do Exercício e do Esporte; British Athletics Muscle Injury Classification",
    "tags": [
      "lesão muscular",
      "isquiotibiais",
      "medicina esportiva",
      "ortopedia"
    ],
    "tip": "Falha palpável no músculo = grau III → avaliação para cirurgia."
  },
  {
    "id": "hnmd2025-12",
    "module": "Clínica Médica",
    "text": "Quais são os quatro principais tipos de choque?",
    "options": [
      "(A) Cardiogênico, séptico, hipovolêmico e distributivo.",
      "(B) Distributivo, cardiogênico, hipovolêmico e obstrutivo.",
      "(C) Séptico, hipovolêmico, cardiogênico e neurogênico.",
      "(D) Neurogênico, anafilático, distributivo e hipovolêmico.",
      "(E) Hipovolêmico, distributivo, cardiogênico e neurogênico."
    ],
    "correctAnswer": 1,
    "explanation": "A classificação fisiopatológica clássica (Weil) divide o choque em quatro tipos: hipovolêmico (perda de volume), cardiogênico (falha de bomba), obstrutivo (obstrução ao fluxo: tamponamento, TEP maciço, pneumotórax hipertensivo) e distributivo (vasodilatação: séptico, anafilático, neurogênico).",
    "commentary": "Inclui séptico (A): o choque séptico é um subtipo do distributivo, e falta o obstrutivo.\n\nSéptico e neurogênico (C): ambos são distributivos; faltam distributivo como grupo e obstrutivo.\n\nNeurogênico e anafilático (D): são subtipos do distributivo; faltam cardiogênico e obstrutivo.\n\nNeurogênico (E): é distributivo; falta o obstrutivo.",
    "reference": "Vincent JL, De Backer D. Circulatory shock. N Engl J Med 2013 / ATLS 10ª ed.",
    "tags": [
      "emergência",
      "choque",
      "medicina intensiva"
    ]
  },
  {
    "id": "hosbos2026-33",
    "module": "Clínica Médica",
    "text": "Sobre a catarata, assinale a alternativa correta.",
    "options": [
      "(A) É a principal causa reversível de cegueira no mundo.",
      "(B) Não há fatores de risco identificados.",
      "(C) O tratamento medicamentoso com colírios antioxidantes é eficaz em retardar sua progressão.",
      "(D) A cirurgia está indicada em casos de risco de complicações, mas não para melhora da acuidade visual.",
      "(E) A cirurgia de catarata não pode ser realizada em pacientes diabéticos."
    ],
    "correctAnswer": 0,
    "explanation": "A catarata é a principal causa de cegueira reversível no mundo, e a cirurgia (facoemulsificação com implante de lente intraocular) restaura a visão.",
    "commentary": "Sem fatores de risco (B): idade, diabetes, tabagismo, uso de corticoide, radiação ultravioleta e trauma são fatores conhecidos.\n\nColírios antioxidantes eficazes (C): não há tratamento clínico que retarde ou reverta a catarata.\n\nCirurgia não indicada para melhora da visão (D): a principal indicação é justamente a melhora da acuidade visual com impacto funcional.\n\nContraindicada em diabéticos (E): diabéticos podem e frequentemente precisam operar, com cuidado com a retinopatia.",
    "reference": "Kanski — Oftalmologia Clínica / Conselho Brasileiro de Oftalmologia",
    "tags": [
      "oftalmologia",
      "catarata",
      "cegueira"
    ]
  },
  {
    "id": "silvestre2026-31",
    "module": "Cirurgia",
    "text": "Paciente portador de cirrose por vírus C, apresentando ascite refrataria com necessidade de paracenteses de alivio recorrentes evoluindo com piora do padrão da encefalopatia e dispneia. Realizada paracentese de alivio e diagnostica com saída de cerca de 6L de liquido castanho. Analise do liquido com 273 PMN/ mm³. O diagnóstico mais provável nesse caso é de:",
    "options": [
      "(A) Peritonite secundaria",
      "(B) Peritonite bacteriana espontânea",
      "(C) Bacteriascite",
      "(D) Agudização da cirrose",
      "(E) Ascite neoplásica"
    ],
    "correctAnswer": 1,
    "explanation": "Cirrótico com ascite e piora da encefalopatia: a contagem de polimorfonucleares ≥ 250/mm³ no líquido ascítico, sem foco cirúrgico, define peritonite bacteriana espontânea, mesmo antes do resultado da cultura. Trata-se com cefalosporina de 3ª geração e albumina.",
    "commentary": "Peritonite secundária (A): suspeita com PMN muito altos, flora polimicrobiana, glicose < 50, proteína > 1 g/dL e LDH elevado (critérios de Runyon), ou foco cirúrgico.\n\nBacterascite (C): cultura positiva com PMN < 250/mm³.\n\nAgudização da cirrose (D): a PBE é justamente o fator precipitante.\n\nAscite neoplásica (E): citologia oncótica positiva, GASA < 1,1.",
    "reference": "AASLD — Guidance on Ascites, SBP and Hepatorenal Syndrome (2021) / SBH — Recomendações",
    "tags": [
      "hepatologia",
      "cirrose",
      "peritonite bacteriana espontânea",
      "ascite"
    ]
  },
  {
    "id": "vida2026-31",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na pelvimetria clínica, observa-se bacia com entrada aproximadamente arredondada, diâmetros conjugados e transverso equilibrados, arco púbico amplo, espinhas isquiáticas pouco proeminentes e sacro curto e curvo. O tipo de bacia obstétrica descrito é:",
    "options": [
      "(A) Androide.",
      "(B) Antropoide.",
      "(C) Platipeloide.",
      "(D) Ginecoide."
    ],
    "correctAnswer": 3,
    "explanation": "Bacia ginecoide: estreito superior arredondado (diâmetros anteroposterior e transverso equilibrados), arco púbico amplo, espinhas isquiáticas pouco salientes e sacro curvo. É a mais comum e a mais favorável ao parto vaginal.",
    "commentary": "Androide (A): estreito superior triangular (\"em coração\"), arco púbico estreito, espinhas proeminentes.\n\nAntropoide (B): oval no sentido anteroposterior.\n\nPlatipeloide (C): achatada, com diâmetro transverso muito maior que o anteroposterior.",
    "reference": "Rezende — Obstetrícia / Classificação de Caldwell-Moloy",
    "tags": [
      "obstetrícia",
      "bacia obstétrica",
      "pelvimetria"
    ]
  },
  {
    "id": "huse2026-41",
    "module": "Pediatria",
    "text": "Analu, uma criança com 8 anos de idade, apresenta tosse há aproximadamente duas semanas. Há dois dias, a mãe relata piora da tosse ao deitar, além de secreção nasal purulenta e febre. O diagnóstico e o tratamento são, respectivamente:",
    "options": [
      "(A) Traqueobronquite e amoxicilina.",
      "(B) Rinofaringite aguda, hidratação e antitérmico.",
      "(C) Sinusite aguda e amoxicilina com clavulanato.",
      "(D) Broncopneumonia e penicilina.",
      "(E) Asma tussígena, corticoide inalatório."
    ],
    "correctAnswer": 2,
    "explanation": "Sintomas respiratórios por mais de 10 dias, com tosse que piora ao deitar (gotejamento pós-nasal), secreção nasal purulenta e febre — piora após um período inicial (\"dupla piora\"): rinossinusite bacteriana aguda. A banca indicou amoxicilina-clavulanato.\n\nObservação: a amoxicilina em dose padrão ou alta é a primeira linha em muitos protocolos (SBP, AAP); o clavulanato entra em uso recente de antibiótico, falha ou alta resistência.",
    "commentary": "Traqueobronquite (A): tosse sem secreção nasal purulenta; é viral na maioria.\n\nRinofaringite (B): dura até 10 dias e melhora; aqui houve piora.\n\nBroncopneumonia (D): teria taquipneia e achados pulmonares.\n\nAsma tussígena (E): tosse crônica sem febre nem secreção purulenta.",
    "reference": "AAP — Clinical Practice Guideline: Acute Bacterial Sinusitis in Children (2013) / SBP",
    "tags": [
      "otorrinolaringologia pediátrica",
      "rinossinusite bacteriana aguda",
      "amoxicilina"
    ]
  },
  {
    "id": "iamspe2026-3",
    "module": "Clínica Médica",
    "text": "Um paciente de 72 anos, hipertenso e diabético, é admitido no pronto-socorro com dor torácica opressiva há 40 minutos. O médico solicita um eletrocardiograma para avaliação inicial. Analise o traçado considerando os critérios de sobrecarga ventricular esquerda:",
    "options": [
      "Onda R em aVL > 13 mm.",
      "Critério de Cornell: SV3 + RaVL ≥ 28 mm (homem) ou ≥ 20 mm (mulher).",
      "Índice de Sokolow-Lyon: SV1 + RV5 ou RV6 ≥ 25 mm.",
      "Duração do QRS > 120 ms.",
      "Desvio do eixo elétrico para a esquerda < −30°."
    ],
    "correctAnswer": 1,
    "explanation": "O caderno não traz o traçado, então a questão se resume a reconhecer o critério de sobrecarga ventricular esquerda corretamente descrito. O critério de Cornell (voltagem) é SV3 + RaVL > 28 mm em homens e > 20 mm em mulheres.",
    "commentary": "R em aVL > 13 mm (A): o critério usual é R em aVL > 11 mm.\n\nSokolow-Lyon ≥ 25 mm (C): o valor correto é ≥ 35 mm.\n\nQRS > 120 ms (D): define bloqueio de ramo, não sobrecarga.\n\nEixo < −30° (E): define hemibloqueio anterior esquerdo; não é critério de SVE.",
    "tip": "SVE: Sokolow-Lyon ≥ 35 mm; Cornell > 28 (H) / > 20 (M).",
    "reference": "Diretriz da SBC sobre Análise e Emissão de Laudos Eletrocardiográficos, 2022.",
    "tags": [
      "sobrecarga ventricular esquerda",
      "eletrocardiograma",
      "critério de Cornell",
      "Sokolow-Lyon"
    ]
  },
  {
    "id": "iccii2026-23",
    "module": "Cirurgia",
    "text": "Complicações típicas da pancreatite crônica incluem",
    "options": [
      "diabetes mellitus, insuficiência exócrina e pseudocistos.",
      "esplenomegalia e hipertensão portal pré-hepática.",
      "pancreatoblastoma e colangite aguda.",
      "ascite quilosa e cirrose hepática."
    ],
    "correctAnswer": 0,
    "explanation": "As complicações típicas da pancreatite crônica são diabetes (insuficiência endócrina), insuficiência exócrina (esteatorreia), pseudocistos, dor crônica, estenose biliar ou duodenal, trombose de veia esplênica e câncer de pâncreas.",
    "commentary": "Esplenomegalia e hipertensão portal (B): podem ocorrer por trombose da veia esplênica (hipertensão portal segmentar), mas não são as complicações típicas principais.\n\nPancreatoblastoma (C): tumor pediátrico raro, sem relação.\n\nAscite quilosa e cirrose (D): não são complicações típicas.",
    "tip": "Pancreatite crônica: tríade — calcificações, esteatorreia, diabetes.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Pâncreas. ACG Clinical Guideline — Chronic Pancreatitis, 2020.",
    "tags": [
      "pancreatite crônica",
      "insuficiência pancreática",
      "pseudocisto",
      "diabetes"
    ]
  },
  {
    "id": "ipsemg2025-24",
    "module": "Clínica Médica",
    "text": "Paciente com insuficiência renal crônica apresenta anemia normocítica e normocrômica. Qual é a causa mais comum dessa anemia?",
    "options": [
      "Deficiência de ferro.",
      "Deficiência de vitamina B12.",
      "Deficiência de eritropoetina.",
      "Hemólise."
    ],
    "correctAnswer": 2,
    "explanation": "Na doença renal crônica, a anemia normocítica e normocrômica decorre principalmente da produção insuficiente de eritropoetina pelas células peritubulares renais. Contribuem também deficiência de ferro, inflamação (hepcidina), perdas sanguíneas e redução da sobrevida das hemácias. O tratamento inclui repor ferro e usar agentes estimuladores da eritropoese.",
    "commentary": "Deficiência de ferro (A): é comum e contribui, mas tipicamente causa anemia microcítica; não é a causa principal.\n\nDeficiência de B12 (B): causa anemia macrocítica.\n\nHemólise (D): a sobrevida das hemácias está discretamente reduzida na uremia, mas não é o mecanismo principal.",
    "reference": "KDIGO – Clinical Practice Guideline for Anemia in CKD (2012)",
    "tags": [
      "anemia da doença renal crônica",
      "eritropoetina",
      "nefrologia"
    ],
    "tip": "Anemia da DRC = falta de eritropoetina (normo/normo)."
  },
  {
    "id": "iscmsp2025-12",
    "module": "Clínica Médica",
    "text": "Um mulher de 38 anos, diabética, em uso de hipoglicemiantes orais, hospitalizada, no quinto dia de tratamento de pneumonia aspirativa, sem sintomas gastrointestinais, apresenta exame positivo para toxinas de Clostridioides difficile, exame colhido como protocolo do hospital para todos os pacientes que estejam recebendo antibióticos endovenosos há mais de 3 dias. A conduta correta é",
    "options": [
      "suspender os antibióticos atuais e repetir o exame para C. difficile em 48 horas.",
      "não tratar a nova infecção detectada.",
      "acrescentar vancomicina EV.",
      "iniciar simultaneamente antibioticoterapia específica para C. difficile.",
      "suspender os antibióticos atuais e iniciar vancomicina VO."
    ],
    "correctAnswer": 1,
    "explanation": "Toxina de C. difficile positiva em paciente sem diarreia (pesquisa de rotina/protocolo) representa colonização, não infecção. Não se deve testar nem tratar assintomáticos: o diagnóstico de infecção exige ≥ 3 evacuações não formadas em 24 h (ou íleo/megacólon) somado a teste positivo.",
    "commentary": "Suspender antibióticos e repetir o exame (A): a pneumonia aspirativa continua precisando de tratamento; repetir teste em assintomático não tem utilidade.\n\nVancomicina EV (C): a vancomicina endovenosa não atinge a luz colônica; nem há infecção a tratar.\n\nTratamento específico simultâneo (D): tratar colonização não traz benefício e favorece resistência.\n\nSuspender antibióticos e iniciar vancomicina VO (E): seria a conduta numa colite por C. difficile sintomática.",
    "reference": "IDSA/SHEA – Clinical Practice Guidelines for Clostridioides difficile Infection in Adults, 2017 (atualização 2021)",
    "tags": [
      "infecção por Clostridioides difficile",
      "colonização",
      "antibioticoterapia"
    ],
    "tip": "C. difficile: só testa e trata quem tem diarreia."
  },
  {
    "id": "iscmsp2026-66",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 21 anos de idade, teve uma relação sexual desprotegida e foi orientada a usar um método contraceptivo de emergência na UBS. Essa conduta está corretamente indicada caso essa paciente tenha",
    "options": [
      "feito uso isolado de espermicida.",
      "esquecido 1 pílula combinada por 24 horas.",
      "tido atraso de 1 semana na aplicação do injetável trimestral.",
      "removido anel vaginal por mais de 2 horas na 3ª semana de uso.",
      "tido relação após 14 dias do parto, se não estiver amamentando."
    ],
    "correctAnswer": 0,
    "explanation": "A contracepção de emergência é indicada após relação desprotegida ou falha/uso inadequado do método. O espermicida usado isoladamente é método de baixa eficácia (falha de ~28% ao ano em uso típico), sendo considerado relação com proteção inadequada — indica-se contracepção de emergência.",
    "commentary": "Esquecer 1 pílula combinada por 24 h (B): uma pílula esquecida (atraso < 48 h) não exige contracepção de emergência; toma-se a esquecida e segue-se a cartela.\n\nAtraso de 1 semana no injetável trimestral (C): a injeção trimestral tem janela de até 2–4 semanas de atraso sem perda de eficácia.\n\nRemover o anel por mais de 2 horas na 3ª semana (D): pela orientação atual, a remoção por até 48 h não exige contracepção de emergência.\n\nRelação 14 dias após o parto sem amamentar (E): a ovulação não retorna antes de ~21 dias pós-parto; não há indicação.",
    "reference": "OMS – Selected practice recommendations for contraceptive use, 3ª ed. (2016); FEBRASGO – Manual de Anticoncepção",
    "tags": [
      "contracepção de emergência",
      "anticoncepção",
      "espermicida"
    ],
    "tip": "Contracepção de emergência: relação sem método ou com método ineficaz/falho."
  },
  {
    "id": "mackenzie2026-95",
    "module": "Saúde Coletiva",
    "text": "Pesquisadores avaliaram, em 2024, a relação entre exposição a agrotóxicos e incidência de linfoma em uma população rural, comparando grupos expostos e não expostos, e acompanhando-os por 10 anos.\n\nAssinale a opção que apresenta o delineamento e a principal vantagem desse estudo.",
    "options": [
      "Transversal: mede prevalência e causa simultaneamente.",
      "Caso-controle: eficiente para doenças raras.",
      "Coorte: permite estimar incidência e risco relativo.",
      "Ecológico: útil para hipóteses populacionais.",
      "Ensaio clínico: permite controle completo de fatores de confusão."
    ],
    "correctAnswer": 2,
    "explanation": "O estudo parte da exposição (expostos e não expostos a agrotóxicos) e acompanha os grupos ao longo do tempo para observar o surgimento da doença: é um estudo de coorte (prospectivo). Sua principal vantagem é permitir calcular a incidência em cada grupo e o risco relativo, estabelecendo a temporalidade entre exposição e desfecho.",
    "commentary": "Transversal (A): mede exposição e desfecho no mesmo momento; estima prevalência, sem temporalidade.\n\nCaso-controle (B): parte da doença (casos e controles) e olha para trás; eficiente para doenças raras, mas estima odds ratio, não incidência.\n\nEcológico (D): usa dados agregados de populações, não indivíduos.\n\nEnsaio clínico (E): a exposição é alocada pelo pesquisador, o que não ocorre (nem seria ético) com agrotóxicos.",
    "reference": "Rouquayrol MZ, Gurgel M – Epidemiologia & Saúde, 8ª ed.; Medronho RA – Epidemiologia, 2ª ed.",
    "tags": [
      "epidemiologia",
      "estudo de coorte",
      "risco relativo",
      "incidência",
      "desenhos de estudo"
    ],
    "tip": "Parte da exposição e segue no tempo = coorte (incidência e RR)."
  }
];
