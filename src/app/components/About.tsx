import { useState } from 'react';
import { Copy, Check, ArrowDownToLine, ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';

const skillGroups = [
  {
    category: 'Frontend',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux', 'Framer Motion'],
  },
  {
    category: 'Backend & API',
    technologies: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Database',
    technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'MySQL'],
  },
  {
    category: 'DevOps & Infrastructure',
    technologies: ['Docker', 'Docker Compose', 'CI/CD', 'Git', 'Linux', 'Nginx'],
  },
  {
    category: 'Mobile',
    technologies: ['React Native', 'Flutter', 'Expo'],
  },
  {
    category: 'Languages',
    technologies: ['JavaScript', 'TypeScript', 'Python', 'Bash'],
  },
];

const experiences = {
  en: [
    {
      role: 'Full-stack Developer',
      company: 'Current Position',
      period: '2024 — Present',
      description:
        'Building modern full-stack applications using React and Node.js. Developing responsive UIs, RESTful APIs, and integrating databases on production-grade client projects.',
    },
    {
      role: 'DevOps Engineer (Practice & Projects)',
      company: 'Personal & Freelance Projects',
      period: '2023 — Present',
      description:
        'Containerizing applications with Docker and Docker Compose. Configuring Nginx reverse proxies, Linux servers, and CI/CD deployment workflows.',
    },
    {
      role: 'Python Backend Instructor',
      company: 'Education Center',
      period: '2023',
      description:
        'Taught backend development fundamentals using Python. Mentored students in building server-side applications and relational databases.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Freelance & Startups',
      period: '2021 — 2024',
      description:
        'Developed responsive web applications with React, Next.js, and Node.js. Collaborated with startup teams to ship MVP products.',
    },
    {
      role: "Bachelor's Degree (4th Year, Distance)",
      company: 'University of Economics and Service',
      period: 'Present',
      description:
        'Majoring in Information Systems and Technologies. Deepening theoretical foundations in computer science and software engineering.',
    },
  ],
  ru: [
    {
      role: 'Full-stack Разработчик',
      company: 'Текущая позиция',
      period: '2024 — Наст. время',
      description:
        'Разработка full-stack приложений на React и Node.js. Создание адаптивных интерфейсов, REST API и интеграция баз данных для реальных клиентов.',
    },
    {
      role: 'DevOps Инженер (Проекты)',
      company: 'Личные и Фриланс проекты',
      period: '2023 — Наст. время',
      description:
        'Контейнеризация приложений с Docker и Docker Compose. Настройка Nginx, Linux-серверов и автоматизация CI/CD деплоя.',
    },
    {
      role: 'Преподаватель Python Backend',
      company: 'Учебный центр',
      period: '2023',
      description:
        'Преподавание основ бэкенд-разработки на Python. Менторство студентов при создании серверных приложений.',
    },
    {
      role: 'Full Stack Разработчик',
      company: 'Фриланс и Стартапы',
      period: '2021 — 2024',
      description:
        'Разработка веб-приложений на React, Next.js и Node.js. Запуск MVP-продуктов в сотрудничестве со стартапами.',
    },
    {
      role: 'Бакалавриат (4 курс, Заочно)',
      company: 'Университет Экономики и Сервиса',
      period: 'Наст. время',
      description:
        'Направление: Информационные системы и технологии. Углубление знаний в области компьютерных наук и программной инженерии.',
    },
  ],
  uz: [
    {
      role: 'Full-stack Dasturchi',
      company: 'Joriy lavozim',
      period: '2024 — Hozirgacha',
      description:
        "React va Node.js yordamida zamonaviy full-stack ilovalar yaratish. Moslashuvchan UI, REST API va ma'lumotlar bazalarini production loyihalarga integratsiya qilish.",
    },
    {
      role: 'DevOps Muhandis (Amaliyot va loyihalar)',
      company: 'Shaxsiy va Frilans loyihalar',
      period: '2023 — Hozirgacha',
      description:
        "Docker va Docker Compose bilan konteynerizatsiya, Nginx reverse proxy, Linux server konfiguratsiyasi va CI/CD jarayonlarini sozlash.",
    },
    {
      role: "Python Backend O'qituvchisi",
      company: "O'quv markazi",
      period: '2023',
      description:
        "Python yordamida backend dasturlash asoslarini o'rgatish va talabalarga server ilovalarini qurishda mentorlik qilish.",
    },
    {
      role: 'Full Stack Dasturchi',
      company: 'Frilans va Startaplar',
      period: '2021 — 2024',
      description:
        "React, Next.js va Node.js asosida moslashuvchan veb-ilovalar ishlab chiqish hamda startap jamoalari bilan MVP mahsulotlar chiqarish.",
    },
    {
      role: 'Bakalavr (4-kurs, Sirtqi)',
      company: 'Iqtisodiyot va Servis Universiteti',
      period: 'Hozirgacha',
      description:
        "Axborot tizimlari va texnologiyalari yo'nalishi. Kompyuter ilmlari va dasturiy injiniring bo'yicha nazariy bilimlarni mustahkamlash.",
    },
  ],
};

const certificates = {
  en: [
    {
      title: 'Python Backend Programming',
      issuer: 'BEPO IT Academy',
      description: 'Python fundamentals, OOP concepts, and scalable backend development principles.',
      image: '/images/certifikat_1.jpg',
    },
    {
      title: 'Frontend React Course',
      issuer: 'MohirDev Academy',
      description: 'Modern frontend engineering with React.js, state management, and interactive UI.',
      image: '/images/certifikat_3.jpg',
    },
    {
      title: 'Docker Masterclass',
      issuer: 'MohirDev Academy',
      description: 'Comprehensive Docker containerization and deployment course (2026).',
      image: '/images/certifikat_5.jpg',
    },
    {
      title: 'Front-end & Freelance',
      issuer: 'WebForte Academy',
      description: 'Front-end engineering fundamentals and practical freelance workflow strategies.',
      image: '/images/certifikat_4.jpg',
    },
    {
      title: 'Computer Operations',
      issuer: 'Romay Company',
      description: 'Office systems, document workflows, and technical troubleshooting.',
      image: '/images/certifikat_2.jpg',
    },
  ],
  ru: [
    {
      title: 'Python Backend Программирование',
      issuer: 'BEPO IT Academy',
      description: 'Основы Python, принципы ООП и архитектура масштабируемых серверных приложений.',
      image: '/images/certifikat_1.jpg',
    },
    {
      title: 'Frontend React Курс',
      issuer: 'MohirDev Academy',
      description: 'Современная frontend-разработка на React.js, управление состоянием и UI.',
      image: '/images/certifikat_3.jpg',
    },
    {
      title: 'Docker Masterclass',
      issuer: 'MohirDev Academy',
      description: 'Подробный практический курс по контейнеризации Docker (2026).',
      image: '/images/certifikat_5.jpg',
    },
    {
      title: 'Front-end и Фриланс',
      issuer: 'WebForte Academy',
      description: 'Разработка интерфейсов и практические стратегии работы на фрилансе.',
      image: '/images/certifikat_4.jpg',
    },
    {
      title: 'Компьютерная Грамотность',
      issuer: 'Romay Company',
      description: 'Опыт работы оператором ПК, документооборот и техническая поддержка.',
      image: '/images/certifikat_2.jpg',
    },
  ],
  uz: [
    {
      title: 'Python Backend Dasturlash',
      issuer: 'BEPO IT Academy',
      description: "Python asoslari, OOP tamoyillari va server ilovalarini yaratish bo'yicha kurs.",
      image: '/images/certifikat_1.jpg',
    },
    {
      title: 'Frontend React Kursi',
      issuer: 'MohirDev Academy',
      description: "React.js yordamida zamonaviy frontend dasturlash va UI arxitekturasi.",
      image: '/images/certifikat_3.jpg',
    },
    {
      title: 'Docker haqida batafsil',
      issuer: 'MohirDev Academy',
      description: "MohirDev platformasida Docker konteynerizatsiyasi bo'yicha kurs (2026).",
      image: '/images/certifikat_5.jpg',
    },
    {
      title: 'Front-end va Frilans',
      issuer: 'WebForte Academy',
      description: "WebForte akademiyasida Front-end dasturlash va frilans amaliyoti kursi.",
      image: '/images/certifikat_4.jpg',
    },
    {
      title: 'Kompyuter Savodxonligi',
      issuer: 'Romay Company',
      description: "Kompyuter operatori sifatida ofis tizimlari va hujjatlar bilan ishlash tajribasi.",
      image: '/images/certifikat_2.jpg',
    },
  ],
};

const timelineItems = {
  en: [
    { year: '2019', title: 'Started Coding', desc: 'Began with Python and foundational web technologies.' },
    { year: '2020', title: 'First Web Projects', desc: 'Built HTML/CSS/JS websites and learned React.' },
    { year: '2021', title: 'Freelance Start', desc: 'Started delivering real client and startup projects.' },
    { year: '2022', title: 'Backend & Databases', desc: 'Mastered Node.js, Python backend, PostgreSQL, and MongoDB.' },
    { year: '2023', title: 'Instructor & DevOps', desc: 'Taught Python at an education center and adopted Docker.' },
    { year: '2024+', title: 'Full Stack Engineer', desc: 'Building production-scale full-stack and cloud systems.' },
  ],
  ru: [
    { year: '2019', title: 'Начало пути', desc: 'Изучил основы Python и базовых веб-технологий.' },
    { year: '2020', title: 'Первые проекты', desc: 'Создал первые сайты и освоил основы React.' },
    { year: '2021', title: 'Начало фриланса', desc: 'Начал выполнять реальные коммерческие заказы.' },
    { year: '2022', title: 'Backend и Базы данных', desc: 'Освоил Node.js, Python backend, PostgreSQL и MongoDB.' },
    { year: '2023', title: 'Преподаватель и DevOps', desc: 'Преподавал Python и начал применять Docker в проектах.' },
    { year: '2024+', title: 'Full Stack Инженер', desc: 'Работаю над продакшн-проектами с современной архитектурой.' },
  ],
  uz: [
    { year: '2019', title: 'Kodlash boshlandi', desc: "Python va asosiy veb texnologiyalari bilan tanishdim." },
    { year: '2020', title: 'Birinchi loyihalar', desc: "HTML/CSS/JS saytlar yaratdim va React'ni o'rgandim." },
    { year: '2021', title: 'Frilans boshlandi', desc: "Mijozlar uchun real tijorat loyihalarini bajara boshladim." },
    { year: '2022', title: "Backend va Ma'lumotlar bazasi", desc: "Node.js, Python, PostgreSQL va MongoDB'ni o'zlashtirdim." },
    { year: '2023', title: "O'qituvchi va DevOps", desc: "Python'dan dars berdim hamda Docker va serverlarni o'rgandim." },
    { year: '2024+', title: 'Full Stack Muhandis', desc: "Murakkab full-stack tizimlar va real mahsulotlar ustida ishlayapman." },
  ],
};

export function About() {
  const { t, language } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [expTab, setExpTab] = useState<'experience' | 'timeline'>('experience');
  const [selectedCert, setSelectedCert] = useState<(typeof certificates.en)[0] | null>(null);

  const currentExperience = experiences[language] || experiences.uz;
  const currentCertificates = certificates[language] || certificates.uz;
  const currentTimeline = timelineItems[language] || timelineItems.uz;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('pragramist0001@gmail.com');
    setCopiedEmail(true);
    toast.success(t('about.emailCopied'));
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div>
      {/* ABOUT & PERSONAL INFO */}
      <section id="about" className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left: Bio */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
                  {t('about.badge')}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {t('about.title')}
                </h2>
              </div>

              <div className="space-y-4 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                <p>{t('about.intro1')}</p>
                <p>{t('about.intro2')}</p>
                <p>{t('about.intro3')}</p>
              </div>

              {/* Concise Metrics Row */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-zinc-200 dark:border-zinc-800">
                <div>
                  <div className="font-mono text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white">
                    500+
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {t('funFacts.commits')}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white">
                    5000+
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {t('funFacts.hours')}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white">
                    10+
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {t('funFacts.docker')}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Clean Key-Value CV Sheet */}
            <div className="lg:col-span-5 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/85 backdrop-blur-xs shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display font-semibold text-base text-zinc-950 dark:text-white">
                  {t('about.personalInfo')}
                </h3>
                <a
                  href="/cv.pdf"
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <ArrowDownToLine size={13} strokeWidth={1.75} />
                  <span>PDF</span>
                </a>
              </div>

              <dl className="divide-y divide-zinc-200 dark:divide-zinc-800/80 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400 shrink-0">{t('about.name')}</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-100 text-right">
                    {t('personalInfo.nameValue')}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400 shrink-0">{t('about.age')}</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-100 text-right">
                    {t('personalInfo.ageValue')}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400 shrink-0">{t('about.location')}</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-100 text-right">
                    {t('personalInfo.locationValue')}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400 shrink-0">{t('about.education')}</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-100 text-right max-w-[62%]">
                    {t('about.educationValue')}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400 shrink-0">{t('about.languages')}</dt>
                  <dd className="font-medium text-zinc-900 dark:text-zinc-100 text-right max-w-[65%]">
                    {t('personalInfo.languagesValue')}
                  </dd>
                </div>
                <div className="py-3 flex justify-between items-center gap-4">
                  <dt className="text-zinc-500 dark:text-zinc-400 shrink-0">Email</dt>
                  <dd>
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer"
                    >
                      <span>pragramist0001@gmail.com</span>
                      {copiedEmail ? (
                        <Check size={13} className="text-emerald-500" />
                      ) : (
                        <Copy size={13} className="text-zinc-400" />
                      )}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section id="skills" className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
              {t('about.skillsBadge')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-2">
              {t('about.skills')}
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              {t('about.skillsSubtitle')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200/90 dark:border-zinc-800 rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="p-6 border-r border-b border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#0f0f12]/80 backdrop-blur-xs"
              >
                <h3 className="font-display font-semibold text-base text-zinc-950 dark:text-white mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE, EDUCATION & TIMELINE */}
      <section id="experience" className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
                {t('about.experienceBadge')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {t('about.experience')}
              </h2>
            </div>

            {/* Clean Tab Switcher */}
            <div className="inline-flex p-1 rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-none self-start">
              <button
                onClick={() => setExpTab('experience')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  expTab === 'experience'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {t('about.experience')}
              </button>
              <button
                onClick={() => setExpTab('timeline')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  expTab === 'timeline'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {t('about.timeline')}
              </button>
            </div>
          </div>

          {expTab === 'experience' ? (
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {currentExperience.map((exp, index) => (
                <div
                  key={index}
                  className="py-6 grid md:grid-cols-12 gap-3 md:gap-8 items-start"
                >
                  <div className="md:col-span-3 font-mono text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 pt-1">
                    {exp.period}
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display font-semibold text-lg text-zinc-950 dark:text-white">
                        {exp.role}
                      </h3>
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">
                        · {exp.company}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {currentTimeline.map((item, index) => (
                <div
                  key={index}
                  className="py-5 grid md:grid-cols-12 gap-2 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.year}
                  </div>
                  <div className="md:col-span-9 space-y-1">
                    <h3 className="font-display font-semibold text-base text-zinc-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
              {t('about.certificatesBadge')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-2">
              {t('about.certificates')}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              {t('about.certificatesSubtitle')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCertificates.map((cert, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group text-left rounded-xl overflow-hidden border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/85 backdrop-blur-xs shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:border-zinc-300 dark:hover:border-zinc-600 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000';
                    }}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                      {cert.issuer}
                    </div>
                    <h3 className="font-display font-semibold text-base text-zinc-950 dark:text-white mb-1.5">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                      {cert.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                    <span>Preview</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Certificate Lightbox */}
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="relative max-w-3xl w-full rounded-xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Close"
                className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-black/60 text-white hover:bg-black transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
              <div className="aspect-video bg-zinc-100 dark:bg-zinc-950">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-6">
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                  {selectedCert.issuer}
                </div>
                <h3 className="font-display font-semibold text-xl text-zinc-950 dark:text-white mb-1.5">
                  {selectedCert.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {selectedCert.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
