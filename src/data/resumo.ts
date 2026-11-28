// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 4454;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 853,
  "Clínica Médica": 929,
  "Cirurgia": 831,
  "Ginecologia e Obstetrícia": 860,
  "Saúde Coletiva": 820,
  "Ciências Básicas": 161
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
    "label": "UNIMED-PB 2026",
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
    "key": "UNIMED-PB",
    "label": "UNIMED-PB",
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
  "Saúde Coletiva|HOB": 19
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
    "id": "tp2026-55",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Criança de 2 anos e 4 meses, com tetralogia de Fallot, dá entrada na UBS com \"crise de hipoxemia\". Considerando a fisiopatologia da doença em questão, qual a melhor posição para acomodar a criança na maca de exame físico visando melhorar a hipoxemia?",
    "options": [
      "(A) Posição de Trendelemburg.",
      "(B) Posição genupeitoral.",
      "(C) Decúbito dorsal com as pernas esticadas.",
      "(D) Decúbito ventral com as pernas esticadas."
    ],
    "correctAnswer": 1,
    "explanation": "A posição genupeitoral eleva a resistência vascular sistêmica, reduzindo o shunt direita-esquerda no ventrículo e otimizando o fluxo sanguíneo pulmonar durante crises hipercianóticas.",
    "commentary": "Comentários sobre a resposta correta:\n(B) A crise de hipoxemia (ou crise hipercianótica) na Tetralogia de Fallot ocorre devido a um espasmo do infundíbulo pulmonar ou queda na resistência vascular sistêmica (RVS), o que desvia massivamente o sangue desoxigenado do ventrículo direito para a aorta através da ampla CIV (shunt direita-esquerda). A posição genupeitoral (knee-chest) ou o agachamento provoca a flexão dos membros inferiores sobre o tronco, o que acarreta a compressão mecânica das artérias femorais, elevando agudamente a RVS. Esse aumento de resistência dificulta a saída do sangue pela aorta, forçando um maior fluxo em direção à artéria pulmonar, reduzindo o shunt D-E e atenuando rapidamente a hipoxemia sistêmica.\n\nComentários sobre os distratores:\n(A) A posição de Trendelenburg melhora o retorno venoso, mas não atua aumentando a resistência vascular sistêmica para mitigar o shunt cardíaco primário.\n(C, D) Manter os membros inferiores estendidos reduz a resistência vascular sistêmica periférica, o que agrava o fluxo de shunt direita-esquerda e piora a hipoxemia.",
    "reference": "SOCIEDADE BRASILEIRA DE PEDIATRIA. Diretrizes em Cardiopatias Congênitas. | Kliegman, R. M. et al. Nelson Textbook of Pediatrics.",
    "tags": [
      "cardiologia",
      "emergência"
    ]
  },
  {
    "id": "tp2021-38",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Homem, 58 anos, com antecedente de dislipidemia e tabagismo, apresenta dor epigástrica em queimação irradiada para região precordial, associada à náusea e sudorese há 7 horas. ECG: supradesnivelamento de ST em DII, DIII e AVF e infradesnivelamento em V1-V2. Evoluiu com hipotensão, dispneia intensa, sopro sistólico em foco mitral e crepitações pulmonares. A localização do IAM e possível complicação são:",
    "options": [
      "(A) Parede lateral; ruptura de septo interventricular.",
      "(B) Parede ínfero-dorsal; ruptura de músculo papilar.",
      "(C) Parede anterior; ruptura de músculo papilar.",
      "(D) Parede inferior; ruptura de septo interventricular."
    ],
    "correctAnswer": 1,
    "explanation": "O supradesnivelamento em DII, DIII e aVF representa infarto inferior do miocárdio, e o infradesnivelamento em espelho nas precordiais V1-V2 traduz acometimento dorsal concomitante (infarto ínfero-dorsal). A congestão súbita com hipotensão e o aparecimento de sopro de regurgitação mitral sela a complicação mecânica de insuficiência mitral aguda por isquemia/ruptura do músculo papilar.",
    "commentary": "A parede inferior e dorsal recebe irrigação habitual pela coronária direita ou pela artéria circunflexa, as quais são também as exclusivas condutoras de fluxo do músculo papilar posteromedial. Sendo assim, o infarto ínfero-dorsal predispõe fortemente a lesões agudas desse músculo papilar, induzindo insuficiência mitral aguda com congestão retrógrada catastrófica na monta descrita.",
    "reference": "ZIPES, MDP et al. Braunwald – Tratado de Doenças Cardiovasculares. 9ª ed. Rio de Janeiro: Elsevier, 2013",
    "tags": [
      "cardiologia",
      "emergência"
    ]
  },
  {
    "id": "tp2022-75",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Homem de 18 anos com dor no epigástrio que migrou para FID, defesa abdominal e descompressão brusca positiva. Leucocitose 17.000. Próximo passo?",
    "options": [
      "(A) Tomografia de abdome.",
      "(B) Indicar apendicectomia.",
      "(C) Ultrassonografia de abdome.",
      "(D) Antibiótico e observação."
    ],
    "correctAnswer": 1,
    "explanation": "Homem jovem com dor que começou no epigástrio e migrou para a fossa ilíaca direita, náuseas, hiporexia, febre, defesa e descompressão brusca dolorosa na FID, leucocitose de 17.000 com desvio: é apendicite aguda clássica.\n\nPelo escore de Alvarado, ele soma pelo menos 8 pontos (migração da dor, anorexia, náuseas, dor em FID, descompressão, febre e leucocitose), o que torna o diagnóstico clínico muito provável. Em homem jovem com quadro típico, exames de imagem não acrescentam e só atrasam a cirurgia; a conduta é apendicectomia, com antibiótico profilático.\n\nA imagem fica para os casos duvidosos (escore intermediário), mulheres em idade fértil, idosos, crianças e suspeita de complicação.",
    "commentary": "Tomografia de abdome (A): tem ótima acurácia, mas é desnecessária quando a clínica já confirma o diagnóstico; atrasa a cirurgia e irradia o paciente.\n\nUltrassonografia (C): útil em crianças, gestantes e casos duvidosos; aqui não muda a conduta.\n\nAntibiótico e observação (D): o tratamento só com antibiótico é opção estudada para apendicite não complicada confirmada por imagem, com maior recorrência; com peritonismo e sem imagem, não é a conduta indicada.",
    "tip": "Homem jovem, dor migratória para FID, peritonismo e leucocitose (Alvarado alto): cirurgia, sem precisar de imagem.",
    "reference": "JAMA 2021 - Acute Appendicitis Review.",
    "tags": [
      "gastroenterologia",
      "emergência"
    ]
  },
  {
    "id": "tp2024-91",
    "topography": "5.2",
    "topic": "Puerpério",
    "module": "Ginecologia e Obstetrícia",
    "text": "Puérpera (45 dias) com COVID-19 leve. Preocupada com a amamentação exclusiva. Qual a orientação?",
    "options": [
      "(A) Interromper amamentação; usar fórmula.",
      "(B) Continuar amamentando com precauções de higiene (máscara e lavagem das mãos).",
      "(C) Amamentar apenas se estiver vacinada.",
      "(D) Amamentar apenas se o bebê já tiver sido exposto."
    ],
    "correctAnswer": 1,
    "explanation": "O leite materno não é considerado meio de passagem do SARS-CoV-2 para o bebê, e amamentar continua trazendo benefícios ao bebê, inclusive anticorpos. Por isso Ministério da Saúde, OMS e sociedades de pediatria recomendam que a mãe com COVID-19, suspeita ou confirmada, continue amamentando.\n\nO cuidado é evitar a transmissão por gotículas: usar máscara durante as mamadas, higienizar as mãos antes de pegar a criança e higienizar superfícies. Essa orientação vale independentemente de a mãe estar vacinada.",
    "commentary": "Interromper e usar fórmula (A): suspender o aleitamento não protege o bebê, já que o leite não transmite o vírus, e o priva dos benefícios da amamentação.\n\nAmamentar só se vacinada (C): a recomendação de manter o aleitamento não depende do estado vacinal da mãe.\n\nAmamentar só se o bebê já foi exposto (D): não há base para essa restrição; com as medidas de higiene, a amamentação deve continuar em qualquer caso.",
    "tip": "Mãe com COVID-19: continua amamentando, com máscara e mãos lavadas.",
    "reference": "Centers for Disease Control and Prevention. (2021). Care for Breastfeeding People: Interim Guidance on Breastfeeding and Breast Milk Feeds in the Context of COVID-19. CDC. World Health Organization. (2020). Breastfeeding and COVID19: Scientific Brief. WHO. American Academy of Pediatrics. (2021). Breastfeeding During the COVID-19 Pandemic. AAP. Ministério da Saúde do Brasil (2021) Campanha incentiva o aleitamento materno no Brasil",
    "tags": [
      "puerpério",
      "aleitamento"
    ]
  },
  {
    "id": "tp2021-93",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 34 anos, veio à consulta médica de rotina. Na anamnese, referiu que seu pai havia apresentado câncer de mama aos 40 anos de idade. O exame das mamas foi normal. A conduta é indicar:",
    "options": [
      "(A) Mamografia imediatamente e controle anual.",
      "(B) Mamografia anual a partir de 40 anos.",
      "(C) Mamografia bianual a partir dos 40 anos.",
      "(D) Ultrassom de mamas imediatamente."
    ],
    "correctAnswer": 0,
    "explanation": "A presença de câncer de mama em parente masculino de primeiro grau, independentemente da idade do diagnóstico de parentesco, eleva de maneira acentuada a susceptibilidade familiar a mutações hereditárias (ex: genes BRCA1/2), enquadrando a paciente no grupo de alto risco. O rastreamento de alto risco com mamografia deve iniciar aos 30 anos de idade, ou 10 anos antes do tumor do parente jovem mais próximo (nunca antes dos 25 anos). Como a paciente tem 34 anos, deve iniciar mamografia anual imediatamente.",
    "commentary": "Grupos populacionais de alto risco para neoplasia de mama devem receber rastreamento anual individualizado antecipado e diferenciado. O câncer de mama no pai (masculino) confere alto risco hereditário para a prole. Recomenda-se iniciar a mamografia anual retrospectivamente aos 30 anos ou estimando dez anos antes do aparecimento do câncer familiar primário de maior juventude relevante. Tendo o pai recebido o diagnóstico aos 40 anos, a paciente deve iniciar sua mamografia agora (imediatamente), aos 34 anos, de forma anual.",
    "reference": "Diretrizes para a detecção precoce do câncer de mama no Brasil, INCA, 2015; Cadernos de Atenção Básica de Controle dos Cânceres nº 13, Ministério da Saúde.",
    "tags": [
      "mastologia",
      "rastreamento",
      "câncer de mama"
    ]
  },
  {
    "id": "tp2022-109",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Saúde Coletiva",
    "text": "Gestante de 32 semanas com HIV positivo recém-descoberto. CV desconhecida. Sobre as recomendações do Ministério da Saúde para o parto:",
    "options": [
      "(A) Parto natural induzido na 34ª semana.",
      "(B) Cesárea eletiva após a 38ª semana e AZT injetável 3h antes.",
      "(C) Parto induzido apenas se ultrapassar a 40ª semana com AZT injetável.",
      "(D) Cesárea eletiva após 34 semanas."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante com HIV descoberto com 32 semanas e sem carga viral: a via de parto é decidida pela carga viral a partir de 34 semanas. Se nesse momento ela não é conhecida, ou passa de 1.000 cópias/mL, o Ministério da Saúde indica cesárea eletiva a partir de 38 semanas, antes do início do trabalho de parto e com bolsa íntegra, porque isso reduz a transmissão vertical.\n\nNessas gestantes, o AZT (zidovudina) intravenoso é iniciado pelo menos 3 horas antes da cesárea (ou no início do trabalho de parto) e mantido até o clampeamento do cordão. Ao mesmo tempo, ela deve começar já a terapia antirretroviral e colher a carga viral, que pode mudar o planejamento se vier baixa a tempo.",
    "commentary": "Parto natural induzido com 34 semanas (A): indução prematura não tem indicação, e o parto vaginal só é opção com carga viral abaixo de 1.000 cópias/mL; o dolutegravir oral não substitui o AZT intravenoso no parto.\n\nIndução só após 40 semanas (C): com carga viral desconhecida, a via indicada é a cesárea eletiva, não a espera pelo trabalho de parto.\n\nCesárea eletiva após 34 semanas (D): antecipar a cesárea traria riscos de prematuridade; ela é programada a partir de 38 semanas.",
    "tip": "HIV na gestação com carga viral desconhecida ou acima de 1.000 após 34 semanas: cesárea eletiva com 38 semanas + AZT IV 3 h antes.",
    "reference": "Protocolo Transmissão Vertical HIV/Sífilis/Hepatites, 2022.",
    "tags": [
      "obstetrícia",
      "infectologia"
    ]
  },
  {
    "id": "tp2022-18",
    "topography": "1.1",
    "topic": "Meningite",
    "module": "Ciências Básicas",
    "text": "Criança de 4 anos é atendida no pronto-socorro com história de um dia de febre alta e cefaleia intensa. Ao exame, nota-se rigidez de nuca. A amostra colhida do líquor apresenta conteúdo turvo e na bacterioscopia visualizam-se diplococos Gram-negativos. O provável patógeno é:",
    "options": [
      "(A) Streptococcus pneumoniae",
      "(B) Staphylococcus aureus",
      "(C) Neisseria meningitidis",
      "(D) Haemophilus influenzae"
    ],
    "correctAnswer": 2,
    "explanation": "Febre alta, cefaleia intensa e rigidez de nuca com líquor turvo indicam meningite bacteriana. A bacterioscopia com diplococos Gram-negativos aponta para Neisseria meningitidis, o meningococo, que também pode causar meningococcemia com petéquias e choque.\n\nNa prática: iniciar ceftriaxona sem atraso, notificar imediatamente e fazer quimioprofilaxia dos contatos próximos (rifampicina é a opção mais usada).",
    "commentary": "Streptococcus pneumoniae (A): também causa meningite, mas aparece como diplococo Gram-positivo (lanceolado).\n\nStaphylococcus aureus (B): é coco Gram-positivo em cachos e é causa rara de meningite fora de contexto de neurocirurgia, trauma ou derivação.\n\nHaemophilus influenzae (D): causa meningite em crianças pequenas (hoje rara com a vacina), mas é cocobacilo Gram-negativo, não diplococo.",
    "tip": "Líquor com diplococo Gram-negativo = meningococo; Gram-positivo = pneumococo; cocobacilo Gram-negativo = Haemophilus.",
    "reference": "JAWETZ, E. et al. Microbiologia médica. 21. ed. Rio de Janeiro: Guanabara Koogan, 2000.",
    "tags": [
      "microbiologia",
      "pediatria",
      "infectologia"
    ]
  },
  {
    "id": "enamed-2025-52",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Mãe de menina de 11 meses, em consulta de puericultura, relata que não há queixas específicas no momento e refere que a criança está começando a trocar passos de maneira independente. Apresenta marcos do desenvolvimento anteriores a 11 meses dentro da normalidade e bom ganho pôndero-estatural. Gestação e parto sem intercorrências.\n\nO reflexo primitivo usualmente presente nessa faixa etária é o",
    "options": [
      "(A) reflexo plantar.",
      "(B) reflexo de Moro.",
      "(C) reflexo de procura.",
      "(D) reflexo tônico cervical."
    ],
    "correctAnswer": 0,
    "explanation": "O reflexo plantar (Babinski fisiológico) é um reflexo primitivo que normalmente permanece presente em lactentes e crianças pequenas, podendo persistir de forma fisiológica até aproximadamente 12 a 24 meses de idade devido à incompleta mielinização do trato corticoespinal (via piramidal).",
    "commentary": "Os demais reflexos primitivos desaparecem bem mais cedo no desenvolvimento do lactente normal: o reflexo de procura (C) some com 3 a 4 meses; o reflexo de Moro (B) desaparece entre 4 e 6 meses; e o reflexo tônico-cervical assimétrico (D) desaparece por volta dos 6 meses de idade.",
    "reference": "Nelson Tratado de Pediatria / Sociedade Brasileira de Pediatria (SBP)",
    "tags": [
      "pediatria",
      "puericultura",
      "desenvolvimento infantil",
      "reflexos primitivos"
    ]
  },
  {
    "id": "unifesp2025-14",
    "module": "Cirurgia",
    "text": "Mulher, 32 anos, vem ao ambulatório com tubo T devido estenose traqueal. Refere que está com esta órtese há 7 meses. Durante investigação complementar é realizada uma broncoscopia que evidencia estenose fixa, compreendendo 1º e 2º anéis traqueais sem processo inflamatório local.\n\nQual a conduta mais adequada?",
    "options": [
      "(A) Realizar a troca do tubo T.",
      "(B) Programar traqueoplastia.",
      "(C) Corticoterapia.",
      "(D) Cânula metálica."
    ],
    "correctAnswer": 1,
    "explanation": "Estenose traqueal fixa, curta (1º e 2º anéis), sem atividade inflamatória e já tratada com órtese (tubo T) por 7 meses: lesão cicatricial madura.\n\nSem inflamação e com segmento curto, a paciente é candidata ao tratamento definitivo com ressecção do segmento estenótico e anastomose término-terminal (traqueoplastia), que tem altas taxas de cura. O tubo T é uma medida temporária enquanto a lesão amadurece ou quando o paciente não pode ser operado.",
    "commentary": "Troca do tubo T (A): perpetua o tratamento paliativo em uma paciente candidata à correção definitiva.\n\nCorticoterapia (C): útil na fase inflamatória; não age sobre estenose fibrótica madura.\n\nCânula metálica (D): é uma traqueostomia definitiva, que não trata a estenose e compromete a fonação.",
    "reference": "Grillo HC — Surgery of the Trachea and Bronchi / Diretrizes da SBCT",
    "tags": [
      "cirurgia torácica",
      "estenose traqueal"
    ]
  },
  {
    "id": "hosbos2027-49",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "G.B.V., 18 anos, com queixa de amenorreia primária. Ao exame físico: estatura 1,75m, IMC 21 kg/m², mamas desenvolvidas (Tanner M4), pelos pubianos e axilares escassos (Tanner P1) e abaulamento sugestivo de hérnia inguinal bilateral. Paciente nega atividade sexual. Ultrassom pélvico revela: ausência de útero e ovários.\n\nDe acordo com o caso acima, assinale a alternativa que representa o diagnóstico mais provável.",
    "options": [
      "(A) Síndrome de Mayer-Rokitansky-Kuster-Hauser (Agenesia mulleriana).",
      "(B) Disgenesia gonadal pura (Síndrome de Swyer).",
      "(C) Síndrome da insensibilidade completa aos androgênios.",
      "(D) Hiperplasia adrenal congênita forma não-clássica.",
      "(E) Síndrome de Turner."
    ],
    "correctAnswer": 2,
    "explanation": "Amenorreia primária em fenótipo feminino alto, com mamas bem desenvolvidas, pelos pubianos e axilares ausentes ou escassos, hérnias inguinais bilaterais (testículos) e ausência de útero e ovários: síndrome de insensibilidade completa aos androgênios (cariótipo 46,XY).\n\nOs testículos produzem testosterona, que é aromatizada em estrogênio (por isso as mamas), mas os receptores androgênicos não funcionam (por isso não há pelos). O hormônio antimülleriano impede a formação de útero e trompas.",
    "commentary": "MRKH (A): agenesia mülleriana em 46,XX, com ovários normais e pelos normais.\n\nDisgenesia gonadal pura (B): gônadas em fita sem estrogênio, logo sem desenvolvimento mamário, e com útero presente.\n\nHAC não clássica (D): causa hiperandrogenismo, com útero e ovários presentes.\n\nTurner (E): baixa estatura, sem mamas (falência ovariana) e com útero presente.",
    "reference": "Speroff — Endocrinologia Ginecológica Clínica / Febrasgo — Amenorreia",
    "tags": [
      "ginecologia",
      "amenorreia primária",
      "insensibilidade androgênica",
      "distúrbios da diferenciação sexual"
    ]
  },
  {
    "id": "hosbos2025-92",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "O conjunto de ações que proporcionam o conhecimento, a detecção ou prevenção de qualquer mudança nos fatores determinantes e condicionantes de saúde individual ou coletiva, com a finalidade de recomendar e adotar as medidas de prevenção e controle das doenças ou agravos, refere-se ao conceito de",
    "options": [
      "(A) Vigilância Epidemiológica.",
      "(B) Promoção da Saúde.",
      "(C) Educação em Saúde.",
      "(D) Planejamento Sanitário.",
      "(E) Atenção Primária à Saúde."
    ],
    "correctAnswer": 0,
    "explanation": "A definição transcrita é a de vigilância epidemiológica pela Lei nº 8.080/1990 (art. 6º, § 2º): conjunto de ações que proporciona o conhecimento, a detecção ou a prevenção de qualquer mudança nos fatores determinantes e condicionantes da saúde individual ou coletiva, para recomendar e adotar medidas de prevenção e controle.",
    "commentary": "Promoção da saúde (B): ações para melhorar as condições de vida e capacitar a comunidade.\n\nEducação em saúde (C): processo pedagógico de construção de conhecimentos.\n\nPlanejamento sanitário (D): processo de gestão para definir prioridades e ações.\n\nAtenção primária (E): nível de atenção, porta de entrada do sistema.",
    "reference": "Lei nº 8.080/1990, art. 6º, § 2º",
    "tags": [
      "vigilância epidemiológica",
      "lei 8.080",
      "conceitos"
    ]
  },
  {
    "id": "hiae2025-25",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Paciente do sexo feminino, 12 anos, com quadro de dor em cólica intermitente em hipocôndrio direito há 2 meses. Realizou ultrassom de abdome, que revelou vesícula biliar normodistendida, paredes com diâmetro normal, contendo múltiplos cálculos em seu interior. Dentre as condições listadas a seguir, aquela que mais provavelmente se relaciona com o diagnóstico de colelitíase nessa paciente é:",
    "options": [
      "(A) puberdade precoce.",
      "(B) história familiar de colelitíase.",
      "(C) hipercolesterolemia familiar.",
      "(D) anemia falciforme."
    ],
    "correctAnswer": 3,
    "explanation": "Colelitíase em criança deve levantar suspeita de doença hemolítica crônica (cálculos de bilirrubinato de cálcio, pigmentares). A anemia falciforme é a principal causa no Brasil; esferocitose e talassemias também.",
    "commentary": "Puberdade precoce (A) e hipercolesterolemia familiar (C): não se associam de forma importante a cálculos na infância.\n\nHistória familiar (B): pesa pouco na criança.",
    "reference": "SBP — Colelitíase na infância / Sabiston Tratado de Cirurgia",
    "tags": [
      "cirurgia pediátrica",
      "colelitíase",
      "anemia falciforme",
      "doença hemolítica"
    ],
    "tip": "Cálculo biliar em criança: pense em hemólise (falciforme, esferocitose)."
  },
  {
    "id": "iog2026-47",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Qual instrumento metodológico é utilizado em vigilância epidemiológica para definir a existência ou não de uma epidemia?",
    "options": [
      "Comparação da prevalência com municípios vizinhos.",
      "Comparação da incidência com municípios vizinhos.",
      "Busca ativa de casos utilizando visitas domiciliares.",
      "Construção de um diagrama de controle."
    ],
    "correctAnswer": 3,
    "explanation": "Para saber se há epidemia, compara-se a incidência atual com a incidência esperada para o mesmo local e período, com base na série histórica. O instrumento é o diagrama de controle: calcula-se a média histórica (por mês ou semana) e um limite superior (média + 1,96 desvio-padrão, por exemplo); incidências acima desse limite caracterizam epidemia.",
    "commentary": "Comparar prevalência com municípios vizinhos (A): epidemia se avalia por casos novos (incidência), no próprio local, contra seu histórico.\n\nComparar incidência com vizinhos (B): realidades diferentes; a referência é a série histórica do próprio local.\n\nBusca ativa (C): é estratégia de investigação de casos, não método para definir epidemia.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde / Rouquayrol — Epidemiologia & Saúde",
    "tags": [
      "vigilância epidemiológica",
      "diagrama de controle",
      "epidemia",
      "incidência"
    ],
    "tip": "Epidemia: incidência acima do limite superior do diagrama de controle."
  },
  {
    "id": "hpp2026-32",
    "topography": "16",
    "topic": "Abdome agudo",
    "module": "Cirurgia",
    "text": "Menino com 2 anos de idade iniciou há 4 horas com episódios intermitentes de choro intenso, vômitos e evacuação com muco e sangue. No exame físico apresenta abdome distendido, doloroso à palpação e massa palpável em abdome à direita. O diagnóstico mais provável é:",
    "options": [
      "Doença de Hirschsprung.",
      "Diverticulite de Meckel.",
      "Apendicite aguda.",
      "Intussuscepção intestinal."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 2 anos com crises de choro intenso e intermitente (cólica), vômitos, fezes com muco e sangue (\"geleia de framboesa\") e massa palpável em abdome direito (\"em salsicha\"): intussuscepção intestinal, geralmente ileocólica.\n\nO ultrassom mostra o sinal do alvo; sem sinais de peritonite, o tratamento é a redução hidrostática ou pneumática guiada por imagem.",
    "commentary": "Doença de Hirschsprung (A): constipação crônica desde o período neonatal (atraso na eliminação de mecônio), distensão; não cursa com crises de cólica e fezes em geleia.\n\nDiverticulite de Meckel (B): pode simular apendicite; o divertículo sangra de forma indolor (por mucosa gástrica ectópica), sem massa palpável.\n\nApendicite (C): dor contínua migratória para fossa ilíaca direita, febre; fezes com sangue e massa em salsicha não são típicas.",
    "reference": "Nelson Textbook of Pediatrics — Intussuscepção / SBP",
    "tags": [
      "intussuscepção intestinal",
      "abdome agudo pediátrico",
      "fezes em geleia de framboesa"
    ],
    "tip": "Cólica + geleia de framboesa + massa em salsicha = intussuscepção."
  },
  {
    "id": "famema2025-7",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "Paciente de 64 anos, hipertenso controlado há vários anos, fez uso recente de anti-inflamatório para um quadro de dor lombar e está apresentando há 7 dias declínio na taxa de filtração glomerular. É considerado critério KDIGO:",
    "options": [
      "elevação absoluta na creatinina ≥ 0,3 mg/dL dentro de 48 horas.",
      "redução do débito urinário < 0,3 mL/kg/hora por um período maior que 6 horas.",
      "aumento relativo ≥ 1,0 vez a creatinina basal sabida na última semana.",
      "aumento relativo ≥ 1,0 vez a creatinina basal presumida na última semana."
    ],
    "correctAnswer": 0,
    "explanation": "Pelo KDIGO, lesão renal aguda é definida por qualquer um dos critérios: aumento da creatinina ≥ 0,3 mg/dL em 48 horas; aumento ≥ 1,5 vez a basal conhecida ou presumida nos últimos 7 dias; ou débito urinário < 0,5 mL/kg/h por 6 horas.\n\nO caso (AINE em idoso hipertenso, provavelmente usando IECA/BRA) é típico de LRA pré-renal hemodinâmica, e a alternativa A traz o critério absoluto exatamente como o KDIGO define.",
    "commentary": "Débito urinário < 0,3 mL/kg/h por > 6 h (B): o corte do KDIGO é < 0,5 mL/kg/h por 6 h; < 0,3 mL/kg/h por 24 h já é estágio 3.\n\nAumento ≥ 1,0 vez a basal sabida (C) e presumida (D): o critério relativo é aumento de 1,5 vez (50%) a basal; 1,0 vez significa creatinina igual à basal.",
    "tip": "KDIGO: +0,3 mg/dL em 48 h, ou 1,5× a basal em 7 dias, ou diurese < 0,5 mL/kg/h por 6 h.",
    "reference": "KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl, 2012.",
    "tags": [
      "lesão renal aguda",
      "KDIGO",
      "AINE"
    ]
  },
  {
    "id": "famema2026-55",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "Um fator de risco para incontinência urinária e prolapso de órgãos pélvicos é",
    "options": [
      "a síndrome de Marfan.",
      "o índice de massa corpórea (IMC) abaixo de 15.",
      "o parto cesáreo.",
      "a cor preta."
    ],
    "correctAnswer": 0,
    "explanation": "A síndrome de Marfan é uma doença do tecido conjuntivo (alteração da fibrilina) que deixa fáscias e ligamentos do assoalho pélvico mais frágeis; por isso aumenta o risco de prolapso de órgãos pélvicos e de incontinência urinária, como outras colagenopatias (Ehlers-Danlos). Os demais fatores de risco principais são parto vaginal (sobretudo múltiplo, com fórceps ou fetos grandes), idade, menopausa, obesidade e aumento crônico da pressão abdominal.",
    "commentary": "IMC abaixo de 15 (B): o fator de risco é o excesso de peso (obesidade), que aumenta a pressão abdominal.\n\nParto cesáreo (C): a cesárea tem menor risco de lesão do assoalho que o parto vaginal; o fator de risco é o parto vaginal.\n\nCor preta (D): mulheres negras têm menor prevalência de prolapso; mulheres brancas e hispânicas têm maior risco.",
    "tip": "Prolapso e incontinência: parto vaginal, idade, menopausa, obesidade, tosse/constipação crônicas e colagenopatias (Marfan, Ehlers-Danlos).",
    "reference": "FEBRASGO. Prolapso genital – Protocolo, 2021. Jelovsek JE et al. Pelvic organ prolapse. Lancet, 2007.",
    "tags": [
      "prolapso genital",
      "incontinência urinária",
      "síndrome de Marfan"
    ]
  },
  {
    "id": "famerp2026-22",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 30 anos, G2 P2 (2 partos vaginais), procura Unidade Básica de Saúde por queixa de dor abdominal em baixo ventre há um mês e foi colhido seu primeiro exame de citologia cervical convencional. O resultado da citologia oncótica revelou uma lesão intra-epitelial de alto grau de colo de útero (NIC 3).\n\nO próximo passo para o diagnóstico é:",
    "options": [
      "Colher PCR para HPV com genotipagem",
      "Encaminhar para colposcopia e provável biopsia",
      "Conização de colo de útero por cirurgia de alta frequência (CAF)",
      "Aguardar 6 meses e realizar nova coleta de citologia oncótica"
    ],
    "correctAnswer": 1,
    "explanation": "Citologia com lesão intraepitelial de alto grau (HSIL) — a citologia não dá \"NIC 3\", que é diagnóstico histológico, mas o enunciado indica lesão de alto grau. Pelas Diretrizes Brasileiras, toda mulher com HSIL na citologia deve ser encaminhada à colposcopia; se a colposcopia for satisfatória com achados maiores e JEC visível, pode-se fazer biópsia ou, em mulheres ≥ 25 anos, até \"ver e tratar\" (EZT).",
    "commentary": "Teste de HPV com genotipagem (A): não muda a conduta na HSIL; a colposcopia é obrigatória.\n\nConização direta (C): o tratamento é decidido após a colposcopia (\"ver e tratar\" exige achados colposcópicos compatíveis).\n\nRepetir citologia em 6 meses (D): é a conduta para LSIL, não para lesão de alto grau.",
    "tip": "HSIL na citologia = colposcopia sempre.",
    "reference": "INCA. Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2ª ed., 2016.",
    "tags": [
      "HSIL",
      "colposcopia",
      "rastreamento de câncer do colo",
      "NIC 3"
    ]
  },
  {
    "id": "amp2026-24",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 22 anos, G1P0, com 10 semanas de gestação, traz sorologia com IgG e IgM reagentes para Toxoplasma gondii. Ela está assintomática e sem alterações no exame físico. Não há exames prévios disponíveis. Assinale a alternativa que considera o diagnóstico mais provável e a conduta inicial, respectivamente, para essa paciente.",
    "options": [
      "Infecção antiga: manter pré-natal habitual e repetir sorologia no terceiro trimestre.",
      "Sorologia falsa-positiva: solicitar PCR para toxoplasma no sangue materno e repetir IgM em 2 semanas.",
      "Infecção recente: indicar esquema triplo com sulfadiazina, pirimetamina e ácido folínico por 6 semanas.",
      "Infecção recente: iniciar espiramicina imediatamente e encaminhar para ultrassonografia morfológica precoce.",
      "Infecção de data indeterminada: solicitar teste de avidez da IgG e iniciar espiramicina enquanto aguarda resultado."
    ],
    "correctAnswer": 4,
    "explanation": "IgG e IgM reagentes no primeiro trimestre, sem exames anteriores: a IgM pode persistir por meses ou anos, então não se sabe se a infecção é recente ou antiga — data indeterminada.\n\nA conduta é pedir o teste de avidez de IgG (avidez alta antes de 16 semanas indica infecção há mais de 3–4 meses, anterior à gestação) e iniciar espiramicina enquanto se aguarda, para reduzir a transmissão vertical.",
    "commentary": "Infecção antiga e pré-natal habitual (A): sem avidez não se pode afirmar que é antiga.\n\nFalso-positivo e PCR materna (B): a PCR no sangue materno não é o exame de escolha; a avidez esclarece a data.\n\nInfecção recente com esquema tríplice (C): o esquema tríplice é para infecção fetal confirmada (PCR no líquido amniótico) ou após 16–18 semanas em casos selecionados; e não está provado que a infecção seja recente.\n\nInfecção recente com espiramicina (D): a espiramicina está correta, mas não se pode afirmar que a infecção é recente.",
    "reference": "Ministério da Saúde — Protocolo de toxoplasmose gestacional e congênita (2022) / FEBRASGO",
    "tags": [
      "toxoplasmose na gestação",
      "teste de avidez",
      "espiramicina"
    ],
    "tip": "IgG + IgM no 1º trimestre: avidez de IgG e espiramicina enquanto espera."
  },
  {
    "id": "amrigs2025-85",
    "module": "Clínica Médica",
    "text": "Vilmar, 62 anos, com hipertensão arterial sistêmica, diabético e com história de depressão, vem à consulta na Unidade de Saúde queixando-se de edema em ambos os tornozelos. Qual das medicações de uso contínuo utilizada pelo paciente é a causa mais provável do edema perimaleolar?",
    "options": [
      "Losartana.",
      "Fluoxetina.",
      "Anlodipino.",
      "Metformina."
    ],
    "correctAnswer": 2,
    "explanation": "Edema maleolar bilateral é o efeito adverso mais característico dos bloqueadores dos canais de cálcio di-hidropiridínicos, como o anlodipino. Ocorre por vasodilatação arteriolar pré-capilar, que aumenta a pressão hidrostática capilar — por isso não melhora com diurético. Reduzir a dose, trocar o fármaco ou associar IECA/BRA (que dilata o lado venoso) ajuda.",
    "commentary": "Losartana (A): BRA não causa edema; pelo contrário, reduz o edema do anlodipino.\n\nFluoxetina (B): não tem edema periférico como efeito típico.\n\nMetformina (D): não causa edema (diferente da pioglitazona).",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — SBC 2020",
    "tags": [
      "anlodipino",
      "bloqueadores dos canais de cálcio",
      "edema maleolar",
      "efeitos adversos"
    ],
    "tip": "Edema de tornozelo em hipertenso: pense em anlodipino."
  },
  {
    "id": "cerman2025-48",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Assinale a alternativa que corresponde a complicação mais frequente das gestações dicoriônicas:",
    "options": [
      "(A) Sequência anemia-policitemia",
      "(B) Síndrome da transfusão feto-fetal",
      "(C) Restrição de crescimento fetal seletiva",
      "(D) Sequência de perfusão arterial reversa"
    ],
    "correctAnswer": 2,
    "explanation": "Nas gestações dicoriônicas, cada feto tem sua placenta e não há anastomoses vasculares. As complicações são as de qualquer gemelar: prematuridade, pré-eclâmpsia e restrição de crescimento seletiva (discordância de crescimento), esta a mais citada entre as opções.",
    "commentary": "Sequência anemia-policitemia (A): exclusiva das monocoriônicas (anastomoses pequenas).\n\nTransfusão feto-fetal (B): exclusiva das monocoriônicas diamnióticas.\n\nPerfusão arterial reversa (D): gemelar acárdico, só em monocoriônicas.",
    "reference": "ISUOG Practice Guidelines: role of ultrasound in twin pregnancy (2016/2025)",
    "tags": [
      "gestação gemelar",
      "dicoriônica",
      "restrição de crescimento seletiva"
    ]
  },
  {
    "id": "cerman2026-58",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "De acordo com o Manual de Gestação de Alto Risco do Ministério da Saúde, qual das condições a seguir é considerada fator de alto risco para hemorragia pós-parto imediata?",
    "options": [
      "(A) Cesariana prévia.",
      "(B) Corioamnionite.",
      "(C) Placenta prévia.",
      "(D) Macrossomia fetal."
    ],
    "correctAnswer": 2,
    "explanation": "Na estratificação de risco para hemorragia pós-parto do MS/OPAS, placenta prévia ou acretismo é fator de alto risco (junto com sangramento ativo à admissão, hematócrito < 30%, plaquetas < 100.000, coagulopatia e dois ou mais fatores de médio risco).",
    "commentary": "Cesárea prévia (A): é fator de médio risco (ou baixo, conforme número).\n\nCorioamnionite (B): é fator de médio risco.\n\nMacrossomia (D): é fator de médio risco.",
    "reference": "OPAS/Ministério da Saúde — Recomendações assistenciais para prevenção, diagnóstico e tratamento da hemorragia obstétrica (2018)",
    "tags": [
      "hemorragia pós-parto",
      "estratificação de risco",
      "placenta prévia"
    ]
  },
  {
    "id": "enare2025-85",
    "module": "Saúde Coletiva",
    "text": "Milton teve o diagnóstico de monkeypox confirmado por meio de PCR positivo. Ele se enquadra no grupo de indivíduos com alto risco de desenvolver formas graves.\n\nSeu monitoramento deve acontecer:",
    "options": [
      "a cada 2 dias",
      "a cada 3 dias",
      "a cada 7 dias",
      "a cada 15 dias",
      "diariamente"
    ],
    "correctAnswer": 4,
    "explanation": "Pelas orientações do Ministério da Saúde para mpox, os casos confirmados em isolamento devem ser monitorados até a resolução das lesões. Pacientes com fatores de risco para formas graves (imunossuprimidos, PVHIV com CD4 baixo, gestantes, crianças) devem ter monitoramento diário, pela possibilidade de evolução rápida, complicações e necessidade de antiviral ou internação. Nos demais, o monitoramento pode ser a cada 48 horas.",
    "commentary": "A cada 2 dias (A): é a periodicidade para casos sem risco de gravidade.\n\nA cada 3 (B), 7 (C) e 15 dias (D): intervalos longos demais para quem tem risco de evolução grave.\n\nGabarito oficial do ENARE 2025.",
    "reference": "Ministério da Saúde – Nota técnica e Plano de Contingência para Mpox; Guia de Vigilância em Saúde",
    "tags": [
      "mpox",
      "monkeypox",
      "vigilância epidemiológica",
      "monitoramento de casos"
    ],
    "tip": "Mpox com risco de gravidade: monitoramento diário."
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
    "id": "viv2026-34",
    "module": "Pediatria",
    "text": "Adolescente de 14 anos é avaliado por hipertensão arterial sistêmica. O exame físico revela pulsos femorais diminuídos e atrasados em relação aos radiais. O diagnóstico correto é:",
    "options": [
      "Feocromocitoma",
      "Estenose Aórtica",
      "Coarctação da Aorta",
      "Hipertensão Renovascular"
    ],
    "correctAnswer": 2,
    "explanation": "Adolescente hipertenso com pulsos femorais diminuídos e atrasados em relação aos radiais (atraso radiofemoral): coarctação da aorta. A pressão nos membros superiores é maior que nos inferiores, e podem surgir sopro interescapular e, na radiografia, erosões costais (sinal de Roesler) e sinal do “3”. O tratamento é angioplastia com stent ou cirurgia.",
    "commentary": "Feocromocitoma (A): hipertensão paroxística com cefaleia, sudorese e palpitações; pulsos femorais normais.\n\nEstenose aórtica (B): sopro sistólico ejetivo e pulso parvus et tardus difuso, não restrito aos membros inferiores.\n\nHipertensão renovascular (D): causa frequente de hipertensão secundária na criança, mas não explica a diferença de pulsos.",
    "reference": "Sociedade Brasileira de Cardiologia; ESC Guidelines for adult congenital heart disease (2020)",
    "tags": [
      "coarctação da aorta",
      "hipertensão secundária",
      "cardiologia pediátrica"
    ],
    "tip": "Hipertensão com pulso femoral fraco e atrasado: coarctação."
  },
  {
    "id": "viv2026-100",
    "module": "Saúde Coletiva",
    "text": "Paciente, 40 anos, realiza mamografia que é classificada como BI-RADS 0. O significado e a conduta são:",
    "options": [
      "Achado suspeito; necessária biópsia percutânea",
      "Achado benigno; repetir o rastreamento de acordo com a idade",
      "Achado provavelmente benigno; controle radiológico em 6 meses",
      "Exame incompleto; necessita de avaliação adicional com incidências mamográficas extras ou ultrassonografia"
    ],
    "correctAnswer": 3,
    "explanation": "BI-RADS 0 significa avaliação incompleta: a mamografia não permite conclusão e é necessária avaliação adicional — incidências complementares (compressão localizada, magnificação), ultrassonografia ou comparação com exames anteriores — antes de classificar o achado.",
    "commentary": "Achado suspeito com biópsia (A): corresponde a BI-RADS 4 (ou 5, altamente sugestivo).\n\nAchado benigno com rastreamento habitual (B): corresponde a BI-RADS 2.\n\nProvavelmente benigno com controle em 6 meses (C): corresponde a BI-RADS 3.",
    "reference": "American College of Radiology – BI-RADS Atlas, 5ª ed.; Colégio Brasileiro de Radiologia",
    "tags": [
      "BI-RADS",
      "mamografia",
      "câncer de mama",
      "rastreamento"
    ],
    "tip": "BI-RADS 0 incompleto; 1 negativo; 2 benigno; 3 controle em 6 meses; 4 e 5 biópsia; 6 câncer comprovado."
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
    "id": "hevv2026-10",
    "module": "Cirurgia",
    "text": "Paciente do sexo masculino, melanodérmico, de 74 anos, portador de diabetes melito e hipertensão arterial em controle clínico, realizou colonoscopia de controle, que encontrou cinco pólipos no sigmoide, todos retirados e diagnosticados como adenomas tubulares de baixo grau.\n\nQual é a conduta CORRETA nesse caso?",
    "options": [
      "(A) Retirada endoscópica da mucosa nos locais de onde foram retirados os pólipos.",
      "(B) Sigmoidectomia por videocirurgia restrita ao segmento onde havia pólipos.",
      "(C) Repetir a colonoscopia após três anos para avaliação de todo o cólon.",
      "(D) Realizar retossigmoidoscopia anual para controle de novos pólipos."
    ],
    "correctAnswer": 2,
    "explanation": "Adenomas tubulares de baixo grau completamente ressecados são tratados pela própria polipectomia. Pelo número (5 a 10 adenomas, de alto risco pela contagem), a vigilância recomendada é colonoscopia completa em 3 anos (US Multi-Society Task Force 2020: 3–5 anos para 5–10 adenomas; a banca seguiu 3 anos). Deve-se ponderar a idade e as comorbidades para decidir manter a vigilância após os 75 anos.",
    "commentary": "Ressecção da mucosa no local (A): os pólipos já foram removidos e o laudo é de baixo grau; não há indicação de nova ressecção sem lesão residual.\n\nSigmoidectomia (B): cirurgia só se indica para pólipo maligno com critérios de risco ou lesão não ressecável endoscopicamente.\n\nRetossigmoidoscopia anual (D): avalia só o cólon distal e o intervalo anual é excessivo; a vigilância deve ser do cólon inteiro.",
    "reference": "US Multi-Society Task Force on Colorectal Cancer — Recommendations for Follow-up After Colonoscopy and Polypectomy (2020); ESGE Post-polypectomy surveillance (2020)",
    "tags": [
      "pólipos colorretais",
      "adenoma tubular",
      "colonoscopia",
      "vigilância pós-polipectomia"
    ]
  },
  {
    "id": "hnmd2025-42",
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
    "id": "hosbos2026-20",
    "module": "Cirurgia",
    "text": "Sobre as afecções cirúrgicas do tórax, assinale a alternativa correta.",
    "options": [
      "(A) O derrame pleural, via de regra, deve ser drenado cirurgicamente.",
      "(B) O hemotórax maciço é definido pela drenagem de 1.000 mL de sangue em 24 horas.",
      "(C) O pneumotórax hipertensivo deve ser confirmado por radiografia antes da drenagem.",
      "(D) O empiema pleural em fase fibrinopurulenta pode necessitar de decorticação cirúrgica.",
      "(E) O tratamento do quilotórax é exclusivamente cirúrgico desde o início."
    ],
    "correctAnswer": 3,
    "explanation": "O empiema evolui em três fases: exsudativa, fibrinopurulenta e organizada. Na fase fibrinopurulenta formam-se loculações e a drenagem simples pode falhar; nesse caso indicam-se fibrinolíticos intrapleurais ou abordagem cirúrgica (videotoracoscopia com desbridamento e decorticação).",
    "commentary": "Todo derrame drenado (A): muitos derrames (transudatos, parapneumônicos simples) não precisam de drenagem.\n\nHemotórax maciço com 1.000 mL em 24 h (B): é definido por ≥ 1.500 mL na drenagem inicial ou > 200 mL/h por 2–4 horas.\n\nConfirmar pneumotórax hipertensivo por radiografia (C): o diagnóstico é clínico, e a descompressão não espera imagem.\n\nQuilotórax só cirúrgico (E): o tratamento inicial é conservador (drenagem, dieta com triglicerídeos de cadeia média ou jejum com nutrição parenteral, octreotide).",
    "reference": "BTS Guideline for pleural disease (2023) / ATLS 10ª ed.",
    "tags": [
      "cirurgia torácica",
      "empiema pleural",
      "derrame pleural"
    ]
  }
];
