import { Lesson, Article, TestQuestion, PracticalExercise, VideoLesson, PsychologistTip } from './types';

export const LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'Umumiy psixologiya',
    description: 'Psixologiyaning asosiy tushunchalari, metodlari va qonuniyatlari haqida umumiy ma’lumot.',
    category: 'Asoslar',
    type: 'text',
  },
  {
    id: '2',
    title: 'Yosh davrlar psixologiyasi',
    description: 'Insonning tug‘ilgandan to umrining oxirigacha bo‘lgan ruhiy rivojlanish bosqichlari.',
    category: 'Rivojlanish',
    type: 'text',
  },
  {
    id: '3',
    title: 'Pedagogik psixologiya',
    description: 'Ta’lim va tarbiya jarayonining psixologik asoslari va o‘qituvchi-o‘quvchi munosabatlari.',
    category: 'Ta’lim',
    type: 'text',
  },
  {
    id: '4',
    title: 'Ijtimoiy psixologiya',
    description: 'Guruhlar, jamoalar va shaxslararo munosabatlarning psixologik xususiyatlari.',
    category: 'Jamiyat',
    type: 'text',
  },
  {
    id: '5',
    title: 'Shaxs psixologiyasi',
    description: 'Shaxsning shakllanishi, xarakteri, temperamenti va individual xususiyatlari.',
    category: 'Shaxs',
    type: 'text',
  },
  {
    id: '6',
    title: 'Eksperimental psixologiya',
    description: 'Psixologik tadqiqotlar o‘tkazish metodikasi va eksperimentlar tahlili.',
    category: 'Metodika',
    type: 'text',
  },
  {
    id: '7',
    title: 'Kasb psixologiyasi',
    description: 'Mehnat faoliyati va kasbiy tanlovning psixologik jihatlari.',
    category: 'Kasb',
    type: 'text',
  },
  {
    id: '8',
    title: 'Oila psixologiyasi',
    description: 'Oila a’zolari o‘rtasidagi munosabatlar va oilaviy nizolarni hal qilish.',
    category: 'Oila',
    type: 'text',
  },
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Stressni qanday boshqarish mumkin?',
    preview: 'Zamonaviy hayotda stressdan qochib bo‘lmaydi, lekin uni boshqarishni o‘rganish mumkin.',
    image: 'https://picsum.photos/seed/stress/800/600',
    category: 'Salomatlik',
    date: '2024-03-20',
  },
  {
    id: '2',
    title: 'Bolalar psixologiyasida o‘yinning o‘rni',
    preview: 'O‘yin bolaning dunyoni anglashida va ijtimoiy ko‘nikmalarni egallashida asosiy vositadir.',
    image: 'https://picsum.photos/seed/child/800/600',
    category: 'Rivojlanish',
    date: '2024-03-18',
  },
  {
    id: '3',
    title: 'Motivatsiyani oshirishning 5 ta usuli',
    preview: 'Maqsadlaringizga erishish uchun ichki motivatsiyani qanday uyg‘otish haqida foydali maslahatlar.',
    image: 'https://picsum.photos/seed/motivation/800/600',
    category: 'Shaxsiy o‘sish',
    date: '2024-03-15',
  },
];

export const TEST_QUESTIONS: TestQuestion[] = [
  {
    id: '1',
    question: 'Psixologiya so‘zi qanday ma’noni anglatadi?',
    options: ['Ruh haqidagi fan', 'Tana haqidagi fan', 'Jamiyat haqidagi fan', 'Tabiat haqidagi fan'],
    correctAnswer: 0,
  },
  {
    id: '2',
    question: 'Temperamentning necha xil turi mavjud?',
    options: ['2 xil', '3 xil', '4 xil', '5 xil'],
    correctAnswer: 2,
  },
  {
    id: '3',
    question: 'Xotiraning qaysi turi axborotni uzoq vaqt saqlaydi?',
    options: ['Qisqa muddatli', 'Uzoq muddatli', 'Operativ', 'Sensor'],
    correctAnswer: 1,
  },
  {
    id: '4',
    question: 'Psixologiyaning asosiy metodi qaysi?',
    options: ['Kuzatish', 'Suhbat', 'Anketa', 'Eksperiment'],
    correctAnswer: 0,
  },
  {
    id: '5',
    question: 'Shaxsning individual-psixologik xususiyatlariga nima kirmaydi?',
    options: ['Xarakter', 'Temperament', 'Qobiliyat', 'Bo‘y-bast'],
    correctAnswer: 3,
  },
];

export const PRACTICAL_EXERCISES: PracticalExercise[] = [
  {
    id: '1',
    title: 'Diqqatni jamlash',
    description: 'Shulte jadvali yordamida diqqatni jamlash va ko‘rish maydonini kengaytirish.',
    icon: 'Focus',
  },
  {
    id: '2',
    title: 'Xotira mashqi',
    description: '10 ta so‘zni eslab qolish va ularni tartib bilan qaytarish mashqi.',
    icon: 'Brain',
  },
  {
    id: '3',
    title: 'Mantiqiy fikrlash',
    description: 'Murakkab masalalarni yechish orqali mantiqiy fikrlashni rivojlantirish.',
    icon: 'Puzzle',
  },
  {
    id: '4',
    title: 'Emotsional anglash',
    description: 'Kun davomidagi his-tuyg‘ularni tahlil qilish va ularni boshqarish.',
    icon: 'Heart',
  },
];

export const VIDEO_LESSONS: VideoLesson[] = [
  {
    id: '1',
    title: 'Psixologiyaga kirish',
    description: 'Psixologiya fanining predmeti va vazifalari haqida video dars.',
    youtubeId: 'dQw4w9WgXcQ', // Placeholder
  },
  {
    id: '2',
    title: 'Shaxs va uning tuzilishi',
    description: 'Shaxsning psixologik tuzilishi va uning shakllanish omillari.',
    youtubeId: 'dQw4w9WgXcQ', // Placeholder
  },
];

export const PSYCHOLOGIST_TIPS: PsychologistTip[] = [
  {
    id: '1',
    title: 'Stressni boshqarish',
    content: 'Chuqur nafas olish mashqlari va vaqtni to‘g‘ri taqsimlash stressni kamaytirishga yordam beradi.',
    icon: 'Wind',
  },
  {
    id: '2',
    title: 'Imtihon oldi hayajoni',
    content: 'O‘zingizga bo‘lgan ishonchni oshiring va imtihonga tayyorgarlikni erta boshlang.',
    icon: 'GraduationCap',
  },
  {
    id: '3',
    title: 'Motivatsiyani oshirish',
    content: 'Kichik maqsadlar qo‘ying va har bir yutug‘ingizni nishonlang.',
    icon: 'Zap',
  },
  {
    id: '4',
    title: 'Vaqtni boshqarish',
    content: 'Pomodoro texnikasidan foydalaning va eng muhim ishlarni birinchi bajaring.',
    icon: 'Clock',
  },
  {
    id: '5',
    title: 'O‘ziga ishonch',
    content: 'Ijobiy oz-ozini tasdiqlash (affirvatsiyalar) va muvaffaqiyatlaringizni eslang.',
    icon: 'ShieldCheck',
  },
];
