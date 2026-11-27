// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 4154;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 795,
  "Clínica Médica": 863,
  "Cirurgia": 771,
  "Ginecologia e Obstetrícia": 799,
  "Saúde Coletiva": 765,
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
    "key": "HOS-BOS",
    "label": "HOS-BOS",
    "kind": "Residência",
    "years": "2025–2027",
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
  "Cirurgia|HOS-BOS": 40,
  "Clínica Médica|HOS-BOS": 40,
  "Ginecologia e Obstetrícia|HOS-BOS": 40,
  "Pediatria|HOS-BOS": 41,
  "Saúde Coletiva|HOS-BOS": 39,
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
  "Saúde Coletiva|HEVV": 5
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
    "id": "tp2021-56",
    "topography": "8",
    "topic": "Síndrome de Cushing",
    "module": "Pediatria",
    "text": "Menina, 2 anos, apresentando pubarca, acne e fome excessiva há 6 meses. Ao exame físico é evidenciado estatura acima do percentil 95, obesidade, estadiamento puberal de Tanner = M1P3, hipertrofia de clitóris, estrias vinhosas em abdome, PA = 100 x 70 mmHg (>P95). A hipótese diagnóstica mais provável é:",
    "options": [
      "(A) Tumor de supra-renal.",
      "(B) Pubarca precoce idiopática.",
      "(C) Puberdade precoce central.",
      "(D) Hiperplasia congênita de suprarrenal."
    ],
    "correctAnswer": 0,
    "explanation": "Cenário clínico exuberante em lactente de 2 anos combinando sinais de virilização androgênica grave (pubarca no limite P3, clitoromegalia severa e acne) com marcadores cardinais de excesso de glicocorticoides/Cushing (obesidade rápida, hiperfagia, estrias vinhosas e hipertensão arterial grave). Essa hipersecreção mista adrenocortical é típica de neoplasias corticais (tumor de supra-renal).",
    "commentary": "Os tumores adrenocorticais na infância respondem por quadros de puberdade precoce periférica isossexual ou heterossexual de instalação agressiva. O achado misto de sintomas de Cushing e virilização acelerada decorre da produção aberrante simultânea de esteroides sexuais e cortisol livre pelas células adrenocorticais neoplásicas. A hiperplasia adrenal congênita se manifestaria mais precocemente ou não virilizaria em tal intensidade mista em fase de 2 anos com o Cushing concomitante.",
    "reference": "Oncologia Pediátrica — SBP; Nelson Tratado de Pediatria.",
    "tags": [
      "endocrinologia",
      "oncologia"
    ]
  },
  {
    "id": "tp2025-40",
    "topography": "10",
    "topic": "Dengue",
    "module": "Clínica Médica",
    "text": "Paciente do sexo feminino, 32 anos, há 4 dias apresentando febre aferida, mialgia, cefaleia e náuseas, conduzida como dengue após NS1 reagente no 2º dia de sintomas. Hoje comparece para reavaliação clínica. Ao exame físico, paciente consciente e orientada, porém sonolenta, com tempo de enchimento capilar de 4 segundos, extremidades frias, frequência cardíaca 120bpm e pressão arterial 100x60mmHg. A conduta imediata é:",
    "options": [
      "(A) Iniciar hidratação EV com SF 0,9% 20mL/kg em até 20 minutos e solicitar leito de terapia intensiva.",
      "(B) Iniciar hidratação EV com SF 0,9% 20mL/kg em 6 horas, com alta e reavaliação em 24 horas.",
      "(C) Iniciar hidratação EV com SF 0,9% 20mL/kg em 6 horas e internação em leito de enfermaria.",
      "(D) Iniciar expansão volêmica com albumina 5% EV e solicitar leito de terapia intensiva."
    ],
    "correctAnswer": 0,
    "explanation": "A paciente exibe sinais nítidos de choque circulatório hipotensivo por Dengue Grave (Grupo D). A conduta urgente de escolha é a infusão rápida de cristaloide (20 mL/kg em 20 minutos) e leito de terapia intensiva.",
    "commentary": "Conforme as diretrizes e fluxograma de manejo clínico de dengue para 2025 emitidos pelo Ministério da Saúde, a vigência de choque circulatório ativo (extremidades frias, perfusão de 4s, taquicardia descrita e alteração de nível com sonolência) eleva a paciente imediatamente ao Grupo D de gravidade clínica, determinando reidratação volêmica agressiva inicial ultra-rápida (20 mL/kg sob controle restrito em até 20 minutos) acompanhado de transferência de leito monitorizado em UTI.",
    "reference": "Fluxograma para o manejo clínico da dengue – Ministério da Saúde – 28/02/2025.",
    "tags": [
      "infectologia",
      "dengue",
      "emergência"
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
    "id": "tp2019-64",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Mulher de 65 anos apresenta há três dias icterícia, dor abdominal e urina de cor escura. Antecedentes pessoais: colecistopatia crônica calculosa, aguardando cirurgia. Exame físico: febril, ictérica 3+/4, com dor à palpação de hipocôndrio direito. Exames laboratoriais: bilirrubina total de 4,8 mg/dL (bilirrubina direta: 3,8 mg/dL), leucograma de 15.000/mm³ sem desvio.\n\nA hipótese diagnóstica mais provável é:",
    "options": [
      "(A) Cólica biliar",
      "(B) Pancreatite aguda",
      "(C) Colecistite aguda calculosa",
      "(D) Coledocolitíase com colangite"
    ],
    "correctAnswer": 3,
    "explanation": "Paciente com colelitíase que evolui com icterícia colestática (predomínio de bilirrubina direta), febre e dor em hipocôndrio direito — tríade de Charcot: coledocolitíase complicada por colangite.",
    "commentary": "A cólica biliar não causa febre nem icterícia. A colecistite aguda isolada não cursa com icterícia significativa. A pancreatite cursaria com dor em faixa e elevação de amilase/lipase.",
    "reference": "José Cesar Assef et. Al. Emergências cirúrgicas traumáticas e não traumáticas. Condutas e algorítimo. Capítulo 24. Colangite aguda. 9 13",
    "tags": [
      "cirurgia",
      "vias biliares",
      "colangite"
    ]
  },
  {
    "id": "tp2022-96",
    "module": "Ginecologia e Obstetrícia",
    "text": "Após a ovulação, o corpo lúteo produz progesterona. Na evolução da gestação, qual estrutura assume essa produção a partir da 12ª semana?",
    "options": [
      "(A) Ovário.",
      "(B) Placenta.",
      "(C) Cordão umbilical.",
      "(D) Colo uterino."
    ],
    "correctAnswer": 1,
    "explanation": "A placenta torna-se o principal local de produção de progesterona após o primeiro trimestre (transição lúteo-placentária).",
    "commentary": "A partir da 12ª semana, a placenta assume a produção hormonal necessária para a manutenção da gravidez.",
    "reference": "Febrasgo.",
    "tags": [
      "obstetrícia",
      "fisiologia"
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
    "id": "tp2021-116",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Considerando as recomendações sobre a saúde do idoso do Ministério da Saúde, assinale a ação preventiva que deve ser indicada para todos os idosos.",
    "options": [
      "(A) Vacinação anual antipneumocócica após 65 anos.",
      "(B) Vacinação anual contra Influenza após 60 anos.",
      "(C) Rastreamento com densitometria óssea após 60 anos.",
      "(D) Rastreamento com teste de esforço após 70 anos."
    ],
    "correctAnswer": 1,
    "explanation": "Pelo PNI e diretrizes de saúde do idoso do Brasil, a imunização anual preventiva contra o vírus Influenza (Gripe) é indicada para toda a população de idosos com idade igual ou superior a 60 anos.",
    "commentary": "A vacina de influenza é de ampla escala populacional universal. Diferentemente, a vacina antipneumocócica possui indicações mais restritas a subgrupos de risco específicos ou imunocomprometidos. O rastreio universal de osteoporose por densitometria óssea é recomendado somente a mulheres após os 65 anos ou de forma baseada em riscos individuais de fraturas antes dessa idade.",
    "reference": "Diretrizes para o Cuidado das Pessoas Idosas no SUS, Ministério da Saúde.",
    "tags": [
      "saúde do idoso",
      "imunização",
      "ações preventivas"
    ]
  },
  {
    "id": "tp2021-13",
    "topography": "14",
    "topic": "Choque",
    "module": "Ciências Básicas",
    "text": "Homem, 23 anos, vítima de trauma abdominal fechado com hipovolemia por provável hemorragia intra-abdominal. Qual é a ação direta das células justaglomerulares nessa situação?",
    "options": [
      "(A) Bloqueio da liberação do hormônio antidiurético.",
      "(B) Liberação de aldosterona.",
      "(C) Aumento da reabsorção da creatinina.",
      "(D) Liberação de renina."
    ],
    "correctAnswer": 3,
    "explanation": "As células justaglomerulares renais respondem diretamente à hipotensão arterial e hipovolemia por meio da síntese e liberação de renina para ativar o eixo SRAA.",
    "commentary": "A redução da pressão de perfusão na artéria aferente renal estimula as células do aparelho justaglomerular a secretar renina por ação direta. A renina cliva o angiotensinogênio hepático em angiotensina I, iniciando a cascata que estabiliza a pressão circulatória por vasoconstrição (via Angiotensina II) e retenção de sódio/água (via aldosterona, liberada pela adrenal pós-estímulo).",
    "reference": "Berne & Levy - Fisiologia - 6a Ed. Elsevier",
    "tags": [
      "fisiologia",
      "nefrologia",
      "fisiopatologia"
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
    "id": "unifesp2025-28",
    "topography": "14",
    "topic": "Choque",
    "module": "Clínica Médica",
    "text": "Homem, 27 anos de idade, previamente hígido, foi vítima de acidente automobilístico com sangramentos. Apresenta, à avaliação, PA = 94/52 mmHg, oligúria, creatinina = 1,9 mg/dL (VR 0,7 a 1,3 mg/dL), ureia = 96 mg/dL (VR 20 a 50 mg/dL), K = 6,1 mEq/L (VR 3,5 a 5,1 mEq/L), densidade urinária = 1036 (VR 1005 a 1030), fração de excreção de ureia = 27% e urina I com presença de cilindros hialinos abundantes.\n\nQual é o tratamento mais adequado neste momento?",
    "options": [
      "(A) Diálise de urgência.",
      "(B) Reposição de volume.",
      "(C) Droga inotrópica.",
      "(D) Furosemida intravenosa."
    ],
    "correctAnswer": 1,
    "explanation": "Lesão renal aguda em politraumatizado hipotenso por sangramento, com urina concentrada (densidade 1036), fração de excreção de ureia de 27% (< 35% sugere causa pré-renal) e cilindros hialinos (sedimento 'inocente'): LRA pré-renal por hipovolemia.\n\nO tratamento é a reposição volêmica (com controle do sangramento), que deve reverter a azotemia. O K de 6,1 sem descrição de alterações eletrocardiográficas não justifica, por si só, diálise de urgência.",
    "commentary": "Diálise de urgência (A): indicada para hipercalemia refratária, acidose grave, hipervolemia refratária ou uremia sintomática, ausentes aqui.\n\nInotrópico (C): o choque é hipovolêmico; a primeira medida é repor volume.\n\nFurosemida (D): agrava a hipovolemia e piora a lesão pré-renal.",
    "reference": "KDIGO Clinical Practice Guideline for Acute Kidney Injury",
    "tags": [
      "nefrologia",
      "lesão renal aguda",
      "pré-renal",
      "fração de excreção de ureia"
    ]
  },
  {
    "id": "hosbos2027-51",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente vem para avaliação pela medicina fetal, para ser submetida ao primeiro ultrassom da gestação. Refere idade gestacional cronológica de 8 semanas. À imagem, identificados 2 sacos gestacionais e 2 embriões, sendo 1 em cada saco gestacional.\n\nDe acordo com o caso apresentado e com os conhecimentos sobre gemelidade, assinale a alternativa correta.",
    "options": [
      "(A) A presença de 2 sacos gestacionais confirma gestação dizigótica.",
      "(B) Presença de 2 sacos gestacionais indica gestação monocoriônica e diamniótica.",
      "(C) A presença de 2 sacos gestacionais origina o sinal do lâmbda.",
      "(D) O sinal do T é característico de gestação dicoriônica.",
      "(E) Nesta gestação será identificada 1 placenta."
    ],
    "correctAnswer": 2,
    "explanation": "Dois sacos gestacionais separados, cada um com um embrião, na ultrassonografia de 8 semanas, indicam gestação dicoriônica e diamniótica.\n\nNa dicoriônica, o tecido coriônico se insinua entre as membranas na inserção placentária e forma o sinal do lambda (ou do twin peak). Na monocoriônica diamniótica, a membrana fina forma o sinal do T. A corionicidade é mais bem definida no primeiro trimestre.",
    "commentary": "Confirma dizigótica (A): cerca de 1/3 dos monozigóticos (divisão até o 3º dia) também são dicoriônicos; a corionicidade não define a zigoticidade.\n\nMonocoriônica diamniótica (B): esta tem um único saco coriônico com duas cavidades amnióticas.\n\nSinal do T na dicoriônica (D): o sinal do T é da monocoriônica.\n\nUma placenta (E): na dicoriônica há duas placentas (que podem se fundir, mas os córions são separados).",
    "reference": "ISUOG Practice Guidelines: role of ultrasound in twin pregnancy / Zugaib Obstetrícia",
    "tags": [
      "obstetrícia",
      "gestação gemelar",
      "corionicidade",
      "sinal do lambda"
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
    "id": "susba2025-8",
    "topography": "6.1",
    "topic": "Osteoporose",
    "module": "Clínica Médica",
    "text": "Mulher, 65 anos de idade, comparece à UBS para consulta de rotina. Refere dor lombar ocasional, sem outras queixas. Ao exame físico, apresenta leve cifose dorsal e sua estatura parece estar diminuída em 4cm em relação à altura da juventude.\n\nOs achados mais provavelmente encontrados numa radiografia de tórax desta paciente:",
    "options": [
      "(A) Presença de osteófitos e estreitamento do canal vertebral.",
      "(B) Cifose torácica aumentada e presença de cistos ósseos.",
      "(C) Calcificação da aorta abdominal e aumento do espaço intervertebral.",
      "(D) Redução da densidade óssea e fraturas por compressão vertebral."
    ],
    "correctAnswer": 3,
    "explanation": "Na osteoporose avançada, a radiografia (o perfil do tórax mostra a coluna torácica) evidencia osteopenia — rarefação óssea, com trabéculas verticais mais visíveis — e fraturas vertebrais por compressão (achatamento em cunha, vértebras bicôncavas), que explicam a cifose e a perda de altura.",
    "commentary": "Osteófitos e estreitamento do canal (A): são achados de doença degenerativa (espondiloartrose).\n\nCistos ósseos (B): a cifose aumentada é esperada, mas cistos ósseos não fazem parte da osteoporose (sugerem outras doenças, como hiperparatireoidismo ou lesões líticas).\n\nCalcificação aórtica e aumento do espaço intervertebral (C): a calcificação aórtica pode ocorrer na idosa, mas não explica o quadro; e o espaço intervertebral não aumenta.",
    "reference": "PCDT Osteoporose — Ministério da Saúde",
    "tags": [
      "reumatologia",
      "osteoporose",
      "fratura vertebral",
      "radiologia"
    ]
  },
  {
    "id": "iog2026-13",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Mulher de 65 anos de idade, com queixa de epigastralgia há 3 meses, realizou endoscopia digestiva alta com achado de lesão ulcerada de 2,2 cm em fundo gástrico. Relatório anatomopatológico confirmou Adenocarcinoma gástrico indiferenciado com células em anel de sinete. Tomografia computadorizada mostrou somente lesão gástrica, sem metástases.\n\nA paciente deverá ser submetida a:",
    "options": [
      "Quimioterapia e radioterapia neoadjuvantes.",
      "Mucosectomia endoscópica.",
      "Gastrectomia subtotal com linfadenectomia D2.",
      "Gastrectomia total com linfadenectomia D2."
    ],
    "correctAnswer": 3,
    "explanation": "Adenocarcinoma gástrico de fundo (terço proximal), ulcerado, de 2,2 cm e com células em anel de sinete, sem metástases. Não preenche critérios de ressecção endoscópica e, pela localização proximal, a cirurgia com margem adequada é a gastrectomia total com linfadenectomia D2.\n\nPela banca, a resposta é a cirurgia. Na prática, para tumores a partir de T2 ou com linfonodo positivo, as diretrizes atuais indicam quimioterapia perioperatória (FLOT) antes e depois da gastrectomia; o enunciado não traz o estadiamento T/N para essa decisão.",
    "commentary": "Quimioterapia e radioterapia neoadjuvantes (A): a radioterapia não faz parte do tratamento padrão do câncer de corpo e fundo gástrico; a quimioterapia perioperatória, quando indicada, acompanha a cirurgia, que continua sendo a resposta.\n\nMucosectomia (B): só para câncer precoce bem selecionado; lesão ulcerada, maior que 2 cm e indiferenciada tem alto risco de metástase linfonodal.\n\nGastrectomia subtotal (C): é para tumores distais (antro); no fundo gástrico não dá margem.",
    "reference": "Japanese Gastric Cancer Treatment Guidelines 2021 / NCCN — Gastric Cancer / Consenso Brasileiro de Câncer Gástrico",
    "tags": [
      "cirurgia oncológica",
      "câncer gástrico",
      "gastrectomia total",
      "linfadenectomia D2"
    ],
    "tip": "Câncer gástrico proximal: gastrectomia total + D2. Distal: subtotal + D2."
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
    "id": "cesupa2025-32",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "A placenta prévia é uma patologia que requer manejo especial durante o pré-natal e o parto. Paciente grávida de 34 semanas, primigesta, com diagnóstico de placenta prévia de inserção baixa, 02 cm do orifício interno do colo uterino.\n\nDiante dessa informação, qual seria a via de parto para essa paciente?",
    "options": [
      "Cesariana segmentar pelo risco de hemorragia durante o trabalho de parto inicial.",
      "Cesariana fundica, fora de trabalho de parto com 37 semanas.",
      "Parto via baixa ou via alta (cesariana segmentar) por indicação obstétrica, durante o trabalho de parto.",
      "Parto via baixa por indução com 36 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "Primigesta de 34 semanas com placenta de inserção baixa, com a borda a 2 cm do orifício interno do colo.\n\nNa classificação atual, a placenta é prévia quando cobre o orifício interno e é de inserção baixa quando a borda fica a menos de 2 cm dele, sem cobri-lo. Placentas cuja borda está a 2 cm ou mais do orifício permitem tentar o parto vaginal, porque o risco de sangramento no trabalho de parto é baixo; quanto mais próxima do orifício, maior a chance de cesárea.\n\nPor isso a conduta oficial é aguardar o trabalho de parto, com via vaginal ou cesárea segmentar conforme a indicação obstétrica. Convém repetir a ultrassonografia transvaginal no fim da gestação, pois a placenta pode \"migrar\" com o crescimento do segmento inferior.",
    "commentary": "Cesárea segmentar pelo risco de sangramento no início do trabalho de parto (A): com a borda a 2 cm ou mais do orifício, o parto vaginal pode ser tentado; a cesárea eletiva é para a placenta prévia que recobre o orifício (e, em muitos serviços, quando a borda está a menos de 2 cm).\n\nCesárea fúndica com 37 semanas (B): a incisão fúndica (corporal) não é usada para placenta baixa; a cesárea, quando necessária, é segmentar.\n\nIndução com 36 semanas (D): não há indicação de antecipar o parto numa paciente sem sangramento; a interrupção eletiva na placenta prévia é por volta de 36–37 semanas apenas quando a via indicada é a cesárea.",
    "tip": "Borda placentária ≥ 2 cm do orifício interno → pode tentar parto vaginal. < 2 cm ou recobrindo → cesárea programada.",
    "reference": "Jain V et al. Guideline No. 402: Diagnosis and Management of Placenta Previa. J Obstet Gynaecol Can, 2020. FEBRASGO. Protocolo de placenta prévia, 2021.",
    "tags": [
      "placenta prévia",
      "placenta de inserção baixa",
      "via de parto"
    ]
  },
  {
    "id": "famema2025-82",
    "topography": "13",
    "topic": "Depressão maior",
    "module": "Clínica Médica",
    "text": "Os transtornos depressivos são quadros prevalentes em serviços médicos ambulatoriais. Para estabelecer o diagnóstico de episódio depressivo maior, além da duração mínima de 2 semanas de história, é preciso que ao menos um dos dois sintomas principais esteja presente.\n\nUm desses sintomas principais é humor deprimido, e o outro é",
    "options": [
      "alteração de apetite ou peso.",
      "sentimento de culpa e desvalia.",
      "perda de interesse ou de prazer em atividades (anedonia).",
      "aumento da energia."
    ],
    "correctAnswer": 2,
    "explanation": "Pelo DSM-5-TR, o episódio depressivo maior exige pelo menos 5 sintomas por 2 semanas, com prejuízo, e pelo menos um deles deve ser humor deprimido ou perda de interesse ou prazer nas atividades (anedonia). Os demais sintomas são alteração de apetite/peso, alteração do sono, agitação ou retardo psicomotor, fadiga, culpa/desvalia, dificuldade de concentração e pensamentos de morte ou suicídio.",
    "commentary": "Alteração de apetite ou peso (A): é um dos sintomas acessórios, não um dos sintomas principais.\n\nCulpa e desvalia (B): também é sintoma acessório.\n\nAumento da energia (D): é característico de mania ou hipomania; na depressão há fadiga ou perda de energia.",
    "tip": "Depressão maior: ≥ 5 sintomas por ≥ 2 semanas, sendo obrigatório humor deprimido ou anedonia.",
    "reference": "American Psychiatric Association. DSM-5-TR, 2022.",
    "tags": [
      "depressão maior",
      "anedonia",
      "DSM-5-TR"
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
    "id": "famerp2026-69",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Mulher de 48 anos, realizou endoscopia digestiva alta, que evidenciou uma lesão ovalada, projetada para o lúmen gástrico, recoberto por mucosa de aspecto normal, de consistência firme ao toque da pinça, medindo aproximadamente 3cm de diâmetro e localizada na parede posterior do corpo, sugestiva de tumor estromal.\n\nConsiderando-se esta hipótese diagnóstica, é correto afirmar:",
    "options": [
      "Níveis elevados do marcador HER 2 confirmam o diagnóstico",
      "A mutação no proto-oncogene c-Kit está presente em 95% destas neoplasias",
      "A gastrectomia total com linfadenectomia é a cirurgia padrão para o tratamento",
      "A classificação em tipos intestinal e difuso tem importância na determinação prognóstica"
    ],
    "correctAnswer": 1,
    "explanation": "Lesão gástrica subepitelial (recoberta por mucosa normal), firme, de 3 cm: suspeita de GIST (tumor estromal gastrointestinal), originado das células intersticiais de Cajal. Cerca de 95% expressam KIT (CD117), e a maioria (75–80%) tem mutação ativadora do proto-oncogene c-KIT (outros 5–10%, de PDGFRA). Isso fundamenta o tratamento com imatinibe nos casos avançados ou de alto risco.\n\nO tratamento é a ressecção completa com margens livres (em cunha ou gastrectomia parcial), sem linfadenectomia de rotina.",
    "commentary": "HER2 elevado confirma o diagnóstico (A): HER2 é marcador do adenocarcinoma gástrico (e de mama), não do GIST.\n\nGastrectomia total com linfadenectomia (C): o GIST raramente dá metástase linfonodal; basta a ressecção com margens livres.\n\nClassificação intestinal e difusa (D): é a classificação de Laurén para adenocarcinoma gástrico.",
    "alert": "Precisão do dado: cerca de 95% dos GIST expressam KIT (CD117) na imuno-histoquímica, mas a mutação de c-KIT está presente em cerca de 75–80%. A alternativa B mistura os dois números; o gabarito oficial a considera correta.",
    "tip": "GIST: CD117 (KIT) e DOG1 positivos; ressecção com margem livre, sem linfadenectomia; imatinibe se alto risco ou metastático.",
    "reference": "Casali PG et al. Gastrointestinal stromal tumours: ESMO–EURACAN–GENTURIS Clinical Practice Guidelines, 2022. NCCN Guidelines: GIST, 2024.",
    "tags": [
      "GIST",
      "c-KIT",
      "CD117",
      "lesão subepitelial gástrica"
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
    "id": "cerman2025-53",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 28 anos apresenta queixa de corrimento vaginal branco-acinzentado, com odor fétido semelhante a peixe, especialmente após as relações sexuais. Ao exame microscópico, nota-se a presença de células clue (células epiteliais cobertas por bactérias). Qual é o diagnóstico mais provável e o tratamento de escolha para essa condição?",
    "options": [
      "(A) Vaginose bacteriana – metronidazol 500 mg, duas vezes ao dia por 7 dias.",
      "(B) Vaginose bacteriana – Azitromicina 1g dose única por via oral.",
      "(C) Tricomoníase – Azitromicina 1g, dose única por via oral.",
      "(D) Tricomoníase – metronidazol 2g, dose única por via oral."
    ],
    "correctAnswer": 0,
    "explanation": "Corrimento branco-acinzentado, homogêneo, com odor de peixe que piora após o coito (liberação de aminas com o pH alcalino do sêmen) e clue cells: vaginose bacteriana (critérios de Amsel). O tratamento de escolha é metronidazol 500 mg VO de 12 em 12 horas por 7 dias.",
    "commentary": "Vaginose com azitromicina (B): azitromicina não trata vaginose bacteriana.\n\nTricomoníase com azitromicina (C): o diagnóstico é vaginose (clue cells); e tricomoníase se trata com metronidazol.\n\nTricomoníase com metronidazol 2 g (D): o corrimento da tricomoníase é amarelo-esverdeado e bolhoso, com colo em framboesa e protozoário móvel ao exame a fresco.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "vaginose bacteriana",
      "clue cells",
      "metronidazol",
      "critérios de Amsel"
    ]
  },
  {
    "id": "cerman2026-57",
    "topography": "5.2",
    "topic": "Isoimunização Rh",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante aloimunizada, 28 semanas, sem hidropisia. Doppler da artéria cerebral média com pico de velocidade sistólica= 1,65 MoM. De acordo com o MS, qual é a conduta CORRETA?",
    "options": [
      "(A) Indicar parto cesáreo.",
      "(B) Repetir o Doppler em 7 dias.",
      "(C) Indicar cordocentese para Hb/Ht.",
      "(D) Realizar ultrassonografia seriada."
    ],
    "correctAnswer": 1,
    "explanation": "O pico de velocidade sistólica da artéria cerebral média (PVS-ACM) estima a anemia fetal na aloimunização. Valores ≥ 1,5 MoM indicam anemia moderada a grave, com indicação de cordocentese para medir hemoglobina/hematócrito e fazer transfusão intrauterina, se confirmada.\n\nA banca, porém, considerou correta a repetição do Doppler em 7 dias, conduta que costuma ser aplicada a valores entre 1,29 e 1,5 MoM. Com 1,65 MoM, a cordocentese é a conduta mais defendida.",
    "commentary": "Cesárea com 28 semanas (A): a prematuridade extrema não se justifica; trata-se a anemia intraútero com transfusão.\n\nCordocentese (C): é a conduta indicada para PVS ≥ 1,5 MoM pela literatura e manuais; a banca não aceitou.\n\nUS seriada (D): o seguimento é feito pelo Doppler da ACM, e o valor atual já está acima do limite.",
    "reference": "Ministério da Saúde — Manual de Gestação de Alto Risco (2022) / Mari G et al. NEJM, 2000",
    "tags": [
      "aloimunização",
      "doppler da artéria cerebral média",
      "anemia fetal",
      "cordocentese"
    ],
    "alert": "Gabarito oficial discutível: pico sistólico da artéria cerebral média ≥ 1,5 MoM indica risco de anemia fetal moderada/grave e, pelos manuais, cordocentese (alternativa C), também aceita aqui.",
    "alsoAccepted": [
      2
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
    "id": "fubog2025-53",
    "module": "Cirurgia",
    "text": "Paciente, 35 anos, que chega ao pronto-socorro após um acidente de carro, com dificuldade respiratória e sinais de enfisema subcutâneo. Nesse caso, a conduta inicial para garantir a via aérea pérvia é:",
    "options": [
      "Realizar intubação orotraqueal imediatamente",
      "Realizar manobra de Jaw Thrust e aspirar secreções",
      "Administrar ventilação mecânica invasiva",
      "Aplicar máscara não reinalante de O2 e observar"
    ],
    "correctAnswer": 1,
    "explanation": "Na avaliação primária do trauma (ABCDE), o primeiro passo na via aérea é verificar sua permeabilidade e realizar manobras básicas: elevação da mandíbula (jaw thrust), mantendo a proteção da coluna cervical, e aspiração de secreções e sangue. Se essas medidas não forem suficientes ou houver indicação de via aérea definitiva, procede-se à intubação. O enfisema subcutâneo sugere pneumotórax ou lesão de via aérea, a ser avaliado no B.",
    "commentary": "Intubação imediata (A): a via aérea definitiva é indicada se as manobras básicas falharem, houver Glasgow ≤ 8, risco de obstrução ou insuficiência respiratória; não é o primeiro passo em todo paciente.\n\nVentilação mecânica invasiva (C): pressupõe via aérea definitiva e, com possível pneumotórax, pode agravá-lo sem drenagem.\n\nMáscara não reinalante e observar (D): oxigênio é indicado, mas antes é preciso garantir a permeabilidade da via aérea.",
    "reference": "ATLS – Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "via aérea",
      "trauma",
      "jaw thrust",
      "ATLS"
    ],
    "alert": "O enfisema subcutâneo com dificuldade respiratória levanta suspeita de pneumotórax ou lesão de via aérea; se houver lesão laringotraqueal ou deterioração, a via aérea definitiva deve ser precoce.",
    "tip": "Trauma: A = permeabilidade (jaw thrust, aspiração) com proteção cervical."
  },
  {
    "id": "viv2026-16",
    "module": "Clínica Médica",
    "text": "Paciente, sexo masculino, 25 anos apresenta febre alta, faringite exsudativa, linfadenopatia cervical posterior e esplenomegalia. O uso de ampicilina empírica provocou o surgimento de exantema maculopapular (\"rash\"). O diagnóstico provável é:",
    "options": [
      "Amigdalite Estreptocócica",
      "Leucemia Linfoblástica Aguda",
      "Infecção aguda pelo HIV",
      "Mononucleose Infecciosa"
    ],
    "correctAnswer": 3,
    "explanation": "Adulto jovem com febre, faringite exsudativa, linfadenopatia cervical posterior, esplenomegalia e exantema após ampicilina/amoxicilina: mononucleose infecciosa pelo vírus Epstein-Barr. O diagnóstico é apoiado por linfocitose com linfócitos atípicos e sorologia (anticorpos heterófilos ou anti-VCA IgM). O tratamento é sintomático, evitando esportes de contato pelo risco de ruptura esplênica.",
    "commentary": "Amigdalite estreptocócica (A): não explica esplenomegalia e linfonodos cervicais posteriores, nem o exantema com ampicilina.\n\nLeucemia linfoblástica aguda (B): pode ter linfonodos e baço aumentados, mas cursa com citopenias e não com o exantema induzido por ampicilina.\n\nInfecção aguda pelo HIV (C): síndrome mononucleose-símile, mas o exantema após ampicilina é clássico do EBV; deve ser considerada no diagnóstico diferencial.",
    "reference": "Harrison – Medicina Interna, 21ª ed.; Sociedade Brasileira de Infectologia",
    "tags": [
      "mononucleose infecciosa",
      "vírus Epstein-Barr",
      "faringite",
      "infectologia"
    ],
    "tip": "Faringite + esplenomegalia + rash após amoxicilina = mononucleose."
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
    "id": "fmj2026-79",
    "module": "Pediatria",
    "text": "Uma criança do sexo feminino, com 1 ano e 2 meses de vida, acometida por anemia falciforme, foi levada ao pronto‑socorro por palidez súbita há 1 hora e letargia. Estava resfriada há 4 dias. Exame físico: descorada 3+/4+; hipoativa; FC 160 bpm; PA 68/30 mmHg; e esplenomegalia.\n\nCom base nesse caso clínico hipotético, assinale a opção que apresenta a hipótese diagnóstica e a conduta adequada.",
    "options": [
      "crise álgica; administração de morfina",
      "crise aplásica, transfusão de concentrado de hemácias",
      "crise aplásica, imunoglobulina",
      "sequestro esplênico, transfusão de concentrado de hemácias",
      "sequestro esplênico, morfina"
    ],
    "correctAnswer": 3,
    "explanation": "Lactente falciforme com palidez súbita, letargia, taquicardia, hipotensão e esplenomegalia: crise de sequestro esplênico agudo, com sequestro de sangue no baço e choque hipovolêmico. A conduta é transfusão de concentrado de hemácias (em alíquotas, pela autotransfusão quando o baço libera o sangue) e suporte hemodinâmico.",
    "commentary": "Crise álgica com morfina (A): não explica palidez súbita, choque e esplenomegalia.\n\nCrise aplásica (B e C): queda da hemoglobina com reticulocitopenia (parvovírus B19), sem esplenomegalia aguda.\n\nSequestro com morfina (E): a dor não é o problema principal; a conduta é transfusão.",
    "reference": "Ministério da Saúde – Doença falciforme: condutas básicas para tratamento (2012)",
    "tags": [
      "sequestro esplênico",
      "anemia falciforme",
      "choque",
      "hematologia pediátrica"
    ],
    "tip": "Falciforme + palidez súbita + baço grande + choque = sequestro → transfundir."
  },
  {
    "id": "hcpa2026-90",
    "module": "Saúde Coletiva",
    "text": "Paciente masculino, de 73 anos, previamente hígido, procurou a UBS por apresentar quadro de início súbito de mal-estar, calafrios, febre de até 38,5° C, mialgia, disúria e dor perineal. Considerando a principal hipótese diagnóstica, assinale a assertiva correta.",
    "options": [
      "Toque retal pode revelar uma próstata aumentada, com consistência firme",
      "Massagem prostática vigorosa deve ser realizada para coleta de material para exame",
      "PSA aumentado é fundamental para o diagnóstico",
      "Solicitação de ultrassonografia da próstata deve fazer parte da avaliação inicial"
    ],
    "correctAnswer": 0,
    "explanation": "Início súbito de febre, calafrios, mal-estar, disúria e dor perineal em homem idoso: prostatite bacteriana aguda. Ao toque retal (que deve ser delicado), a próstata está aumentada, firme/endurecida, quente e muito dolorosa. O diagnóstico é clínico, com urocultura.",
    "commentary": "Massagem prostática vigorosa (B): é contraindicada na prostatite aguda, por risco de bacteremia.\n\nPSA aumentado como critério (C): o PSA pode subir, mas não é necessário para o diagnóstico e não deve ser dosado na fase aguda para rastreamento.\n\nUltrassonografia inicial (D): é reservada a suspeita de abscesso ou falha terapêutica.",
    "reference": "EAU Guidelines on Urological Infections (2024); Sociedade Brasileira de Urologia",
    "tags": [
      "prostatite bacteriana aguda",
      "infecção urinária",
      "urologia",
      "atenção primária"
    ],
    "alert": "A descrição clássica da próstata na prostatite aguda é aumentada, quente, edemaciada e muito dolorosa; a alternativa fala só em consistência firme, mas é a única correta.",
    "tip": "Prostatite aguda: toque delicado, nunca massagem."
  }
];
