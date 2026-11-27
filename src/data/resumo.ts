// Arquivo gerado por `npm run gen` a partir do banco de questões. Não editar à mão.
// O build e o servidor local regeneram este arquivo sozinhos; o `npm run validate` acusa se ficar desatualizado.
import type { Question } from '../types';

export const TOTAL_QUESTIONS = 4029;

export const COUNT_BY_AREA: Record<string, number> = {
  "Pediatria": 769,
  "Clínica Médica": 833,
  "Cirurgia": 745,
  "Ginecologia e Obstetrícia": 772,
  "Saúde Coletiva": 749,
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
    "years": "2025",
    "count": 75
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
  "Clínica Médica|HIAE": 18,
  "Cirurgia|HIAE": 15,
  "Pediatria|HIAE": 14,
  "Saúde Coletiva|HIAE": 13,
  "Ginecologia e Obstetrícia|HIAE": 15,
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
  "Saúde Coletiva|HECI-HIFA": 10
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
    "id": "tp2021-51",
    "topography": "7.2",
    "topic": "Dermatite atópica",
    "module": "Pediatria",
    "text": "Pré-escolar, levado ao pediatra por apresentar lesão eritematosa em fossas ante cubitais e poplíteas há 1 mês. Mãe refere que as lesões são acompanhadas por prurido que piora com o suor. Exame físico: placas e pápulas eritematosas que desaparecem à digito pressão nos locais descritos. Apresenta xerose cutânea e pitiríase alba em face. É critério diagnóstico para a doença apresentada:",
    "options": [
      "(A) Linfocitose.",
      "(B) IgE sérica elevada.",
      "(C) IgA sérica diminuída.",
      "(D) Leucocitose com eosinofilia."
    ],
    "correctAnswer": 1,
    "explanation": "A dermatite atópica clássica flexural (lesões pruriginosas localizadas em dobras cutâneas antecubitais e poplíteas) associada a xerodermia e pitiríase alba facial é guiada pelos critérios clínicos estabelecidos por Hanifin e Rajka. Entre os dados menores aceitos, a elevação sérica de IgE destaca-se como critério imunológico clássico.",
    "commentary": "Os critérios de Hanifin e Rajka constituem o padrão diagnótico na Dermatite Atópica. Exigem a preexistência de critérios maiores (prurido intenso, distribuição típica flexural na infância/liquenificação, cronicidade recidivante e história familiar de atopia). Entre os critérios secundários/menores estão achados de hipersensibilidade cutânea e exames laboratoriais como reatividade imunoespecífica e títulos elevados de IgE circulante.",
    "reference": "Consenso de Dermatite Atópica da SBP/SBD.",
    "tags": [
      "dermatologia",
      "alergia e imunologia"
    ]
  },
  {
    "id": "tp2025-38",
    "topography": "1.1",
    "topic": "Parkinson",
    "module": "Clínica Médica",
    "text": "Homem, cisgênero, 68 anos, comparece ao ambulatório com queixa de tremor em repouso na mão direita há um ano, associado a lentidão dos movimentos e rigidez. O exame neurológico revela bradicinesia, rigidez em roda denteada e tremor de repouso assimétrico. Não há sinais de paralisia, déficits sensoriais ou alteração da consciência. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Tremor essencial",
      "(B) Doença de Parkinson",
      "(C) Esclerose múltipla",
      "(D) Demência com corpos de Lewy"
    ],
    "correctAnswer": 1,
    "explanation": "O quadro clínico de bradicinesia, tremor assimétrico de repouso e rigidez em roda denteada sem prejuízos sensitivos iniciais firma o diagnóstico da Doença de Parkinson.",
    "commentary": "O parkinsonismo clássico é definido por bradicinesia associada ao tremor de repouso e rigidez. A instalação tipicamente assimétrica corrobora o diagnóstico de Doença de Parkinson primária. O tremor essencial piora à movimentação e não tem hipertonia plástica.",
    "reference": "Jankovic J. Parkinson’s disease: clinical features and diagnosis. J Neurol Neurosurg Psychiatry, 2020.",
    "tags": [
      "neurologia",
      "geriatria"
    ]
  },
  {
    "id": "tp2023-64",
    "topography": "6.2",
    "topic": "Hérnia de disco",
    "module": "Cirurgia",
    "text": "Paciente de 45 anos, masculino, pedreiro, queixa-se de dor na região lombar há 5 dias, após esforço ao levantar peso. Ao exame físico, apresenta alteração de sensibilidade na face medial da perna e do pé, fraqueza para dorsofletir o pé e hiporreflexia patelar. A hipótese diagnóstica é hérnia discal da raiz de:",
    "options": [
      "(A) L3",
      "(B) L4",
      "(C) L5",
      "(D) S1"
    ],
    "correctAnswer": 1,
    "explanation": "Lombalgia após esforço com sinais de uma raiz nervosa: dormência no lado interno (medial) da perna e do pé, fraqueza para a dorsiflexão do pé (músculo tibial anterior) e reflexo patelar diminuído. Esse conjunto corresponde à raiz de L4.\n\nNa coluna lombar, a hérnia posterolateral costuma comprimir a raiz que sai no nível de baixo; assim, a raiz L4 geralmente é afetada por hérnia entre L3 e L4. Para o exame, vale gravar os três níveis mais cobrados: L4 (lado medial da perna, tibial anterior, reflexo patelar), L5 (dorso do pé e face lateral da perna, extensor longo do hálux, sem reflexo confiável) e S1 (borda lateral do pé e planta, flexão plantar e eversão, reflexo aquileu).",
    "commentary": "L3 (A): dá sensibilidade na face anterior e medial da coxa até o joelho e participa da extensão do joelho e do reflexo patelar, mas não da sensibilidade da perna e do pé.\n\nL5 (C): altera a sensibilidade do dorso do pé e da face lateral da perna e enfraquece a extensão do hálux; o reflexo patelar fica normal.\n\nS1 (D): causa alteração da sensibilidade na borda lateral e planta do pé, fraqueza na flexão plantar e reflexo aquileu diminuído.",
    "tip": "L4 = face medial da perna + tibial anterior + patelar. L5 = dorso do pé + hálux. S1 = borda lateral do pé + aquileu.",
    "reference": "Propedeutica ortopédica e traumatológica, Nelson mattioli leit, flávio faloppa- porto alegre artmed, 2013. Manual básico de ortopedia da sbot.2010 , coordenadores. Gerra m i p, fucks r. Cec sbot.",
    "tags": [
      "ortopedia",
      "neurocirurgia"
    ]
  },
  {
    "id": "tp2026-75",
    "module": "Cirurgia",
    "text": "RN a termo, com peso adequado para a idade gestacional, apresentou, na sala de parto, sialorreia intensa. Na primeira tentativa de amamentação no peito da mãe, engasgou e ficou cianótico. Ato seguido, na admissão, a enfermagem relatou dificuldade em progressão de sonda oroenteral prescrita. Neste caso, qual o próximo passo para a confirmação da suspeita diagnóstica?",
    "options": [
      "(A) Introduzir sonda com contraste até o ponto de resistência e realizar radiografia simples de tórax e abdome.",
      "(B) Realizar endoscopia digestiva alta imediata para localizar o nível da atresia.",
      "(C) Solicitar esofagograma com contraste baritado para avaliar a presença de fístula traqueoesofágica.",
      "(D) Realizar tomografia computadorizada de pescoço e tórax com reconstrução 3D."
    ],
    "correctAnswer": 0,
    "explanation": "A principal suspeita clínica é de atresia de esôfago. A confirmação inicial é feita pela radiografia simples de tórax e abdome com uma sonda radiopaca ou preenchida com contraste injetado até o ponto de obstrução esofágica, o que demonstrará o fundo de saco cego.",
    "commentary": "A apresentação clínica de sialorreia abundante ao nascimento, engasgos e cianose na primeira mamada, somada à incapacidade de progressão de sonda gástrica, é patognomônica de atresia de esôfago. O exame padrão para confirmar a suspeita é a radiografia simples de tórax e abdome após inserção de sonda de aspiração radiopaca (ou preenchida com contraste radiopaco solúvel em água) até o ponto de resistência esofágica, que revelará o esôfago proximal terminando em fundo de saco cego (sonda enrolada). A radiografia de abdome também ajuda na classificação (a presença de gás no estômago revela fístula traqueoesofágica distal [Tipo C, a mais comum]; a ausência total de gás abdominal indica atresia isolada sem fístula distal [Tipo A]). Sobre os distratores: (B) A EDA neonatal é desnecessariamente invasiva, de baixa disponibilidade no berçário e associada a riscos anestésicos elevados. (C) O sulfato de bário é formalmente contraindicado pelo alto risco de pneumonia química grave por aspiração para a árvore traqueobrônquica se houver fístula. (D) A TC de tórax envolve alta exposição à radiação e não é o exame diagnóstico inicial preconizado.",
    "reference": "Maksoud, João Gilberto. Cirurgia Pediatrica 2ª Edição 2017 volume I",
    "tags": [
      "pediatria",
      "cirurgia pediátrica",
      "diagnóstico"
    ]
  },
  {
    "id": "tp2022-91",
    "topography": "5.2",
    "topic": "Puerpério",
    "module": "Ginecologia e Obstetrícia",
    "text": "Puérpera (10º dia), febre (38.2ºC), mama direita com hiperemia, edema e ponto de flutuação em QSL. Qual o manejo correto?",
    "options": [
      "(A) Setorectomia cirúrgica imediata.",
      "(B) Mamografia para descartar carcinoma inflamatório.",
      "(C) Interrupção da lactação com cabergolina.",
      "(D) Antibioticoterapia, elevação da mama e drenagem do abscesso."
    ],
    "correctAnswer": 3,
    "explanation": "Puérpera no 10º dia, em amamentação exclusiva, com febre, prostração, hiperemia e edema extensos na mama direita e um ponto de flutuação no quadrante superior lateral: a mastite evoluiu para abscesso mamário.\n\nAbscesso precisa ser drenado, por punção aspirativa guiada por ultrassonografia (preferida, repetida se necessário) ou por incisão cirúrgica nos maiores. Junto, mantêm-se antibiótico antiestafilocócico, analgésico, elevação e suporte das mamas e esvaziamento da mama, de preferência continuando a amamentação (pelo menos na mama sadia, e na afetada quando a dor e a posição da drenagem permitirem).",
    "commentary": "Setorectomia (A): retirar um setor da mama é tratamento exagerado para um abscesso, que se resolve com drenagem.\n\nMamografia para descartar carcinoma inflamatório (B): a mamografia é pouco útil e muito dolorosa na mama lactante e inflamada; o exame de escolha é a ultrassonografia. O carcinoma inflamatório só é investigado se o quadro não responder ao tratamento.\n\nInterromper a lactação com cabergolina (C): o leite não está contaminado a ponto de prejudicar o bebê, e suspender a amamentação favorece a estase e piora o quadro.",
    "tip": "Mastite com flutuação = abscesso: drenar (punção guiada por US ou incisão) + antibiótico, sem parar a amamentação.",
    "reference": "Zugaib Obstetrícia, 2020.",
    "tags": [
      "puerpério",
      "mastologia"
    ]
  },
  {
    "id": "tp2020-89",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente aos 30 anos, hígida e assintomática, realizou Colpocitologia Oncótica (CCO) compatível com “Atipias Glandulares de Significado Indeterminado (AGC)”.\n\nA conduta correta é:",
    "options": [
      "(A) Repetir CCO em 6 meses.",
      "(B) Realizar colposcopia.",
      "(C) Curetagem de canal endocervical.",
      "(D) Realizar colposcopia e nova CCO com atenção ao canal endocervical."
    ],
    "correctAnswer": 3,
    "explanation": "Atipias glandulares de significado indeterminado (AGC) na citologia exigem colposcopia com nova coleta de citologia, com especial atenção ao canal endocervical. Acima de 35 anos ou com sangramento anormal, avalia-se também o endométrio.",
    "commentary": "Repetir a citologia em 6 meses é inadequado para AGC. A curetagem isolada não substitui a colposcopia.",
    "reference": "Martins, Nelson Valente. Patologia do trato genital inferior: diagnóstico e tratamento – 2. Ed. São Paulo, 2014. Pág.: 368-377 / https://www.inca.gov.br/sites/ufu.sti.inca.local/files//media/docu ment//diretrizesparaorastreamentodocancerdocolodoutero_20 16_corrigido.pdf",
    "tags": [
      "ginecologia",
      "rastreamento",
      "câncer de colo uterino"
    ]
  },
  {
    "id": "tp2021-104",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Saúde Coletiva",
    "text": "Mulher, 67 anos, PA = 160 x 90 mmHg, informa que é hipertensa e diabética há cerca de 10 anos. Teve infarto anterior do miocárdio (IAM) há dois anos. É tabagista e sedentária. O médico de família decide fazer a estratificação de risco cardiovascular, para definir sua estratégia de acompanhamento. O risco cardiovascular e o plano de cuidado a ser adotado, são respectivamente:",
    "options": [
      "(A) Risco moderado; mudança de estilo de vida e tratamento não medicamentoso.",
      "(B) Risco baixo; mudança de estilo de vida e tratamento não medicamentoso.",
      "(C) Risco alto; mudança de estilo de vida e tratamento medicamentoso.",
      "(D) Risco baixo; mudança de estilo de vida e tratamento medicamentoso."
    ],
    "correctAnswer": 2,
    "explanation": "Visto que a paciente possui diagnóstico estabelecido de diabetes mellitus associado a uma lesão em órgão-alvo em consequência de evento cardiovascular prévio (Infarto Agudo do Miocárdio), o seu risco cardiovascular é obrigatoriamente estratificado como Alto. Portanto, as diretrizes vigentes apontam para a implementação imediata de mudanças de estilo de vida (tratamento não medicamentoso) associada ao tratamento medicamentoso apropriado.",
    "commentary": "A classificação de Alto Risco Cardiovascular é compulsória na presença de doença cardiovascular clinicamente manifesta (como infarto prévio), lesão de órgão-alvo ou diabetes complicado. O plano de atenção à saúde para portadores de risco cardiovascular elevado deve, indubitavelmente, coordenar ampla intervenção farmacológica contínua em paralelo a mudanças dietéticas e de atividade física.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial, SBC, 2020; Caderno de Atenção Básica nº 14, Prevenção Clínica de Doenças Cardiovasculares, Ministério da Saúde.",
    "tags": [
      "risco cardiovascular",
      "hipertensão",
      "diabetes"
    ]
  },
  {
    "id": "tp2025-20",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Ciências Básicas",
    "text": "Um paciente de 58 anos chega ao pronto atendimento relatando dor torácica intensa há aproximadamente quatro horas, acompanhada de sudorese e dispneia. O exame físico revela taquicardia e pressão arterial de 140/90mmHg. O eletrocardiograma mostra alterações sugestivas de isquemia miocárdica. Para confirmar o diagnóstico de infarto agudo do miocárdio (IAM), qual marcador sérico é considerado o principal, devido a sua alta especificidade?",
    "options": [
      "(A) Creatina quinase total (CK total)",
      "(B) Troponinas (cTnI e cTnT)",
      "(C) Desidrogenase lática (LDH)",
      "(D) Aspartato aminotransferase (AST)"
    ],
    "correctAnswer": 1,
    "explanation": "As troponinas (cTnI e cTnT) são altamente específicas para o músculo cardíaco e o principal biomarcador de escolha preconizado para a confirmação de lesão miocárdica no IAM.",
    "commentary": "As troponinas elevam-se 3-6 horas pós-evento isquêmico e têm alta especificidade diagnóstica. CK-total, LDH e AST são enzimas dispersas em tecidos musculoesqueléticos ou hepatócitos.",
    "reference": "THYGESEN, K. et al. Fourth Universal Definition of Myocardial Infarction (2018). J Am Coll Cardiol.",
    "tags": [
      "cardiologia",
      "fisiologia"
    ]
  },
  {
    "id": "enamed-2025-61",
    "topography": "5.1",
    "topic": "Candidíase vaginal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 35 anos, diabética, com laqueadura tubária bilateral, procurou atendimento médico com queixa de prurido genital e disúria terminal, com 7 dias de evolução. Recentemente, fez uso de antibiótico para tratamento de abscesso dental. Ao exame especular, notava-se edema vulvar, hiperemia, fissura, corrimento esbranquiçado e teste das aminas negativo.\n\nCom base no agente etiológico mais provável, o tratamento é",
    "options": [
      "(A) miconazol, 1 aplicador, via vaginal, por 7 noites.",
      "(B) cefalexina, 2 g/dia, via oral, por 7 dias.",
      "(C) azitromicina 1 g/dia, via oral, por 10 dias.",
      "(D) metronidazol, 1 aplicador, via vaginal, por 10 noites."
    ],
    "correctAnswer": 0,
    "explanation": "O quadro clínico exposto é típico de candidíase vulvovaginal, que tem como fatores de risco proeminentes o diabetes mellitus e o uso recente de antibióticos de amplo espectro (que alteram a microbiota vaginal protetora, permitindo a proliferação fúngica). O achado de prurido, edema e hiperemia vulvar, corrimento esbranquiçado grumoso e teste das aminas negativo sela a hipótese de infecção por Candida spp. O tratamento padrão de primeira linha é o uso de antifúngicos tópicos intravaginais como o miconazol creme por 7 noites.",
    "commentary": "Cefalexina (B) e azitromicina (C) são antibióticos ineficazes contra fungos e agravariam o desequilíbrio da flora. Metronidazol (D) é o tratamento de escolha para vaginose bacteriana e tricomoníase, que tipicamente apresentam teste das aminas positivo e pH alterado.",
    "reference": "Protocolo de Infecções Sexualmente Transmissíveis (IST) - Ministério da Saúde / FEBRASGO",
    "tags": [
      "ginecologia",
      "obstetrícia",
      "candidíase",
      "corrimento vaginal",
      "saúde da mulher"
    ]
  },
  {
    "id": "unifesp2025-11",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Homem, 70 anos de idade, com doença diverticular do cólon, apresenta-se estável hemodinamicamente, com dor abdominal intensa, febre e leucócitose. A tomografia computadorizada mostra um abscesso pericólico de 5 cm associado a diverticulite aguda.\n\nQual é a conduta inicial mais adequada?",
    "options": [
      "(A) Antibióticos intravenosos e observação.",
      "(B) Colectomia segmentar de urgência.",
      "(C) Cirurgia laparoscópica para drenagem e lavagem peritoneal.",
      "(D) Drenagem percutânea do abscesso guiada por imagem."
    ],
    "correctAnswer": 3,
    "explanation": "Diverticulite aguda complicada com abscesso pericólico de 5 cm (Hinchey Ib/II), em paciente estável.\n\nAbscessos maiores que 3–4 cm respondem mal só ao antibiótico, e a conduta inicial é a drenagem percutânea guiada por imagem associada à antibioticoterapia. Isso controla a sepse e evita a cirurgia de urgência. Se a cirurgia for necessária depois, ela pode ser feita de forma eletiva e em um tempo.",
    "commentary": "Antibiótico e observação (A): adequados para abscessos pequenos (< 3–4 cm).\n\nColectomia de urgência (B): reservada para peritonite generalizada (Hinchey III/IV) ou falha do tratamento conservador.\n\nLavagem laparoscópica (C): opção discutível na peritonite purulenta (Hinchey III), não no abscesso localizado drenável por via percutânea.",
    "reference": "Diretriz ASCRS 2020 para diverticulite / Classificação de Hinchey",
    "tags": [
      "coloproctologia",
      "diverticulite",
      "abscesso"
    ]
  },
  {
    "id": "hosbos2027-29",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Mulher de 68 anos encontra-se no 22º dia de pós-operatório de artroplastia total de quadril e refere dispneia intensa e súbita. Exame físico: PA: 78 x 50 mmHg, FC: 128 bpm, FR: 32 irpm, saturação de oxigênio de 86% em ar ambiente e turgência jugular. Angiotomografia de tórax: falhas de enchimento em ambas as artérias pulmonares principais, com relação entre os diâmetros do ventrículo direito e do ventrículo esquerdo de 1,3.\n\nA conduta deve ser",
    "options": [
      "(A) Embolectomia cirúrgica.",
      "(B) Anticoagulação plena com heparina de baixo peso molecular.",
      "(C) Anticoagulação oral com rivaroxabana.",
      "(D) Trombólise sistêmica com alteplase associada a heparina não fracionada.",
      "(E) Implante de filtro de veia cava inferior."
    ],
    "correctAnswer": 3,
    "explanation": "Tromboembolismo pulmonar maciço (bilateral, em artérias principais) no pós-operatório de artroplastia, com hipotensão, hipoxemia, turgência jugular e disfunção de VD (relação VD/VE de 1,3): TEP de alto risco.\n\nO tratamento de escolha é a reperfusão por trombólise sistêmica (alteplase 100 mg em 2 h) seguida de heparina não fracionada. A cirurgia há 22 dias é contraindicação relativa, superada pelo risco de morte.",
    "commentary": "Embolectomia cirúrgica (A): reservada a contraindicação absoluta à trombólise ou falha dela.\n\nHBPM isolada (B): conduta do TEP estável; não reperfunde o paciente em choque.\n\nRivaroxabana (C): não é usada na fase instável do TEP de alto risco.\n\nFiltro de veia cava (E): só para contraindicação absoluta à anticoagulação; não trata o êmbolo atual.",
    "reference": "ESC 2019 Guidelines on Acute Pulmonary Embolism / Diretriz da SBPT para TEV",
    "tags": [
      "pneumologia",
      "tromboembolismo pulmonar",
      "trombólise",
      "pós-operatório"
    ]
  },
  {
    "id": "hosbos2025-44",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "R.T.B., 29 anos, primigesta, idade gestacional de 11 semanas, veio à segunda consulta de pré-natal com glicemia de jejum de 92 mg/dL. IMC de 24 kg/m², sorologia para toxoplasmose: IgG positivo e IgM positivo. Teste de avidez para IgG 90%. Nega comorbidades. Sobre o resultado de sorologia de toxoplasmose do caso, assinale a alternativa correta.",
    "options": [
      "(A) Trata-se de infecção recente de toxoplasmose.",
      "(B) Há de se solicitar nova sorologia em 2 semanas.",
      "(C) Há de se introduzir esquema tríplice com sulfadiazina, pirimetamina e ácido folínico, via oral.",
      "(D) Há de se introduzir espiramicina via oral.",
      "(E) Conduta expectante."
    ],
    "correctAnswer": 4,
    "explanation": "IgG e IgM positivas com avidez de IgG alta (> 60%) no primeiro trimestre indicam infecção antiga, adquirida há mais de 12–16 semanas — antes da concepção. A IgM pode permanecer positiva por meses ou anos (IgM residual).\n\nComo o teste foi feito com 11 semanas, a avidez alta afasta infecção na gestação: não há risco aumentado de transmissão e a conduta é expectante, sem tratamento.",
    "commentary": "Infecção recente (A): a avidez alta afasta infecção nos últimos 3–4 meses.\n\nNova sorologia em 2 semanas (B): é feita quando a avidez é baixa ou não está disponível.\n\nEsquema tríplice (C): usado na infecção fetal confirmada ou após 18 semanas com infecção aguda materna.\n\nEspiramicina (D): indicada na suspeita de infecção aguda materna antes de 16–18 semanas.",
    "reference": "Ministério da Saúde — Protocolo de Notificação e Investigação: Toxoplasmose Gestacional e Congênita (2018) / FEBRASGO — Toxoplasmose e gravidez",
    "tags": [
      "toxoplasmose",
      "teste de avidez",
      "pré-natal",
      "sorologia"
    ]
  },
  {
    "id": "scmbh2026-51",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Óbito hospitalar com múltiplas comorbidades e pneumonia recente; houve queda domiciliar na semana anterior sem lesões graves relatadas.\n\nAssinale a alternativa que apresenta a conduta MAIS adequada na Declaração de Óbito (DO).",
    "options": [
      "(A) Indicar todos os diagnósticos como causas básicas para ampliar a captação de dados.",
      "(B) Adotar apenas a pneumonia como causa básica, independentemente da sequência clínica.",
      "(C) Priorizar o evento queda como causa básica sem avaliar nexo e contribuição clínica.",
      "(D) Registrar causa básica após análise da cadeia causal, evitando mecanismos isolados."
    ],
    "correctAnswer": 3,
    "explanation": "Na Declaração de Óbito, a causa básica é a doença ou lesão que iniciou a cadeia de eventos que levou diretamente à morte. Ela é registrada na última linha preenchida da Parte I, após análise da sequência causal. Comorbidades contribuintes que não fazem parte da cadeia vão na Parte II.\n\nEvita-se registrar apenas mecanismos terminais (parada cardiorrespiratória, falência de múltiplos órgãos) como causa.",
    "commentary": "Todos os diagnósticos como causas básicas (A): há apenas uma causa básica; as demais são consequenciais ou contribuintes.\n\nSó a pneumonia, independentemente da sequência (B): a causa básica depende da análise da cadeia; a pneumonia pode ser consequência de outra doença.\n\nPriorizar a queda sem avaliar nexo (C): só seria causa básica se tivesse nexo causal com o óbito.",
    "reference": "Ministério da Saúde — Declaração de Óbito: manual de instruções para preenchimento (2022) / CID-10",
    "tags": [
      "saúde coletiva",
      "declaração de óbito",
      "causa básica",
      "estatísticas vitais"
    ]
  },
  {
    "id": "unimedpb2026-10",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Menina de 9 anos com febre baixa, tosse seca persistente há 10 dias, cefaleia e ausculta com MV preservado, estertores finos esparsos. Saturando 96%. RX: infiltrado intersticial difuso. Diante desse quadro, para qual agente etiológico o tratamento antimicrobiano deve ser direcionado e qual é o tratamento mais apropriado?",
    "options": [
      "S. pneumoniae – amoxicilina VO",
      "Pneumocystis jirovecii – sulfametoxazol-trimetoprim",
      "H. influenzae – amoxicilina + clavulanato",
      "Mycoplasma pneumoniae – macrolídeo",
      "S. aureus – oxacilina"
    ],
    "correctAnswer": 3,
    "explanation": "Escolar de 9 anos com febre baixa, tosse seca persistente, cefaleia, bom estado geral (SatO₂ 96%) e radiografia com infiltrado intersticial difuso desproporcional ao exame físico: é a pneumonia atípica, cujo principal agente nessa idade é o Mycoplasma pneumoniae.\n\nComo o micoplasma não tem parede celular, os betalactâmicos não funcionam; o tratamento é com macrolídeo (azitromicina, claritromicina).",
    "commentary": "Pneumococo com amoxicilina (A): causa pneumonia típica, com febre alta, consolidação lobar e estado geral mais comprometido.\n\nPneumocystis (B): ocorre em imunossuprimidos (HIV, quimioterapia), com hipoxemia importante.\n\nH. influenzae (C): pneumonia típica, hoje rara em vacinados.\n\nS. aureus (E): pneumonia grave, com pneumatoceles, derrame e toxemia; não combina com o bom estado geral.",
    "reference": "SBP — Pneumonia adquirida na comunidade na infância / IDSA — Pediatric CAP",
    "tags": [
      "pneumonia infantil",
      "pneumonia atípica",
      "micoplasma",
      "macrolídeos"
    ],
    "tip": "Escolar com tosse seca arrastada e RX pior que o exame: Mycoplasma → macrolídeo."
  },
  {
    "id": "sespe2026-57",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 17 anos reclama de dores em baixo ventre irradiando para região lombar e face interna das coxas, sempre no início da menstruação. Informa que os sintomas ocorrem desde os 15 anos. Ainda apresenta cefaleia, diarreia e vômitos. Melhora dos sintomas a partir do terceiro dia. Menarca aos 14 anos. G0P0.\n\nConsiderando o diagnóstico acima, qual alternativa destaca um fator protetor?",
    "options": [
      "IMC menor que 20",
      "Contraceptivos orais",
      "Tabagismo",
      "Síndrome pré-menstrual",
      "Esterilização"
    ],
    "correctAnswer": 1,
    "explanation": "Adolescente com dor pélvica em cólica no início das menstruações, irradiada para lombar e coxas, com sintomas sistêmicos (cefaleia, diarreia, vômitos), que começou 1 a 2 anos após a menarca e melhora em 2–3 dias: dismenorreia primária, causada pelo excesso de prostaglandinas endometriais. Os contraceptivos orais combinados são fator protetor e tratamento, pois inibem a ovulação e afinam o endométrio, reduzindo as prostaglandinas.",
    "commentary": "IMC menor que 20 (A): baixo peso é fator de risco, não proteção.\n\nTabagismo (C): também é fator de risco.\n\nSíndrome pré-menstrual (D): frequentemente coexiste; não protege.\n\nEsterilização (E): a laqueadura não tem efeito protetor sobre a dismenorreia.",
    "reference": "FEBRASGO — Dismenorreia / ACOG Committee Opinion 760",
    "tags": [
      "ginecologia",
      "dismenorreia primária",
      "adolescência",
      "contraceptivos orais"
    ],
    "tip": "Dismenorreia primária: AINE e anticoncepcional combinado."
  },
  {
    "id": "hpp2026-70",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Para o tratamento das lesões por HPV é correto afirmar de acordo com o Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis do Ministério da Saúde, 2022:",
    "options": [
      "A podofilotoxina tem absorção sistêmica baixa, podendo ser recomendada como tratamento domiciliar.",
      "O Ácido tricloroacético pode ser usado na gestação e é indicado para uso domiciliar devido à facilidade de uso.",
      "A podofilina pode ser usada em casa pela própria paciente, sendo indicada para grávidas.",
      "O imiquimode pode ser indicado para aplicação pela paciente em nível domiciliar em lesões uretrais e vaginais."
    ],
    "correctAnswer": 0,
    "explanation": "Para verrugas anogenitais (HPV), o PCDT de 2022 divide os tratamentos em aplicados pelo paciente em casa e realizados pelo profissional. A podofilotoxina 0,15% em creme tem baixa absorção sistêmica e pode ser autoaplicada em domicílio (ciclos de 3 dias com 4 de pausa), sendo contraindicada na gestação.\n\nA alternativa A está correta.",
    "commentary": "Ácido tricloroacético domiciliar (B): pode ser usado na gestação, mas é aplicado pelo profissional no serviço, pelo risco de queimadura química.\n\nPodofilina em casa e na gestação (C): a podofilina (resina 10–25%) é aplicada pelo profissional e é contraindicada na gestação, por toxicidade.\n\nImiquimode em uretra e vagina (D): o imiquimode é de uso domiciliar em pele genital e perianal, não sendo indicado para lesões de mucosa (uretra, vagina, colo, ânus interno).",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "HPV",
      "verrugas anogenitais",
      "condiloma acuminado",
      "infecções sexualmente transmissíveis"
    ],
    "tip": "Em casa: podofilotoxina e imiquimode (pele). No serviço: ATA (pode na gestação), crioterapia, cirurgia."
  },
  {
    "id": "famema2025-27",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Homem de 41 anos foi submetido a gastrectomia parcial com reconstrução a Billroth II por doença ulcerosa péptica. No pós-operatório, logo após reintrodução alimentar por via oral, referiu dor abdominal em cólicas, tontura, sudorese e taquicardia após refeições.\n\nO manejo inicial mais indicado é:",
    "options": [
      "aumento de carboidratos nas refeições.",
      "reversão cirúrgica da gastrectomia.",
      "uso de inibidores de bomba de prótons.",
      "refeições fracionadas e pobres em carboidratos simples."
    ],
    "correctAnswer": 3,
    "explanation": "Após gastrectomia com Billroth II, sintomas logo depois das refeições (cólica, tontura, sudorese, taquicardia): síndrome de dumping precoce. Sem o piloro, o conteúdo hiperosmolar chega rápido ao intestino delgado, puxa líquido para a luz e libera peptídeos vasoativos, causando sintomas gastrointestinais e vasomotores em 15–30 minutos.\n\nO tratamento inicial é dietético: refeições pequenas e frequentes, pobres em açúcares simples e ricas em proteínas e fibras, evitar líquidos junto com as refeições e deitar após comer. Octreotida fica para casos refratários, e cirurgia para casos raros.",
    "commentary": "Aumentar carboidratos (A): os carboidratos simples são justamente os que desencadeiam o dumping, por serem hiperosmolares.\n\nReversão cirúrgica (B): reservada a casos graves e refratários ao tratamento clínico; não é conduta inicial.\n\nIBP (C): não atua no mecanismo do dumping.",
    "tip": "Dumping precoce (15–30 min, sintomas vasomotores e cólica) e tardio (1–3 h, hipoglicemia): tratamento inicial é dieta fracionada, pobre em açúcar simples, líquidos fora das refeições.",
    "reference": "Scarpellini E et al. International consensus on the diagnosis and management of dumping syndrome. Nat Rev Endocrinol, 2020.",
    "tags": [
      "síndrome de dumping",
      "gastrectomia",
      "billroth II"
    ]
  },
  {
    "id": "famema2026-71",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Uma explosão em um restaurante matou duas pessoas que trabalhavam na cozinha, feriu uma pessoa, que fazia uma entrega de alimento, e uma criança de 5 anos que passava na rua com sua mãe. Quais desses casos devem ser notificados no SINAN como acidentes de trabalho?",
    "options": [
      "Todos os casos devem ser notificados como acidentes de trabalho no SINAN.",
      "Os casos devem ser notificados como acidentes de trabalho se a explosão for decorrente de negligência dos proprietários.",
      "Todos, com exceção da criança, devem ser notificados como acidentes de trabalho no SINAN.",
      "Com exceção da criança, devem ser notificados os casos em que houver vínculo empregatício formal."
    ],
    "correctAnswer": 2,
    "explanation": "Os dois trabalhadores da cozinha (mortos) e o entregador (ferido durante uma entrega) sofreram acidentes no exercício do trabalho, e acidentes de trabalho graves ou fatais são de notificação compulsória no SINAN para qualquer trabalhador, com vínculo formal ou não (o entregador pode ser autônomo ou de aplicativo). A criança, que passava na rua com a mãe, não estava trabalhando: é vítima de acidente, mas não de acidente de trabalho.",
    "commentary": "Todos, inclusive a criança (A): a criança não estava em atividade de trabalho.\n\nSó se houver negligência (B): a notificação independe de culpa; basta a relação com o trabalho.\n\nSó com vínculo formal (D): o SINAN notifica acidentes de trabalho de todos os trabalhadores, formais e informais.",
    "tip": "Acidente de trabalho grave/fatal: notificação no SINAN para todo trabalhador, formal ou informal, independente de culpa.",
    "reference": "Ministério da Saúde. Portaria de Consolidação nº 4/2017 – Lista Nacional de Notificação Compulsória. Ficha de notificação de acidente de trabalho – SINAN.",
    "tags": [
      "acidente de trabalho",
      "SINAN",
      "saúde do trabalhador"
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
    "id": "amp2026-8",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "A comunicação interatrial (CIA) é a cardiopatia congênita mais comum e geralmente os pacientes são assintomáticos ou oligossintomáticos. Na maioria dos pacientes com CIA o achado característico na ausculta é",
    "options": [
      "Segunda bulha única e alta.",
      "Sopro sistólico de regurgitação.",
      "Desdobramento amplo e fixo da segunda bulha.",
      "Sopro sistólico de ejeção em borda esternal esquerda.",
      "Estalido protossistólico com segunda bulha hipofonética."
    ],
    "correctAnswer": 2,
    "explanation": "Na comunicação interatrial, o shunt esquerda-direita aumenta o volume do ventrículo direito, que esvazia mais tarde. O fechamento da válvula pulmonar fica atrasado em todo o ciclo respiratório, gerando o desdobramento amplo e fixo da segunda bulha — achado característico.\n\nPode haver também sopro sistólico ejetivo suave em foco pulmonar, por hiperfluxo (não pela CIA em si).",
    "commentary": "B2 única e alta (A): sugere hipertensão pulmonar importante ou cardiopatias como transposição e atresia pulmonar.\n\nSopro sistólico de regurgitação (B): típico de CIV ou insuficiência mitral/tricúspide.\n\nSopro ejetivo em borda esternal esquerda (D): pode existir na CIA (hiperfluxo pulmonar), mas não é o achado característico.\n\nEstalido protossistólico com B2 hipofonética (E): sugere estenose valvar pulmonar.",
    "reference": "SBP / Nelson Textbook of Pediatrics — Cardiopatias congênitas acianogênicas",
    "tags": [
      "comunicação interatrial",
      "desdobramento fixo de B2",
      "cardiopatias congênitas"
    ],
    "tip": "CIA = desdobramento amplo e fixo de B2."
  },
  {
    "id": "amrigs2025-48",
    "module": "Ginecologia e Obstetrícia",
    "text": "Sobre o tratamento para o condiloma vulvar acuminado, que pode ser realizado na unidade de saúde, é correto afirmar que:",
    "options": [
      "O ácido tricloroacético (ATA) a 10% pode ser feito em 3 aplicações.",
      "O ATA a 80%-90% pode ser aplicado semanalmente por 8 a 10 semanas.",
      "O ATA não pode ser aplicado na gestação.",
      "O imiquimod 5% creme só pode ser aplicado depois do segundo trimestre."
    ],
    "correctAnswer": 1,
    "explanation": "Pelo PCDT de IST do Ministério da Saúde, o ácido tricloroacético (ATA) a 80–90% é aplicado pelo profissional, em pequena quantidade sobre a lesão, semanalmente, por 8 a 10 semanas. Pode ser usado na gestação.",
    "commentary": "ATA a 10% em 3 aplicações (A): a concentração eficaz é 80–90%; a 10% não serve.\n\nATA proibido na gestação (C): o ATA é um dos tratamentos de escolha na gestante, junto com a crioterapia e a exérese.\n\nImiquimode após o segundo trimestre (D): imiquimode e podofilina são contraindicados em toda a gestação.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "condiloma acuminado",
      "HPV",
      "ácido tricloroacético",
      "IST"
    ],
    "tip": "Condiloma na gestante: ATA 80–90%, crioterapia ou exérese; nada de imiquimode ou podofilina."
  },
  {
    "id": "amrigs2026-84",
    "module": "Saúde Coletiva",
    "text": "Em relação aos Conselhos de Saúde, analise as assertivas a seguir:\nI. São instâncias deliberativas e permanentes do SUS em cada esfera de governo.\nII. Sua composição deve garantir paridade entre representantes do governo e da sociedade civil.\nIII. Têm como uma de suas atribuições aprovar o Plano Municipal de Saúde.\n\nQuais estão corretas?",
    "options": [
      "Apenas I e II.",
      "Apenas I e III.",
      "Apenas II e III.",
      "I, II, III e IV."
    ],
    "correctAnswer": 3,
    "explanation": "As três assertivas estão corretas (a alternativa D traz \"I, II, III e IV\", mas só há três assertivas — a banca a considerou como \"todas corretas\").\n\nI: os conselhos de saúde são instâncias colegiadas, deliberativas e permanentes em cada esfera de governo (Lei 8.142/90).\nII: a composição é paritária — 50% de usuários e 50% divididos entre trabalhadores de saúde, governo e prestadores.\nIII: entre suas atribuições está aprovar o plano de saúde da respectiva esfera (Plano Municipal, no município).",
    "commentary": "Apenas I e II (A), Apenas I e III (B), Apenas II e III (C): todas deixam de fora uma assertiva correta.",
    "reference": "Lei nº 8.142/1990 / Resolução CNS nº 453/2012",
    "tags": [
      "conselhos de saúde",
      "controle social",
      "participação social",
      "SUS"
    ],
    "tip": "Conselho de saúde: permanente, deliberativo e paritário (50% usuários).",
    "alert": "Atenção à redação: a alternativa D cita \"I, II, III e IV\", mas a questão tem só três assertivas — a banca a considerou como \"todas corretas\"."
  },
  {
    "id": "cerman2026-1",
    "topography": "14",
    "topic": "Crise hipertensiva",
    "module": "Clínica Médica",
    "text": "Qual é o principal fator que define uma Emergência Hipertensiva de acordo com as diretrizes brasileiras que deve estar associado a definição arbitrária da PAS >= 180mmHg e/ou PAD >=110mmhg ou até mesmo com valores menores?",
    "options": [
      "(A) O valor da Pressão Arterial somente.",
      "(B) A gravidade dos sintomas associados, como cefaleia intensa ou tontura.",
      "(C) A necessidade de tratamento imediato com medicação venosa.",
      "(D) Situações clínicas sintomáticas com Lesões de órgão alvo aguda e progressiva."
    ],
    "correctAnswer": 3,
    "explanation": "Pela Diretriz Brasileira de Hipertensão (SBC 2020; mantida em 2025), a crise hipertensiva tem PA ≥ 180 × 110 mmHg como referência arbitrária. O que define a emergência hipertensiva é a presença de lesão aguda e progressiva de órgão-alvo (encefalopatia, AVC, síndrome coronariana aguda, edema agudo de pulmão, dissecção de aorta, eclâmpsia), com risco iminente de morte — mesmo com valores menores de PA.",
    "commentary": "Valor da PA isoladamente (A): o valor alto sem lesão de órgão-alvo define urgência ou elevação pressórica, não emergência.\n\nGravidade dos sintomas como cefaleia ou tontura (B): sintomas inespecíficos sem lesão de órgão-alvo não definem emergência (antiga \"pseudocrise\").\n\nNecessidade de medicação venosa (C): é consequência do diagnóstico, não o critério que o define.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial (SBC, 2020) — Crises hipertensivas",
    "tags": [
      "emergência hipertensiva",
      "crise hipertensiva",
      "lesão de órgão-alvo"
    ]
  },
  {
    "id": "enare2025-27",
    "module": "Cirurgia",
    "text": "Após um traumatismo torácico contuso, um paciente apresenta sinais de tamponamento cardíaco, incluindo hipotensão, taquicardia, aumento da turgência jugular e pulso fino.\n\nA conduta clínico-cirúrgica mais apropriada para esse paciente é:",
    "options": [
      "realização de pericardiocentese emergencial",
      "ultrassonografia e punção aspirativa por agulha fina",
      "administração de fluidos intravenosos e monitoramento contínuo",
      "realização de toracotomia de emergência para drenagem do pericárdio",
      "inserção de um tubo torácico para drenagem do espaço pleural esquerdo"
    ],
    "correctAnswer": 3,
    "explanation": "Trauma torácico contuso com tríade de Beck (hipotensão, turgência jugular, abafamento de bulhas) e pulso fino: tamponamento cardíaco. O tamponamento traumático decorre de lesão cardíaca com sangramento contínuo no pericárdio, e o tratamento definitivo é cirúrgico — abertura do pericárdio (janela pericárdica, esternotomia ou toracotomia) com drenagem e reparo da lesão. Segundo o ATLS, a pericardiocentese é apenas medida temporária, quando não há cirurgião disponível, pois sangue coagulado no pericárdio frequentemente não é aspirado.",
    "commentary": "Pericardiocentese de emergência (A): é medida de contemporização na ausência de cirurgião capacitado; não é o tratamento definitivo do tamponamento traumático.\n\nUltrassom e punção por agulha fina (B): PAAF não tem papel; o FAST confirma o derrame, mas não trata.\n\nFluidos e monitorização (C): a reposição volêmica pode ganhar tempo, mas não resolve o tamponamento.\n\nDreno de tórax à esquerda (E): drena o espaço pleural, não o pericárdio.\n\nGabarito oficial do ENARE 2025.",
    "reference": "ATLS – Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "tamponamento cardíaco",
      "trauma torácico",
      "tríade de Beck",
      "toracotomia"
    ],
    "tip": "Tamponamento traumático: tratamento definitivo é cirúrgico; pericardiocentese só para ganhar tempo."
  },
  {
    "id": "fubog2025-22",
    "module": "Pediatria",
    "text": "Paciente, sexo masculino, 3 anos, apresenta febre alta que desaparece subitamente, seguida por um exantema maculopapular que se inicia no tronco e se espalha para o rosto e membros, sem outros sintomas significativos. A mãe nega relatos de colegas com sintomas semelhantes. Nesse caso, a doença exantemática mais provável é:",
    "options": [
      "Exantema súbito",
      "Varicela",
      "Sarampo",
      "Eritema infeccioso"
    ],
    "correctAnswer": 0,
    "explanation": "Febre alta por alguns dias que desaparece de forma súbita, seguida de exantema maculopapular que começa no tronco e se espalha, em criança pequena sem outros sintomas: exantema súbito (roséola), causado pelo herpesvírus humano 6 e 7.",
    "commentary": "Varicela (B): exantema vesicular, polimórfico e pruriginoso, que surge com a febre.\n\nSarampo (C): exantema craniocaudal com febre alta persistente, tosse, coriza, conjuntivite e manchas de Koplik.\n\nEritema infeccioso (D): face esbofeteada seguida de exantema rendilhado, com febre baixa ou ausente.",
    "reference": "Sociedade Brasileira de Pediatria – Tratado de Pediatria, 5ª ed.",
    "tags": [
      "exantema súbito",
      "roséola",
      "doenças exantemáticas",
      "infectologia pediátrica"
    ],
    "tip": "Febre some, exantema aparece = exantema súbito."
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
    "id": "viv2026-44",
    "module": "Cirurgia",
    "text": "Gestante de 24 semanas apresenta dor em flanco direito e febre baixa. A ressonância magnética confirma apendicite aguda não complicada. A conduta CORRETA é:",
    "options": [
      "Apendicectomia videolaparoscópica",
      "Tratamento antibiótico exclusivo até o termo",
      "Indução do parto seguida de apendicectomia",
      "Apendicectomia aberta por incisão mediana infraumbilical"
    ],
    "correctAnswer": 0,
    "explanation": "Apendicite aguda na gestação, confirmada por ressonância: o tratamento é a apendicectomia, sem adiar, pois a perfuração aumenta muito a perda fetal e a morbidade materna. A via laparoscópica é segura em qualquer trimestre (com cuidados como decúbito lateral esquerdo, pressão de pneumoperitônio até 12–15 mmHg e acesso adaptado à altura uterina).",
    "commentary": "Antibiótico exclusivo até o termo (B): o tratamento conservador tem mais falha e complicações na gestante.\n\nIndução do parto (C): não há indicação obstétrica de interromper a gestação de 24 semanas.\n\nApendicectomia aberta por incisão mediana infraumbilical (D): a laparoscopia é preferida; se aberta, a incisão é sobre o ponto de maior dor.",
    "reference": "SAGES Guidelines for the Use of Laparoscopy During Pregnancy (2017); WSES Jerusalem Guidelines (2020)",
    "tags": [
      "apendicite na gestação",
      "apendicectomia videolaparoscópica",
      "abdome agudo na gestação"
    ],
    "tip": "Apendicite na gestante: operar, de preferência por laparoscopia."
  },
  {
    "id": "fmj2026-3",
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
    "id": "hcpa2026-8",
    "module": "Pediatria",
    "text": "Lactente feminina, de 9 meses, foi trazida à consulta de puericultura, sem queixas. Ao exame físico, detectou-se sopro cardíaco sistólico de curta duração, audível no terço médio da borda esternal esquerda, sem irradiação, de qualidade vibratória, com intensidade de 1+, que se tornava mais audível em decúbito dorsal (em comparação com a posição sentada). Qual o diagnóstico mais provável?",
    "options": [
      "Sopro inocente",
      "Persistência do canal arterial",
      "Defeito do septo interventricular",
      "Mixoma atrial"
    ],
    "correctAnswer": 0,
    "explanation": "Sopro sistólico curto, suave (1+), vibratório/musical, na borda esternal esquerda média, sem irradiação, que aumenta em decúbito dorsal e diminui sentado, em criança assintomática: sopro inocente de Still.",
    "commentary": "PCA (B): sopro contínuo infraclavicular esquerdo, com pulsos amplos.\n\nCIV (C): sopro holossistólico rude na borda esternal esquerda baixa, geralmente mais intenso, sem variação postural.\n\nMixoma atrial (D): raríssimo em lactentes; causa sopro variável com sintomas obstrutivos ou embólicos.",
    "reference": "Sociedade Brasileira de Pediatria – Departamento de Cardiologia",
    "tags": [
      "sopro inocente",
      "sopro de Still",
      "cardiologia pediátrica"
    ],
    "tip": "Sopro de Still: vibratório, suave, BEE média, aumenta deitado."
  }
];
