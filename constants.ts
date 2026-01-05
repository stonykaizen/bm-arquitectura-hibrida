
import { BenchmarkData } from './types';

export const BENCHMARK_DATA: BenchmarkData[] = [
  { 
    name: 'P1 (672)', words: 672, 
    baselineTime: 72.96, patentTime: 16.25, 
    baselineKV: 1174, patentKV: 348, 
    baselineEnergy: 79067.9, patentEnergy: 14967.9,
    baselineWps: 0.6, patentWps: 8.2,
    topic: 'Identidad en Contexto Corto',
    description: 'Búsqueda del nombre del perro favorito en "El Principito". Prueba básica de recuperación.'
  },
  { 
    name: 'P2 (1.8k)', words: 1867, 
    baselineTime: 220.58, patentTime: 24.11, 
    baselineKV: 3088, patentKV: 379, 
    baselineEnergy: 207212.9, patentEnergy: 24064.5,
    baselineWps: 0.1, patentWps: 8.2,
    topic: 'Recuperación de Entidades',
    description: 'Identificación del nombre del hidalgo millonario. Contexto de longitud media.'
  },
  { 
    name: 'P3 (7.8k)', words: 7862, 
    baselineTime: 286.03, patentTime: 39.21, 
    baselineKV: 3153, patentKV: 383, 
    baselineEnergy: 217954.9, patentEnergy: 27897.9,
    baselineWps: 8.3, patentWps: 0.7,
    topic: 'Auditoría Financiera',
    description: 'Extracción de ganancias acumuladas entre 2019-2024. Precisión en datos numéricos.'
  },
  { 
    name: 'P4 (8.3k)', words: 8327, 
    baselineTime: 315.42, patentTime: 24.32, 
    baselineKV: 3146, patentKV: 352, 
    baselineEnergy: 247478.5, patentEnergy: 21070.8,
    baselineWps: 0.6, patentWps: 0.6,
    topic: 'Estructura de Documento',
    description: 'Identificación de capítulos específicos sobre temas de "ausencia". Prueba de indexación.'
  },
  { 
    name: 'P5 (17k)', words: 17682, 
    baselineTime: 320.73, patentTime: 32.34, 
    baselineKV: 3148, patentKV: 364, 
    baselineEnergy: 226210.0, patentEnergy: 20814.0,
    baselineWps: 0.3, patentWps: 0.2,
    topic: 'Contexto Masivo (Inflación)',
    description: 'Localización de porcentajes de inflación proyectada. Prueba de fatiga de memoria KV.'
  },
  { 
    name: 'P6 (82k)', words: 82700, 
    baselineTime: 289.99, patentTime: 23.23, 
    baselineKV: 3146, patentKV: 390, 
    baselineEnergy: 216738.5, patentEnergy: 23144.0,
    baselineWps: 0.4, patentWps: 8.6,
    topic: 'Contexto Extremo (Quijote)',
    description: 'Recuperación de un detalle mínimo (colores de perros) en 82k palabras. Prueba de aguja en el pajar.'
  }
];

export const COLORS = {
  baseline: '#ef4444', // Red
  patent: '#06b6d4',   // Cyan
  background: '#050505',
  cardBorder: '#1f2937'
};
