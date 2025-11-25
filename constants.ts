import { Prompt, Category } from './types';

export const INITIAL_PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'Generador de Rúbrica',
    description: 'Crea una rúbrica detallada para evaluar proyectos o ensayos.',
    content: 'Actúa como un experto en pedagogía. Crea una rúbrica de evaluación para [TEMA DEL PROYECTO] dirigido a estudiantes de [NIVEL EDUCATIVO]. La rúbrica debe tener 4 niveles de desempeño (Excelente, Bueno, Suficiente, Insuficiente) y evaluar los siguientes criterios: [CRITERIOS]. Preséntalo en formato de tabla Markdown.',
    category: Category.ASSESSMENT,
    tags: ['evaluación', 'rúbrica', 'tabla'],
    lastUsed: new Date()
  },
  {
    id: '2',
    title: 'Plan de Clase (5E)',
    description: 'Estructura una clase utilizando el modelo 5E (Enganchar, Explorar, Explicar, Elaborar, Evaluar).',
    content: 'Diseña un plan de lección de 45 minutos sobre [TEMA] utilizando el modelo instruccional 5E. El público objetivo son estudiantes de [EDAD] años. Incluye objetivos de aprendizaje claros, materiales necesarios y una actividad práctica para la fase de Exploración.',
    category: Category.PLANNING,
    tags: ['planificación', 'metodología', 'clase'],
    lastUsed: new Date()
  },
  {
    id: '3',
    title: 'Simplificador de Textos',
    description: 'Adapta textos complejos para estudiantes con diferentes niveles de lectura.',
    content: 'Reescribe el siguiente texto para que sea comprensible para un estudiante de [GRADO/EDAD]. Mantén las ideas principales pero simplifica el vocabulario y la estructura de las oraciones. Texto: [PEGAR TEXTO AQUÍ]',
    category: Category.SPECIAL_NEEDS,
    tags: ['inclusión', 'adaptación', 'lectura'],
    lastUsed: new Date()
  },
  {
    id: '4',
    title: 'Generador de Preguntas de Quiz',
    description: 'Crea preguntas de opción múltiple con retroalimentación.',
    content: 'Genera 5 preguntas de opción múltiple sobre [TEMA]. Para cada pregunta, proporciona 4 opciones, indica la respuesta correcta y ofrece una breve explicación pedagógica de por qué esa es la respuesta correcta y por qué las otras son incorrectas.',
    category: Category.ASSESSMENT,
    tags: ['quiz', 'examen', 'preguntas'],
    lastUsed: new Date()
  },
  {
    id: '5',
    title: 'Idea para Proyecto Creativo',
    description: 'Brainstorming de ideas para proyectos de aula.',
    content: 'Dame 3 ideas creativas y prácticas para un proyecto escolar sobre [TEMA] que fomente el trabajo en equipo y el uso de materiales reciclados. Incluye una breve descripción del producto final para cada idea.',
    category: Category.CREATIVITY,
    tags: ['ideas', 'proyectos', 'arte'],
    lastUsed: new Date()
  }
];

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.PLANNING]: 'bg-blue-100 text-blue-800 border-blue-200',
  [Category.ASSESSMENT]: 'bg-red-100 text-red-800 border-red-200',
  [Category.CREATIVITY]: 'bg-purple-100 text-purple-800 border-purple-200',
  [Category.ADMIN]: 'bg-gray-100 text-gray-800 border-gray-200',
  [Category.SPECIAL_NEEDS]: 'bg-green-100 text-green-800 border-green-200',
  [Category.OTHER]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
};