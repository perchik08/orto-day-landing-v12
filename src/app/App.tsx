import { useState, useEffect, useRef } from 'react';
import { Phone, Menu, X, ChevronDown, MapPin, Mail, Clock, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { HeroSection } from './components/sections/HeroSection';

const FloatingElement = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }}
    >
      {children}
    </motion.div>
  );
};

const ParallaxText = ({ children, speed = 0.5 }: { children: React.ReactNode; speed?: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100]);

  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
};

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
          className={`flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-foreground backdrop-blur-sm transition-colors hover:bg-white/10 ${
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
            className={`absolute z-50 mt-2 max-h-52 overflow-y-auto rounded-xl border border-white/10 bg-background/95 py-1 shadow-xl backdrop-blur-xl ${
              fullWidth ? 'left-0 right-0 w-full' : 'right-0 min-w-[180px]'
            }`}
            role="listbox"
            aria-label="Выбор города"
          >
            {CITIES.map((city) => (
              <li key={city} role="option" aria-selected={selectedCity === city}>
                <button
                  type="button"
                  className={`flex w-full items-center px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/10 ${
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
        className={`sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${
          scrolled ? 'shadow-lg shadow-black/20' : ''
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
              <span className="text-2xl tracking-tight font-semibold bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">OrtoDay</span>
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
            <div className="hidden lg:flex items-center gap-4">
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
      <div className="section-glow px-6 lg:px-12">
        <HeroSection />
      </div>

      {/* Key Points */}
      <section className="relative py-20 overflow-hidden">
        {/* Decorative Lines */}
        <motion.div
          className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="grid md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }}
          >
            {[
              { label: 'Оформление', text: 'Помощь в получении протеза за счёт государства', icon: '01', gradient: 'from-blue-500 to-cyan-500' },
              { label: 'Выезд на дом', text: 'Консультация и замеры в комфортной обстановке', icon: '02', gradient: 'from-purple-500 to-pink-500' },
              { label: 'Документы', text: 'Сопровождение на всех этапах оформления', icon: '03', gradient: 'from-orange-500 to-red-500' },
              { label: 'Обучение', text: 'Восстановление и адаптация после установки', icon: '04', gradient: 'from-green-500 to-teal-500' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="relative group"
                variants={{
                  hidden: { opacity: 0, y: 30, rotateX: -15 },
                  visible: { opacity: 1, y: 0, rotateX: 0 }
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover={{ y: -8 }}
              >
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-secondary/20 rounded-lg opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
                  initial={false}
                />
                <div className="relative glass-card p-6 rounded-xl space-y-3">
                  <motion.div
                    className="text-5xl font-light text-accent/10 absolute top-4 right-4"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    {item.icon}
                  </motion.div>
                  <motion.p
                    className="text-sm text-muted-foreground font-medium relative z-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  >
                    {item.label}
                  </motion.p>
                  <motion.p
                    className="text-foreground relative z-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    {item.text}
                  </motion.p>
                  <motion.div
                    className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${item.gradient} rounded-b-lg`}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who We Help Section */}
      <section id="about" className="relative py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <ParallaxText speed={-0.2}>
              <motion.h2
                className="text-3xl md:text-4xl tracking-tight text-foreground mb-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Кому мы помогаем
              </motion.h2>
            </ParallaxText>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Сопровождаем пациента на всех этапах: от первой консультации и подбора протеза до установки, настройки и обучения
            </motion.p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { title: 'После ампутации', desc: 'Помогаем подобрать первый протез и адаптироваться' },
              { title: 'Замена протеза', desc: 'Обновление на более современное решение' },
              { title: 'Первичный подбор', desc: 'Консультация и выбор оптимального протеза' },
              { title: 'Выезд на дом', desc: 'Консультация и замеры в комфортной обстановке' },
              { title: 'Электронный сертификат', desc: 'Оформление государственной поддержки' },
              { title: 'Восстановление', desc: 'Обучение и адаптация после установки' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="space-y-3"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -4 }}
              >
                <h3 className="text-lg text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How to Get Free Prosthesis */}
      <section id="process" className="relative py-32 bg-muted/50 overflow-hidden">
        {/* Animated Gradient Orb */}
        <motion.div
          className="absolute top-40 right-0 w-[500px] h-[500px] bg-gradient-to-br from-purple-400/30 via-pink-400/30 to-orange-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-400/30 via-cyan-400/30 to-teal-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <ParallaxText speed={0.2}>
              <h2 className="text-3xl md:text-4xl tracking-tight text-foreground mb-6">
                Как получить протез<br />за счёт государства
              </h2>
            </ParallaxText>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Помогаем разобраться в документах и пройти все этапы получения технического средства реабилитации
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Connecting Line */}
            <motion.div
              className="absolute left-[17px] top-8 bottom-8 w-1 bg-gradient-to-b from-blue-400 via-purple-500 to-pink-500 rounded-full hidden md:block shadow-lg"
              initial={{ scaleY: 0, opacity: 0 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />

            <motion.div
              className="space-y-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              transition={{ staggerChildren: 0.25 }}
            >
              {[
                { num: '01', title: 'Первичная консультация', desc: 'Оцениваем ситуацию и объясняем возможные варианты получения протеза', gradient: 'from-blue-500 to-cyan-500' },
                { num: '02', title: 'Подготовка документов', desc: 'Подсказываем какие документы необходимы для оформления ИПРА и сертификата', gradient: 'from-purple-500 to-pink-500' },
                { num: '03', title: 'Оформление ИПРА', desc: 'Помогаем с получением индивидуальной программы реабилитации или электронного сертификата', gradient: 'from-orange-500 to-red-500' },
                { num: '04', title: 'Подбор и изготовление', desc: 'Проводим осмотр, делаем замеры и подбираем оптимальное решение', gradient: 'from-green-500 to-teal-500' },
                { num: '05', title: 'Установка и адаптация', desc: 'Устанавливаем протез, настраиваем и обучаем правильному использованию', gradient: 'from-pink-500 to-rose-500' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="relative grid md:grid-cols-12 gap-8 items-start group"
                  variants={{
                    hidden: { opacity: 0, x: -50, rotateY: -10 },
                    visible: { opacity: 1, x: 0, rotateY: 0 }
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  whileHover={{ x: 10 }}
                >
                  {/* Number Circle */}
                  <div className="md:col-span-2 relative">
                    <motion.div
                      className="relative w-12 h-12 flex items-center justify-center"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${item.gradient} rounded-full opacity-90 shadow-lg`}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.15 }}
                      />
                      <motion.span
                        className="relative text-lg font-bold text-white"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
                      >
                        {item.num}
                      </motion.span>
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <motion.div
                    className="md:col-span-10 relative glass-card p-8 rounded-xl shadow-sm"
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-secondary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <div className="relative space-y-3">
                      <motion.h3
                        className="text-xl text-foreground"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                      >
                        {item.title}
                      </motion.h3>
                      <motion.p
                        className="text-muted-foreground leading-relaxed max-w-2xl"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
                      >
                        {item.desc}
                      </motion.p>
                      <motion.div
                        className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${item.gradient} rounded-b-xl`}
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.15 + 0.6, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Home Service Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <motion.div
              className="lg:col-span-5 space-y-8"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl tracking-tight text-foreground">Протезирование<br />на дому</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Если пациенту сложно приехать в центр, специалист приедет домой для консультации, осмотра и замеров
                </p>
              </div>

              <motion.div
                className="space-y-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.15, delayChildren: 0.3 }}
              >
                {[
                  { title: 'Консультация', desc: 'Осмотр и оценка ситуации в комфортной обстановке' },
                  { title: 'Замеры', desc: 'Снятие всех необходимых мерок для изготовления' },
                  { title: 'География', desc: 'Выезжаем по Краснодару и Краснодарскому краю' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="border-l-2 border-border pl-6 space-y-2"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 }
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <h4 className="text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="lg:col-span-7 relative"
              initial={{ opacity: 0, x: 40, rotateY: 10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.div
                className="relative overflow-hidden rounded-2xl group"
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              >
                {/* Image Overlay Gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-accent/30 via-transparent to-secondary/30 z-10 opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Animated Border */}
                <motion.div
                  className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={false}
                >
                  <motion.div
                    className="absolute inset-0 border-2 border-accent rounded-2xl"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      background: 'conic-gradient(from 0deg, transparent 0deg, var(--accent) 90deg, transparent 180deg)',
                      WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                      WebkitMaskComposite: 'xor',
                      maskComposite: 'exclude',
                      padding: '2px',
                    }}
                  />
                </motion.div>

                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1666886573531-48d2e3c2b684?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoZWFsdGhjYXJlJTIwZG9jdG9yJTIwcGF0aWVudCUyMGNvbnN1bHRhdGlvbiUyMHRydXN0fGVufDF8fHx8MTc3OTk4MTgxMnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Выездное обслуживание"
                  className="w-full h-[600px] object-cover"
                />

                {/* Corner Badge */}
                <FloatingElement delay={0.3}>
                  <motion.div
                    className="absolute bottom-6 right-6 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl shadow-xl p-4 z-30 border-2 border-white"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    whileHover={{ scale: 1.1, rotate: 3 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-white/90">Звоните</p>
                        <p className="text-sm font-bold text-white">Бесплатно</p>
                      </div>
                    </div>
                  </motion.div>
                </FloatingElement>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Types of Prostheses */}
      <section id="services" className="relative py-32 bg-muted/50 overflow-hidden">
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h2
              className="text-3xl md:text-4xl tracking-tight text-foreground mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Виды протезов
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Подбираем оптимальное решение в зависимости от образа жизни и медицинских показаний
            </motion.p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.15 }}
          >
            {[
              {
                title: 'Протез голени',
                desc: 'Для ампутации ниже колена',
                features: ['Легкая конструкция', 'Комфортная посадка', 'Повседневное использование'],
                color: 'from-blue-500/10 to-cyan-500/10'
              },
              {
                title: 'Протез бедра',
                desc: 'Для ампутации выше колена',
                features: ['Модульная система', 'Устойчивость', 'Надежная фиксация'],
                color: 'from-purple-500/10 to-pink-500/10'
              },
              {
                title: 'Бионический протез голени',
                desc: 'С микропроцессорным управлением',
                features: ['Электронное управление', 'Адаптация к рельефу', 'Естественная походка'],
                color: 'from-green-500/10 to-emerald-500/10'
              },
              {
                title: 'Бионический протез бедра',
                desc: 'Интеллектуальная система',
                features: ['Микропроцессорный модуль', 'Автоматическая адаптация', 'Максимальный комфорт'],
                color: 'from-orange-500/10 to-red-500/10'
              },
              {
                title: 'Лечебно-тренировочный',
                desc: 'Временное решение',
                features: ['Раннее восстановление', 'Подготовка к постоянному', 'Обучение ходьбе'],
                color: 'from-indigo-500/10 to-violet-500/10'
              },
              {
                title: 'Для активного образа жизни',
                desc: 'Спортивные решения',
                features: ['Для бега и спорта', 'Повышенная прочность', 'Динамика движения'],
                color: 'from-teal-500/10 to-cyan-500/10'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="group relative"
                variants={{
                  hidden: { opacity: 0, y: 50, rotateX: -20 },
                  visible: { opacity: 1, y: 0, rotateX: 0 }
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  className={`absolute -inset-2 bg-gradient-to-br ${item.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700`}
                  whileHover={{ scale: 1.05 }}
                />

                <motion.div
                  className="relative glass-card p-8 rounded-xl h-full"
                  whileHover={{
                    y: -12,
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  {/* Animated Corner */}
                  <motion.div
                    className="absolute top-0 right-0 w-16 h-16"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <motion.div
                      className={`absolute top-0 right-0 w-12 h-12 bg-gradient-to-br ${item.color.replace('/10', '/20')} rounded-bl-2xl rounded-tr-xl`}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2
                      }}
                    />
                  </motion.div>

                  <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  >
                    <div className="space-y-2">
                      <motion.h3
                        className="text-xl text-foreground"
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.title}
                      </motion.h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>

                    <motion.ul
                      className="space-y-3"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      transition={{ staggerChildren: 0.1, delayChildren: 0.3 + index * 0.1 }}
                    >
                      {item.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            visible: { opacity: 1, x: 0 }
                          }}
                          transition={{ duration: 0.4 }}
                        >
                          <motion.span
                            className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.4 + index * 0.1 + idx * 0.1 }}
                          />
                          {feature}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.div>

                  {/* Bottom Accent Line */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${item.color.replace('/10', '')} rounded-b-xl shadow-lg`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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

      {/* Patient Journey */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl tracking-tight text-foreground mb-6">Путь пациента</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Сопровождаем на всех этапах: от консультации до возвращения к полноценной жизни
            </p>
          </motion.div>

          <motion.div
            className="space-y-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.12 }}
          >
            {['Консультация', 'Документы', 'Подбор протеза', 'Изготовление', 'Установка', 'Обучение', 'Сопровождение'].map((step, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-8"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-light text-muted-foreground/40">0{index + 1}</span>
                </div>
                <div className="pt-2">
                  <h3 className="text-xl text-foreground">{step}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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

      {/* Reviews Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Decorative Quote Mark */}
        <motion.div
          className="absolute top-20 left-10 text-[200px] font-serif bg-gradient-to-br from-blue-400 to-teal-400 bg-clip-text text-transparent opacity-20 leading-none select-none"
          initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
          whileInView={{ opacity: 0.3, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          "
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl tracking-tight text-foreground mb-6">Отзывы</h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
          >
            {[
              {
                name: 'Александр М.',
                text: 'Помогли разобраться с документами и подобрать протез. Отдельно благодарю за спокойное объяснение каждого шага',
                rating: 5,
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                name: 'Елена К.',
                text: 'Было сложно ездить на консультации, поэтому выезд специалиста на дом очень помог. Всё прошло спокойно и понятно',
                rating: 5,
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                name: 'Владимир С.',
                text: 'После установки помогли с настройкой и обучением ходьбе. Стало понятнее, как адаптироваться к протезу',
                rating: 5,
                gradient: 'from-orange-500 to-red-500'
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                className="group relative"
                variants={{
                  hidden: { opacity: 0, y: 50, rotateX: -15 },
                  visible: { opacity: 1, y: 0, rotateX: 0 }
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-br from-accent/20 via-transparent to-secondary/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700"
                  whileHover={{ scale: 1.1 }}
                />

                <motion.div
                  className="relative glass-card p-8 rounded-xl h-full flex flex-col"
                  whileHover={{
                    y: -8,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                    scale: 1.02
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Stars Rating */}
                  <motion.div
                    className="flex gap-1 mb-6"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.1, delayChildren: 0.3 + index * 0.2 }}
                  >
                    {[...Array(review.rating)].map((_, i) => (
                      <motion.svg
                        key={i}
                        className="w-5 h-5 fill-current text-yellow-400"
                        viewBox="0 0 20 20"
                        variants={{
                          hidden: { opacity: 0, scale: 0, rotate: -180 },
                          visible: { opacity: 1, scale: 1, rotate: 0 }
                        }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        whileHover={{
                          scale: 1.3,
                          rotate: 360,
                          filter: "drop-shadow(0 0 4px rgb(250 204 21))",
                          transition: { duration: 0.4 }
                        }}
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </motion.svg>
                    ))}
                  </motion.div>

                  {/* Quote Icon */}
                  <motion.div
                    className="absolute top-6 right-6 text-4xl text-accent/10"
                    initial={{ opacity: 0, rotate: -45 }}
                    whileInView={{ opacity: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  >
                    "
                  </motion.div>

                  <motion.p
                    className="text-muted-foreground leading-relaxed mb-6 flex-grow relative z-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.2 }}
                  >
                    {review.text}
                  </motion.p>

                  <motion.div
                    className="flex items-center gap-3 relative z-10"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                  >
                    <motion.div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.gradient} flex items-center justify-center text-white font-bold shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {review.name.charAt(0)}
                    </motion.div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{review.name}</p>
                      <motion.p
                        className="text-xs text-muted-foreground"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                      >
                        Пациент
                      </motion.p>
                    </div>
                  </motion.div>

                  {/* Bottom Accent */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${review.gradient} rounded-b-xl shadow-lg`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.2, ease: "easeOut" }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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
      <section id="contacts" className="py-32 section-glow">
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

      {/* Footer */}
      <footer className="relative bg-muted/50 py-16 overflow-hidden border-t border-white/10">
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