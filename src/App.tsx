import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Moon, Sun, ChevronRight, BookOpen, Users, GraduationCap, Brain, Activity, FileText, Video, MessageSquare, Phone, Instagram, Send, Play, CheckCircle, RefreshCw, Heart, Focus, Puzzle, Zap, Clock, ShieldCheck, Wind, LogIn, LogOut, Upload, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LESSONS as INITIAL_LESSONS, ARTICLES, TEST_QUESTIONS as INITIAL_TEST_QUESTIONS, PRACTICAL_EXERCISES, VIDEO_LESSONS as INITIAL_VIDEO_LESSONS, PSYCHOLOGIST_TIPS } from './constants';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { User, UserRole, Lesson, Test, TestQuestion, VideoLesson } from './types';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = ({ darkMode, toggleDarkMode, user, onLoginClick, onLogout }: { darkMode: boolean, toggleDarkMode: () => void, user: User | null, onLoginClick: () => void, onLogout: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Bosh sahifa', href: '#home' },
    { name: 'Darslar', href: '#lessons' },
    { name: 'Talabalar', href: '#students' },
    { name: 'O‘qituvchilar', href: '#teachers' },
    { name: 'Testlar', href: '#tests' },
    { name: 'Maqolalar', href: '#articles' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Brain size={24} />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight hidden sm:block">
            Psixologiya <span className="text-primary">Platformasi</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2" />

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold text-primary uppercase tracking-tighter">{user.role === 'teacher' ? 'Ustoz' : 'Talaba'}</span>
                <span className="text-sm font-medium">{user.name}</span>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 rounded-full hover:bg-red-50 text-red-500 transition-colors"
                title="Chiqish"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onLoginClick}
              className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-md shadow-primary/20 hover:bg-primary/90 transition-all"
            >
              <LogIn size={18} />
              Kirish
            </button>
          )}

          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex lg:hidden items-center gap-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {user && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl mb-2">
                  <div className="text-xs font-bold text-primary uppercase mb-1">{user.role === 'teacher' ? 'Ustoz' : 'Talaba'}</div>
                  <div className="font-bold">{user.name}</div>
                </div>
              )}
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium py-2 border-b border-slate-50 dark:border-slate-800"
                >
                  {link.name}
                </a>
              ))}
              {!user ? (
                <button 
                  onClick={() => { onLoginClick(); setIsMenuOpen(false); }}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold mt-4"
                >
                  Kirish
                </button>
              ) : (
                <button 
                  onClick={() => { onLogout(); setIsMenuOpen(false); }}
                  className="w-full py-4 bg-red-50 text-red-500 rounded-2xl font-bold mt-4"
                >
                  Chiqish
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -z-10 rounded-l-[100px] hidden lg:block" />
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              Akademik Ta’lim Platformasi
            </span>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-tight mb-6">
              Psixologiya fanini <br />
              <span className="text-primary">oson va samarali</span> o‘rganing
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0">
              Talabalar, o‘qituvchilar va psixologiyaga qiziquvchilar uchun zamonaviy metodikalar, 
              dars materiallari va interfaol testlar jamlangan yagona platforma.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#lessons" 
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all transform hover:-translate-y-1"
              >
                Darslarni ko‘rish
              </a>
              <a 
                href="#tests" 
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all transform hover:-translate-y-1"
              >
                Testni boshlash
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/psychology-hero/800/800" 
                alt="Psychology Illustration" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { label: 'Darslar', value: '50+', icon: <BookOpen className="text-primary" /> },
    { label: 'Talabalar', value: '1000+', icon: <Users className="text-secondary" /> },
    { label: 'Testlar', value: '200+', icon: <FileText className="text-accent" /> },
    { label: 'Maqolalar', value: '100+', icon: <Activity className="text-orange-500" /> },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center"
              >
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <div className="flex-1">
            <h2 className="text-4xl font-serif font-bold mb-6">Platforma haqida</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              “Psixologiya Ta’lim Platformasi” — bu psixologiya fanini chuqur o‘rganishni istaganlar uchun yaratilgan zamonaviy resursdir. 
              Bizning maqsadimiz psixologik bilimlarni ommalashtirish va akademik darajadagi ta’lim materiallarini hamma uchun ochiq qilishdir.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Talabalar uchun dars materiallari va testlar',
                'O‘qituvchilar uchun metodik va interfaol yordam',
                'Mustaqil o‘rganuvchilar uchun sodda va tushunarli kontent',
                'Zamonaviy psixologik amaliy mashqlar va maslahatlar'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={14} className="text-primary" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Introduction = () => {
  const introCards = [
    { title: 'Ta’rifi', desc: 'Psixologiya — inson ruhiyati va xulq-atvori haqidagi fandir.', icon: <Brain /> },
    { title: 'Yo‘nalishlari', desc: 'Klinik, ijtimoiy, pedagogik, kognitiv va boshqa ko‘plab sohalar.', icon: <Users /> },
    { title: 'Tarixi', desc: 'Falsafadan ajralib chiqib, mustaqil fan sifatida shakllanish bosqichlari.', icon: <Clock /> },
    { title: 'Ahamiyati', desc: 'Insonning o‘zini anglashi va jamiyatda o‘z o‘rnini topishidagi roli.', icon: <Zap /> },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">Psixologiya faniga kirish</h2>
          <p className="text-slate-600 dark:text-slate-400">Psixologiya fanining asosiy tushunchalari va uning hayotimizdagi o‘rni haqida qisqacha ma’lumotlar.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {introCards.map((card, i) => (
            <motion.div 
              key={card.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:shadow-primary/5 transition-all"
            >
              <div className="w-14 h-14 bg-primary/5 dark:bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LessonsSection = ({ lessons, user, onAddLesson, onDeleteLesson }: { lessons: Lesson[], user: User | null, onAddLesson: () => void, onDeleteLesson: (id: string) => void }) => {
  const [filter, setFilter] = useState('Barchasi');
  const categories = ['Barchasi', ...new Set(lessons.map(l => l.category))];
  
  const filteredLessons = filter === 'Barchasi' 
    ? lessons 
    : lessons.filter(l => l.category === filter);

  return (
    <section id="lessons" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif font-bold mb-4">Darslar bo‘limi</h2>
            <p className="text-slate-600 dark:text-slate-400">Psixologiya fanining barcha asosiy yo‘nalishlari bo‘yicha mukammal darslar to‘plami.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all",
                    filter === cat 
                      ? "bg-primary text-white shadow-md shadow-primary/20" 
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            {user?.role === 'teacher' && (
              <button 
                onClick={onAddLesson}
                className="flex items-center gap-2 px-6 py-2 bg-secondary text-white rounded-full text-sm font-bold shadow-md shadow-secondary/20 hover:bg-secondary/90 transition-all"
              >
                <Plus size={18} />
                Dars qo‘shish
              </button>
            )}
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredLessons.map((lesson, i) => (
            <motion.div 
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 flex flex-col group relative"
            >
              {user?.role === 'teacher' && (
                <button 
                  onClick={() => onDeleteLesson(lesson.id)}
                  className="absolute top-4 right-4 p-2 bg-red-50 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100"
                >
                  <Trash2 size={16} />
                </button>
              )}
              <div className="flex items-center gap-2 mb-3">
                <div className="text-xs font-bold text-primary uppercase tracking-wider">{lesson.category}</div>
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
                <div className="text-[10px] font-bold text-slate-400 uppercase">{lesson.type}</div>
              </div>
              <h3 className="text-lg font-bold mb-3">{lesson.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow">{lesson.description}</p>
              <a 
                href={lesson.url || '#'} 
                target={lesson.url ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="w-full py-3 border border-primary/20 text-primary rounded-xl text-sm font-semibold hover:bg-primary hover:text-white transition-all text-center"
              >
                {lesson.type === 'video' ? 'Videoni ko‘rish' : lesson.type === 'pdf' ? 'PDFni yuklash' : 'Batafsil'}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const UserSection = ({ id, title, items, icon: Icon, color }: { id?: string, title: string, items: string[], icon: any, color: string }) => {
  return (
    <div id={id} className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
      <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6", color)}>
        <Icon size={32} className="text-white" />
      </div>
      <h3 className="text-2xl font-bold mb-6">{title}</h3>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-3 group cursor-pointer">
            <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 group-hover:bg-primary transition-colors" />
            <span className="text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{item}</span>
          </li>
        ))}
      </ul>
      <button className="mt-8 w-full py-4 bg-slate-50 dark:bg-slate-700 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all">
        Barcha materiallarni ko‘rish
      </button>
    </div>
  );
};

const InteractiveTest = ({ tests, user, onAddTest, onDeleteTest }: { tests: Test[], user: User | null, onAddTest: () => void, onDeleteTest: (id: string) => void }) => {
  const [currentTestIndex, setCurrentTestIndex] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const activeTest = currentTestIndex !== null ? tests[currentTestIndex] : null;

  const handleAnswer = (index: number) => {
    if (isAnswered || !activeTest) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === activeTest.questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (!activeTest) return;
    if (currentQuestion + 1 < activeTest.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const exitTest = () => {
    setCurrentTestIndex(null);
    restartTest();
  };

  return (
    <section id="tests" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-serif font-bold mb-4">Interfaol testlar</h2>
              <p className="text-slate-600 dark:text-slate-400">Bilimingizni sinab ko‘ring va natijalaringizni tahlil qiling.</p>
            </div>
            {user?.role === 'teacher' && currentTestIndex === null && (
              <button 
                onClick={onAddTest}
                className="flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-2xl font-bold shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-all"
              >
                <Plus size={20} />
                Test qo‘shish
              </button>
            )}
          </div>

          {currentTestIndex === null ? (
            <div className="grid md:grid-cols-2 gap-6">
              {tests.map((test, i) => (
                <motion.div 
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 group relative"
                >
                  {user?.role === 'teacher' && (
                    <button 
                      onClick={() => onDeleteTest(test.id)}
                      className="absolute top-4 right-4 p-2 bg-red-50 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                    <FileText size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{test.title}</h3>
                  <p className="text-sm text-slate-500 mb-6">{test.questions.length} ta savol</p>
                  <button 
                    onClick={() => setCurrentTestIndex(i)}
                    className="w-full py-4 bg-slate-50 dark:bg-slate-700 rounded-xl font-bold hover:bg-primary hover:text-white transition-all"
                  >
                    Testni boshlash
                  </button>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 relative">
              <button 
                onClick={exitTest}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-red-500 transition-colors"
              >
                <X size={24} />
              </button>
              
              {!showResult ? (
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-sm font-bold text-primary uppercase tracking-widest">Savol {currentQuestion + 1} / {activeTest?.questions.length}</span>
                    <div className="w-32 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-500" 
                        style={{ width: `${((currentQuestion + 1) / (activeTest?.questions.length || 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-8">{activeTest?.questions[currentQuestion].question}</h3>
                  <div className="space-y-4 mb-8">
                    {activeTest?.questions[currentQuestion].options.map((option, i) => (
                      <button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        className={cn(
                          "w-full p-5 rounded-2xl text-left border-2 transition-all flex items-center justify-between group",
                          isAnswered 
                            ? i === activeTest?.questions[currentQuestion].correctAnswer
                              ? "border-secondary bg-secondary/5 text-secondary"
                              : selectedOption === i 
                                ? "border-red-500 bg-red-50 text-red-500"
                                : "border-slate-100 dark:border-slate-700 opacity-50"
                            : "border-slate-100 dark:border-slate-700 hover:border-primary hover:bg-primary/5"
                        )}
                      >
                        <span className="font-medium">{option}</span>
                        {isAnswered && i === activeTest?.questions[currentQuestion].correctAnswer && <CheckCircle size={20} />}
                      </button>
                    ))}
                  </div>
                  {isAnswered && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={nextQuestion}
                      className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                    >
                      {currentQuestion + 1 === activeTest?.questions.length ? 'Natijani ko‘rish' : 'Keyingi savol'}
                      <ChevronRight size={20} />
                    </motion.button>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <GraduationCap size={48} className="text-primary" />
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Test yakunlandi!</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">Sizning natijangiz:</p>
                  <div className="text-6xl font-serif font-bold text-primary mb-8">{score} / {activeTest?.questions.length}</div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={restartTest}
                      className="px-8 py-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all"
                    >
                      <RefreshCw size={20} />
                      Qayta ishlash
                    </button>
                    <button 
                      onClick={exitTest}
                      className="px-8 py-4 bg-slate-100 dark:bg-slate-700 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
                    >
                      Boshqa testlar
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'Salom! Men psixologiya bo‘yicha sun’iy intellekt yordamchisiman. Sizga qanday yordam bera olaman?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "Siz psixologiya faniga ixtisoslashgan professional yordamchisiz. Savollarga o‘zbek tilida, akademik va tushunarli tarzda javob bering. Faqat psixologiya mavzusida javob bering.",
        }
      });
      
      setMessages(prev => [...prev, { role: 'ai', text: response.text || 'Kechirasiz, javob bera olmadim.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Xatolik yuz berdi. Iltimos, keyinroq urinib ko‘ring.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform"
      >
        <MessageSquare size={32} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 w-[90vw] sm:w-[400px] h-[500px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border border-slate-100 dark:border-slate-800"
          >
            <div className="p-4 bg-primary text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Brain size={20} />
                </div>
                <div>
                  <div className="font-bold">AI Yordamchi</div>
                  <div className="text-xs opacity-80">Onlayn</div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[80%] p-3 rounded-2xl text-sm",
                    msg.role === 'user' ? "bg-primary text-white rounded-tr-none" : "bg-white dark:bg-slate-800 shadow-sm rounded-tl-none"
                  )}>
                    <div className="markdown-body">
                      <Markdown>{msg.text}</Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-sm rounded-tl-none flex gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white dark:bg-slate-900 border-t dark:border-slate-800 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Psixologiyaga oid savolingizni yozing..."
                className="flex-grow bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const AuthModal = ({ isOpen, onClose, onAuth }: { isOpen: boolean, onClose: () => void, onAuth: (user: User) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: isLogin ? (email.split('@')[0]) : name,
      email,
      role: isLogin ? (email.includes('teacher') ? 'teacher' : 'student') : role,
    };
    onAuth(user);
    localStorage.setItem('user', JSON.stringify(user));
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-serif font-bold">{isLogin ? 'Kirish' : 'Ro‘yxatdan o‘tish'}</h3>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">F.I.SH</label>
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                        placeholder="Ismingizni kiriting" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Siz kimsiz?</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button 
                          type="button"
                          onClick={() => setRole('student')}
                          className={cn(
                            "py-3 rounded-xl text-sm font-bold border-2 transition-all",
                            role === 'student' ? "border-primary bg-primary/5 text-primary" : "border-slate-100 dark:border-slate-800 text-slate-400"
                          )}
                        >
                          Talaba
                        </button>
                        <button 
                          type="button"
                          onClick={() => setRole('teacher')}
                          className={cn(
                            "py-3 rounded-xl text-sm font-bold border-2 transition-all",
                            role === 'teacher' ? "border-secondary bg-secondary/5 text-secondary" : "border-slate-100 dark:border-slate-800 text-slate-400"
                          )}
                        >
                          Ustoz
                        </button>
                      </div>
                    </div>
                  </>
                )}
                <div className="space-y-2">
                  <label className="text-sm font-bold">Email</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                    placeholder="Emailingizni kiriting" 
                  />
                  {isLogin && <p className="text-[10px] text-slate-400">Maslahat: Ustoz bo'lib kirish uchun emailga 'teacher' so'zini qo'shing.</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Parol</label>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                    placeholder="********" 
                  />
                </div>
                <button className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all mt-4">
                  {isLogin ? 'Kirish' : 'Ro‘yxatdan o‘tish'}
                </button>
              </form>

              <div className="mt-8 text-center">
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-slate-500 hover:text-primary transition-colors"
                >
                  {isLogin ? 'Hisobingiz yo‘qmi? Ro‘yxatdan o‘ting' : 'Hisobingiz bormi? Kirish'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const UploadModal = ({ isOpen, onClose, type, onUpload, userId }: { isOpen: boolean, onClose: () => void, type: 'lesson' | 'test', onUpload: (data: any) => void, userId: string }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Umumiy');
  const [contentType, setContentType] = useState<'text' | 'video' | 'pdf'>('text');
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'lesson') {
      onUpload({
        id: Math.random().toString(36).substr(2, 9),
        title,
        description,
        category,
        type: contentType,
        url,
        authorId: userId
      });
    } else {
      // Mock test upload
      onUpload({
        id: Math.random().toString(36).substr(2, 9),
        title,
        questions: INITIAL_TEST_QUESTIONS, // Mocking questions for simplicity
        authorId: userId
      });
    }
    onClose();
    setTitle('');
    setDescription('');
    setUrl('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-serif font-bold">{type === 'lesson' ? 'Dars yuklash' : 'Test yaratish'}</h3>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Sarlavha</label>
                  <input 
                    type="text" 
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                    placeholder="Mavzu nomini kiriting" 
                  />
                </div>

                {type === 'lesson' && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Tavsif</label>
                      <textarea 
                        required
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none resize-none" 
                        placeholder="Qisqacha tavsif"
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Kategoriya</label>
                        <select 
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none"
                        >
                          <option>Umumiy</option>
                          <option>Yosh davrlar</option>
                          <option>Pedagogik</option>
                          <option>Ijtimoiy</option>
                          <option>Shaxs</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold">Turi</label>
                        <select 
                          value={contentType}
                          onChange={(e) => setContentType(e.target.value as any)}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none"
                        >
                          <option value="text">Matn</option>
                          <option value="video">Video (YouTube)</option>
                          <option value="pdf">PDF Fayl</option>
                        </select>
                      </div>
                    </div>
                    {(contentType === 'video' || contentType === 'pdf') && (
                      <div className="space-y-2">
                        <label className="text-sm font-bold">{contentType === 'video' ? 'YouTube Link' : 'Fayl Linki'}</label>
                        <input 
                          type="url" 
                          required
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none" 
                          placeholder="https://..." 
                        />
                      </div>
                    )}
                  </>
                )}

                {type === 'test' && (
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-sm text-slate-500 italic">
                    Hozircha test savollari avtomatik generatsiya qilinadi. To‘liq muharrir tez orada qo‘shiladi.
                  </div>
                )}

                <button className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all mt-4 flex items-center justify-center gap-2">
                  <Upload size={20} />
                  Yuklash
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                <Brain size={24} />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">
                Psixologiya <span className="text-primary">Platformasi</span>
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Psixologiya fanini o‘rganishni osonlashtirish va akademik bilimlarni hamma uchun ochiq qilish maqsadida yaratilgan ta’lim platformasi.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Send size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Tezkor havolalar</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#home" className="hover:text-primary transition-colors">Bosh sahifa</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">Biz haqimizda</a></li>
              <li><a href="#lessons" className="hover:text-primary transition-colors">Darslar</a></li>
              <li><a href="#tests" className="hover:text-primary transition-colors">Testlar</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Bo‘limlar</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#students" className="hover:text-primary transition-colors">Talabalar uchun</a></li>
              <li><a href="#teachers" className="hover:text-primary transition-colors">O‘qituvchilar uchun</a></li>
              <li><a href="#articles" className="hover:text-primary transition-colors">Maqolalar</a></li>
              <li><a href="#exercises" className="hover:text-primary transition-colors">Amaliy mashqlar</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Kontakt</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                <span>+998 90 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare size={18} className="text-primary" />
                <span>info@psixologiya.uz</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} Psixologiya Ta’lim Platformasi. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadType, setUploadType] = useState<'lesson' | 'test'>('lesson');
  
  const [videoLessons, setVideoLessons] = useState<VideoLesson[]>(() => {
    const saved = localStorage.getItem('videoLessons');
    return saved ? JSON.parse(saved) : INITIAL_VIDEO_LESSONS;
  });

  const [lessons, setLessons] = useState<Lesson[]>(() => {
    const saved = localStorage.getItem('lessons');
    return saved ? JSON.parse(saved) : INITIAL_LESSONS.map(l => ({ ...l, type: 'text' as const }));
  });

  const [tests, setTests] = useState<Test[]>(() => {
    const saved = localStorage.getItem('tests');
    if (saved) return JSON.parse(saved);
    return [{
      id: 'default-test',
      title: 'Psixologiya asoslari testi',
      questions: INITIAL_TEST_QUESTIONS,
      authorId: 'system'
    }];
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('lessons', JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem('tests', JSON.stringify(tests));
  }, [tests]);

  useEffect(() => {
    localStorage.setItem('videoLessons', JSON.stringify(videoLessons));
  }, [videoLessons]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleAddLesson = (newLesson: Lesson) => {
    if (newLesson.type === 'video') {
      const videoId = newLesson.url?.split('v=')[1]?.split('&')[0] || newLesson.url?.split('/').pop();
      setVideoLessons(prev => [{
        id: newLesson.id,
        title: newLesson.title,
        description: newLesson.description,
        youtubeId: videoId || '',
        authorId: newLesson.authorId
      }, ...prev]);
    } else {
      setLessons(prev => [newLesson, ...prev]);
    }
    setIsUploadModalOpen(false);
  };

  const handleDeleteLesson = (id: string) => {
    setLessons(prev => prev.filter(l => l.id !== id));
  };

  const handleAddTest = (newTest: Test) => {
    setTests(prev => [newTest, ...prev]);
    setIsUploadModalOpen(false);
  };

  const handleDeleteTest = (id: string) => {
    setTests(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={() => setDarkMode(!darkMode)} 
        user={user}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      
      <main>
        <Hero />
        <About />
        <Introduction />
        
        <LessonsSection 
          lessons={lessons} 
          user={user} 
          onAddLesson={() => { setUploadType('lesson'); setIsUploadModalOpen(true); }}
          onDeleteLesson={handleDeleteLesson}
        />

        {/* User Sections */}
        <section id="students" className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              <UserSection 
                title="Talabalar uchun"
                color="bg-primary"
                icon={GraduationCap}
                items={[
                  'Mavzular bo‘yicha konspektlar',
                  'Dars slaydlari va taqdimotlar',
                  'Referat va kurs ishi mavzulari',
                  'Mustaqil ta’lim topshiriqlari',
                  'Nazorat savollari to‘plami',
                  'Foydali tavsiyalar va metodlar'
                ]}
              />
              <UserSection 
                id="teachers"
                title="O‘qituvchilar uchun"
                color="bg-secondary"
                icon={Users}
                items={[
                  'Yillik dars ishlanmalari',
                  'Metodik tavsiyalar va qo‘llanmalar',
                  'Interfaol o‘qitish metodlari',
                  'Baholash mezonlari va testlar',
                  'Taqdimot materiallari',
                  'Psixologiya fanini o‘qitish metodikasi'
                ]}
              />
            </div>
          </div>
        </section>

        <InteractiveTest 
          tests={tests} 
          user={user} 
          onAddTest={() => { setUploadType('test'); setIsUploadModalOpen(true); }}
          onDeleteTest={handleDeleteTest}
        />

        {/* Practical Exercises */}
        <section id="exercises" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-serif font-bold mb-4">Psixologik amaliy mashqlar</h2>
              <p className="text-slate-600 dark:text-slate-400">Ruhiy jarayonlarni rivojlantirish va o‘zingizni anglash uchun maxsus mashqlar.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PRACTICAL_EXERCISES.map((ex, i) => {
                const icons = { Focus, Brain, Puzzle, Heart };
                const IconComp = icons[ex.icon as keyof typeof icons] || Brain;
                return (
                  <motion.div 
                    key={ex.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all"
                  >
                    <div className="w-14 h-14 bg-slate-50 dark:bg-slate-700 rounded-2xl flex items-center justify-center text-primary mb-6">
                      <IconComp size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{ex.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{ex.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Articles */}
        <section id="articles" className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-12">
              <h2 className="text-4xl font-serif font-bold">Foydali maqolalar</h2>
              <button className="text-primary font-bold flex items-center gap-2 hover:underline">
                Barchasini ko‘rish <ChevronRight size={20} />
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {ARTICLES.map((article, i) => (
                <motion.div 
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 group cursor-pointer"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full text-xs font-bold text-primary">
                      {article.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-slate-400 mb-2">{article.date}</div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{article.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">{article.preview}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Psychologist Tips */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-serif font-bold mb-4">Psixolog maslahatlari</h2>
              <p className="text-slate-600 dark:text-slate-400">Kundalik hayotda asqotadigan foydali va sodda psixologik tavsiyalar.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PSYCHOLOGIST_TIPS.map((tip, i) => {
                const icons = { Wind, GraduationCap, Zap, Clock, ShieldCheck };
                const IconComp = icons[tip.icon as keyof typeof icons] || Zap;
                return (
                  <motion.div 
                    key={tip.id}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 flex gap-6 items-start"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                      <IconComp size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{tip.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{tip.content}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Video Lessons */}
        <section className="py-20 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-serif font-bold mb-4">Video darslar</h2>
              <p className="text-slate-400">Psixologiya mavzulari bo‘yicha tushunarli va qiziqarli video darslar to‘plami.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              {videoLessons.map((video) => (
                <div key={video.id} className="group">
                  <div className="aspect-video bg-slate-800 rounded-3xl overflow-hidden relative mb-6 shadow-2xl">
                    <img 
                      src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`} 
                      alt={video.title} 
                      className="w-full h-full object-cover opacity-60"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-xl shadow-primary/40 group-hover:scale-110 transition-transform">
                        <Play size={32} fill="currentColor" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{video.title}</h3>
                  <p className="text-slate-400">{video.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto bg-white dark:bg-slate-800 rounded-[40px] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100 dark:border-slate-700">
              <div className="flex-1 p-12 lg:p-20 bg-primary text-white">
                <h2 className="text-4xl font-serif font-bold mb-8">Biz bilan bog‘laning</h2>
                <p className="text-white/80 mb-12">Savollaringiz yoki takliflaringiz bormi? Bizga xabar yuboring, tez orada javob beramiz.</p>
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-sm opacity-70">Telefon</div>
                      <div className="font-bold">+998 93 175 68 98</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <div className="text-sm opacity-70">Email</div>
                      <div className="font-bold">@UmidZiyo_markaziadmin</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-[1.5] p-12 lg:p-20">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Ism</label>
                      <input type="text" className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none" placeholder="Ismingizni kiriting" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Email</label>
                      <input type="email" className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none" placeholder="Emailingizni kiriting" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Xabar</label>
                    <textarea rows={4} className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-2 focus:ring-primary outline-none resize-none" placeholder="Xabaringizni yozing"></textarea>
                  </div>
                  <button className="w-full py-5 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                    Yuborish
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Chatbot />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuth={setUser} 
      />
      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
        type={uploadType}
        userId={user?.id || ''}
        onUpload={uploadType === 'lesson' ? handleAddLesson : handleAddTest}
      />
      <Footer />
    </div>
  );
}
