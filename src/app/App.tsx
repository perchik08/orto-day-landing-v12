import { useState, useEffect, useRef } from 'react';
import { Phone, ChevronDown, MapPin, ArrowRight } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { HeroSection } from './components/sections/HeroSection';
import { FeatureCarouselSection } from './components/sections/FeatureCarouselSection';
import { AudienceExpandingSection } from './components/sections/AudienceExpandingSection';
import { ProcessRoadmapSection } from './components/sections/ProcessRoadmapSection';
import { ProsthesisTypesSection } from './components/sections/ProsthesisTypesSection';
import { PatientJourneySection } from './components/sections/PatientJourneySection';
import { HomeServiceScrollSection } from './components/sections/HomeServiceScrollSection';
import { TestimonialStackSection } from './components/sections/TestimonialStackSection';
import { SubtleGradientBg } from './components/ui/subtle-gradient-bg';
import { ThemeToggle } from './components/ui/theme-toggle';

const CITIES = [
  'Краснодар',
  'Сочи',
  'Новороссийск',
  'Армавир',
  'Анапа',
  'Геленджик',
  'Ейск',
  'Туапсе',
] as const;

function CitySelect({
  selectedCity,
  onSelect,
  open,
  onOpenChange,
  className = '',
  showLabel = false,
  fullWidth = false,
}: {
  selectedCity: string;
  onSelect: (city: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  className?: string;
  showLabel?: boolean;
  fullWidth?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onOpenChange(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, onOpenChange]);

  return (
    <div className={className} ref={containerRef}>
      {showLabel && (
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Ваш город
        </p>
      )}
      <div className="relative">
        <button
          type="button"
          className={`flex items-center justify-between gap-2 rounded-xl border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground backdrop-blur-sm transition-colors hover:bg-muted ${
            fullWidth ? 'w-full' : 'min-w-[140px]'
          }`}
          onClick={() => onOpenChange(!open)}
          aria-expanded={open}
          aria-haspopup="listbox"
        >
          <span className="flex items-center gap-2 truncate">
            <MapPin className="h-4 w-4 shrink-0 text-accent" />
            {selectedCity}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        {open && (
          <ul
            className={`absolute z-50 mt-2 max-h-52 overflow-y-auto rounded-xl border border-border bg-popover py-1 shadow-xl backdrop-blur-xl ${
              fullWidth ? 'left-0 right-0 w-full' : 'right-0 min-w-[180px]'
            }`}
            role="listbox"
            aria-label="Выбор города"
          >
            {CITIES.map((city) => (
              <li key={city} role="option" aria-selected={selectedCity === city}>
                <button
                  type="button"
                  className={`flex w-full items-center px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted ${
                    selectedCity === city
                      ? 'text-accent font-medium'
                      : 'text-muted-foreground'
                  }`}
                  onClick={() => onSelect(city)}
                >
                  {city}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string>(CITIES[0]);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setCityDropdownOpen(false);
  };

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setCityDropdownOpen(false);
  };

  const scrollToContacts = () => {
    closeMobileMenu();
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-teal-400 to-cyan-400 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Header */}
      <motion.header
        className={`sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl transition-all duration-300 ${
          scrolled ? 'shadow-md shadow-black/5 dark:shadow-black/20' : ''
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-2xl font-semibold tracking-tight text-transparent">OrtoDay</span>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10">
              <motion.a
                href="#about"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                О компании
              </motion.a>
              <motion.a
                href="#services"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Услуги
              </motion.a>
              <motion.a
                href="#process"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Процесс
              </motion.a>
              <motion.a
                href="#prices"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Стоимость
              </motion.a>
              <motion.a
                href="#contacts"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Контакты
              </motion.a>
            </nav>

            {/* Desktop: city, CTA, phone */}
            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle />
              <CitySelect
                selectedCity={selectedCity}
                onSelect={handleCitySelect}
                open={cityDropdownOpen}
                onOpenChange={setCityDropdownOpen}
              />

              <motion.button
                type="button"
                onClick={scrollToContacts}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 whitespace-nowrap"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Оставить заявку
              </motion.button>

              <motion.a
                href="tel:+78611234567"
                className="text-sm text-foreground hover:text-accent transition-colors whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                +7 (861) 123-45-67
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-2 relative z-50"
              onClick={() => {
                if (mobileMenuOpen) setCityDropdownOpen(false);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={mobileMenuOpen ? "open" : "closed"}
                className="relative w-6 h-6"
              >
                <motion.span
                  className="absolute h-0.5 w-6 bg-foreground"
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: 45, y: 8 }
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ top: 4 }}
                />
                <motion.span
                  className="absolute h-0.5 w-6 bg-foreground"
                  variants={{
                    closed: { opacity: 1 },
                    open: { opacity: 0 }
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ top: 12 }}
                />
                <motion.span
                  className="absolute h-0.5 w-6 bg-foreground"
                  variants={{
                    closed: { rotate: 0, y: 0 },
                    open: { rotate: -45, y: -8 }
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ top: 20 }}
                />
              </motion.div>
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <motion.div
            className="lg:hidden overflow-hidden"
            initial={false}
            animate={{
              height: mobileMenuOpen ? "auto" : 0,
              opacity: mobileMenuOpen ? 1 : 0
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <motion.nav
              className="py-6 border-t border-border space-y-2"
              initial="closed"
              animate={mobileMenuOpen ? "open" : "closed"}
              variants={{
                open: {
                  transition: { staggerChildren: 0.07, delayChildren: 0.2 }
                },
                closed: {
                  transition: { staggerChildren: 0.05, staggerDirection: -1 }
                }
              }}
            >
              {/* City selector */}
              <motion.div
                className="px-4 pb-2"
                variants={{
                  open: { y: 0, opacity: 1 },
                  closed: { y: 20, opacity: 0 },
                }}
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Тема
                  </p>
                  <ThemeToggle />
                </div>
                <CitySelect
                  selectedCity={selectedCity}
                  onSelect={handleCitySelect}
                  open={cityDropdownOpen}
                  onOpenChange={setCityDropdownOpen}
                  showLabel
                  fullWidth
                  className="w-full"
                />
              </motion.div>

              {[
                { href: "#about", label: "О компании" },
                { href: "#services", label: "Услуги" },
                { href: "#process", label: "Процесс" },
                { href: "#prices", label: "Стоимость" },
                { href: "#contacts", label: "Контакты" }
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  className="block py-3 px-4 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                  variants={{
                    open: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        y: { stiffness: 1000, velocity: -100 }
                      }
                    },
                    closed: {
                      y: 20,
                      opacity: 0,
                      transition: {
                        y: { stiffness: 1000 }
                      }
                    }
                  }}
                  whileHover={{ x: 4 }}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </motion.a>
              ))}

              <motion.div
                className="px-4 pt-4"
                variants={{
                  open: { y: 0, opacity: 1 },
                  closed: { y: 20, opacity: 0 },
                }}
              >
                <button
                  type="button"
                  onClick={scrollToContacts}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-opacity hover:opacity-90"
                >
                  Оставить заявку
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </motion.nav>
          </motion.div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <HeroSection />

      <FeatureCarouselSection />

      <AudienceExpandingSection />

      <ProcessRoadmapSection />

      <HomeServiceScrollSection />

      <ProsthesisTypesSection />

      {/* Pricing Section */}
      <section id="prices" className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl tracking-tight text-foreground mb-6">Стоимость</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              В большинстве случаев протез можно получить за счёт государства через электронный сертификат или программу ИПРА
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-x-12 gap-y-8 mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { title: 'Протез голени', price: 'от 370 000 ₽' },
              { title: 'Протез бедра', price: 'от 600 000 ₽' },
              { title: 'Бионический протез голени', price: 'от 2 300 000 ₽' },
              { title: 'Бионический протез бедра', price: 'от 2 700 000 ₽' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex justify-between items-baseline border-b border-border pb-6"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -2 }}
              >
                <span className="text-foreground">{item.title}</span>
                <span className="text-muted-foreground">{item.price}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="relative glass-card p-12 rounded-2xl border border-teal-500/20 overflow-hidden"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Animated Background Pattern */}
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-400/30 to-pink-400/30 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-400/30 to-blue-400/30 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />

            <div className="relative space-y-6">
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div
                    className="text-2xl"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    💰
                  </motion.div>
                </motion.div>
                <h3 className="text-2xl text-foreground font-medium">Государственная компенсация</h3>
              </motion.div>

              <motion.p
                className="text-muted-foreground leading-relaxed max-w-2xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Помогаем оформить документы для получения протеза полностью или частично за счёт государства. Консультация по возможностям компенсации — бесплатно
              </motion.p>

              {/* Stats Bar */}
              <motion.div
                className="pt-6 space-y-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Успешных оформлений</span>
                  <motion.span
                    className="text-foreground font-medium"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                  >
                    95%
                  </motion.span>
                </div>
                <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500 rounded-full shadow-lg"
                    initial={{ width: 0 }}
                    whileInView={{ width: "95%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-muted/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl tracking-tight text-foreground mb-6">Наши принципы</h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { title: 'Государственная поддержка', desc: 'Помогаем получить протез за счёт государства' },
              { title: 'Современные решения', desc: 'Работаем с проверенными комплектующими' },
              { title: 'Помощь с документами', desc: 'Сопровождаем на каждом этапе оформления' },
              { title: 'Выезд на дом', desc: 'Консультация и замеры в комфортной обстановке' },
              { title: 'Обучение', desc: 'Профессиональная программа адаптации' },
              { title: 'Постоянная поддержка', desc: 'Сопровождение после установки' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="space-y-3"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-lg text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <PatientJourneySection />

      {/* Documents & Certificates */}
      <section className="py-32 bg-muted/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl tracking-tight text-foreground mb-6">Документы и лицензии</h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { title: 'Сертификаты продукции' },
              { title: 'Медицинская лицензия' },
              { title: 'Юридические данные' },
              { title: 'Гарантийное обслуживание' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="space-y-2"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-foreground">{item.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <TestimonialStackSection />

      {/* FAQ Section */}
      <section className="py-32 bg-muted/50">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl tracking-tight text-foreground mb-6">Вопросы и ответы</h2>
          </motion.div>

          <motion.div
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              {
                question: 'Можно ли получить протез бесплатно?',
                answer: 'Да, протез можно получить за счёт государства через систему ИПРА или электронный сертификат. Помогаем с оформлением документов'
              },
              {
                question: 'Какие документы нужны?',
                answer: 'Потребуется ИПРА, паспорт, СНИЛС и медицинские документы. На консультации подробно расскажем о каждом'
              },
              {
                question: 'Что такое электронный сертификат?',
                answer: 'Современный способ получения технических средств реабилитации. Выдаётся электронно и позволяет получить протез у аккредитованных поставщиков'
              },
              {
                question: 'Возможен выезд на дом?',
                answer: 'Да, специалист приедет для консультации, осмотра и замеров в удобное время'
              },
              {
                question: 'Сколько времени займёт изготовление?',
                answer: 'В среднем от 2 до 4 недель в зависимости от типа протеза. Точные сроки обсуждаются индивидуально'
              },
              {
                question: 'Есть ли поддержка после установки?',
                answer: 'Да, проводим обучение, настройку протеза и предоставляем сервисное обслуживание'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="border-b border-border pb-8"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6 }}
              >
                <motion.button
                  className="w-full text-left flex justify-between items-start gap-8"
                  onClick={() => toggleFaq(index)}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-lg text-foreground">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
                  </motion.div>
                </motion.button>
                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === index ? 'auto' : 0,
                    opacity: openFaq === index ? 1 : 0,
                    marginTop: openFaq === index ? 16 : 0
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  style={{ overflow: 'hidden' }}
                >
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <SubtleGradientBg>
      <section id="contacts" className="py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="space-y-12">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-3xl md:text-4xl tracking-tight text-foreground">Записаться на консультацию</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Оставьте заявку, и специалист свяжется с вами, чтобы ответить на вопросы и подсказать следующие шаги
              </p>
            </motion.div>

            <motion.div
              className="max-w-md space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ staggerChildren: 0.15, delayChildren: 0.3 }}
            >
              <motion.div
                className="space-y-4"
                variants={{
                  hidden: {},
                  visible: {}
                }}
              >
                <motion.input
                  type="text"
                  placeholder="Имя"
                  className="w-full px-0 py-3 border-b border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.6 }}
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.input
                  type="tel"
                  placeholder="Телефон"
                  className="w-full px-0 py-3 border-b border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.6 }}
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.textarea
                  placeholder="Комментарий"
                  rows={1}
                  className="w-full px-0 py-3 border-b border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.6 }}
                  whileFocus={{ scale: 1.01 }}
                ></motion.textarea>
              </motion.div>

              <motion.button
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 via-teal-500 to-cyan-500 text-white overflow-hidden rounded-xl shadow-xl shadow-blue-500/20"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(168, 85, 247, 0.5)" }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                />
                <span className="relative z-10 flex items-center gap-2 font-medium">
                  Отправить заявку
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </span>

                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  initial={{ x: "-100%", skewX: -20 }}
                  whileHover={{
                    x: "200%",
                    transition: {
                      duration: 0.8,
                      ease: "easeInOut"
                    }
                  }}
                >
                  <div className="h-full w-12 bg-white/40 blur-sm" />
                </motion.div>
              </motion.button>

              <motion.p
                className="text-sm text-muted-foreground"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 }
                }}
                transition={{ duration: 0.6 }}
              >
                Консультация бесплатная и ни к чему не обязывает
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>
      </SubtleGradientBg>

      {/* Footer */}
      <footer className="relative bg-muted/50 py-16 overflow-hidden border-t border-border">
        {/* Wave Background */}
        <motion.div
          className="absolute top-0 left-0 w-full h-32 opacity-10"
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <svg viewBox="0 0 1440 100" className="w-full h-full">
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.3" />
                <stop offset="25%" stopColor="rgb(168, 85, 247)" stopOpacity="0.3" />
                <stop offset="50%" stopColor="rgb(236, 72, 153)" stopOpacity="0.3" />
                <stop offset="75%" stopColor="rgb(251, 146, 60)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="rgb(14, 165, 233)" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0,50 Q360,10 720,50 T1440,50 L1440,100 L0,100 Z"
              fill="url(#waveGradient)"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            className="grid md:grid-cols-12 gap-12 mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {/* Logo */}
            <motion.div
              className="md:col-span-3"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xl tracking-tight text-foreground">OrtoDay</span>
            </motion.div>

            {/* Contacts */}
            <motion.div
              className="md:col-span-3 space-y-4"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-sm text-muted-foreground">Контакты</h4>
              <div className="space-y-2 text-sm">
                <p className="text-foreground">+7 (861) 123-45-67</p>
                <p className="text-foreground">info@ortoday.ru</p>
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              className="md:col-span-3 space-y-4"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-sm text-muted-foreground">Адрес</h4>
              <div className="space-y-2 text-sm">
                <p className="text-foreground">г. Краснодар<br />ул. Красная, 123</p>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              className="md:col-span-3 space-y-4"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-sm text-muted-foreground">Режим работы</h4>
              <div className="space-y-2 text-sm">
                <p className="text-foreground">Пн-Пт: 9:00 — 18:00</p>
                <p className="text-foreground">Сб: 10:00 — 15:00</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="border-t border-border pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex flex-col md:flex-row justify-between gap-4 text-sm text-muted-foreground">
              <p>&copy; 2026 OrtoDay</p>
              <div className="flex gap-6">
                <motion.a
                  href="#"
                  className="hover:text-foreground transition-colors"
                  whileHover={{ x: 2 }}
                >
                  Политика конфиденциальности
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-foreground transition-colors"
                  whileHover={{ x: 2 }}
                >
                  Документы
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}