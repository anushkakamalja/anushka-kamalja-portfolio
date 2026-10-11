import { Github, Linkedin, Mail, FileText, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import AmbientShapes from './AmbientShapes';

const photoChips = [
  "Production pipelines",
  "Data systems",
  "AI workflows",
  "Full-stack SaaS",
  "Observability",
];

const chipPositions = [
  "absolute -left-6 top-6 sm:-left-8 sm:top-8",
  "absolute -right-4 top-10 sm:-right-6 sm:top-12",
  "absolute -left-8 top-1/2 -translate-y-1/2 sm:-left-12",
  "absolute -right-6 top-1/2 -translate-y-1/2 sm:-right-10",
  "absolute -left-4 bottom-14 sm:-left-6 sm:bottom-16",
  "absolute -right-2 bottom-8 sm:-right-4 sm:bottom-10",
  "absolute left-1/2 -translate-x-1/2 -top-3 sm:-top-4",
  "absolute left-1/2 -translate-x-1/2 -bottom-3 sm:-bottom-4",
];

type ActiveChip = {
  id: number;
  label: string;
  position: number;
  visible: boolean;
};

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [activeChips, setActiveChips] = useState<ActiveChip[]>([
    { id: 0, label: photoChips[0], position: 0, visible: true },
    { id: 1, label: photoChips[2], position: 5, visible: true },
  ]);

  const roles = ["Data Analyst", "Data Scientist", "Software Engineer"];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  useEffect(() => {
    let labelCursor = 1;
    const swapTimers: ReturnType<typeof setTimeout>[] = [];

    const pickPosition = (used: number[]) => {
      const available = chipPositions
        .map((_, i) => i)
        .filter((i) => !used.includes(i));
      const pool = available.length ? available : chipPositions.map((_, i) => i);
      return pool[Math.floor(Math.random() * pool.length)];
    };

    const cycleChip = (slot: number) => {
      setActiveChips((prev) =>
        prev.map((chip) => (chip.id === slot ? { ...chip, visible: false } : chip))
      );

      const t = setTimeout(() => {
        setActiveChips((prev) => {
          const otherPositions = prev
            .filter((c) => c.id !== slot)
            .map((c) => c.position);
          labelCursor = (labelCursor + 1) % photoChips.length;
          return prev.map((chip) =>
            chip.id === slot
              ? {
                  ...chip,
                  label: photoChips[labelCursor],
                  position: pickPosition(otherPositions),
                  visible: true,
                }
              : chip
          );
        });
      }, 320);
      swapTimers.push(t);
    };

    const intervalA = setInterval(() => cycleChip(0), 2600);
    let intervalB: ReturnType<typeof setInterval>;
    const armB = setTimeout(() => {
      intervalB = setInterval(() => cycleChip(1), 2900);
    }, 1300);

    return () => {
      clearInterval(intervalA);
      clearInterval(intervalB);
      clearTimeout(armB);
      swapTimers.forEach(clearTimeout);
    };
  }, []);

  const article = text && /^[aeiou]/i.test(text) ? 'an' : 'a';

  return (
    <section id="home" className="min-h-[100dvh] flex items-center section-pad relative overflow-hidden">
      <AmbientShapes variant="hero" />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ddd6ec] bg-white/70 backdrop-blur-sm px-3.5 py-1.5 mb-6 shadow-[0_4px_20px_rgba(123,111,175,0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
              <span className="text-xs font-medium text-[#5a5568] tracking-wide">
                Chicago, IL · looking to relocate to Seattle, WA
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-[4.5rem] font-semibold tracking-[-0.04em] mb-5 text-ink leading-[1.05]">
              Anushka
              <br className="hidden sm:block" />
              <span className="text-teal"> Kamalja</span>
            </h1>

            <h2 className="font-display text-xl sm:text-2xl md:text-[1.75rem] text-[#5a5568] mb-6 min-h-[2.5rem] font-medium tracking-tight">
              I am {article}{' '}
              <span className="text-teal border-r-2 border-teal/70 pr-1">
                {text}
              </span>
            </h2>
            
            <p className="text-base md:text-lg mb-9 text-[#5a5568] leading-relaxed max-w-[36rem]">
              I build full-stack production systems for a 1.5M+ user SaaS platform — and I&apos;m focused on data analytics and data science roles.
            </p>
            
            <div className="flex flex-wrap gap-3 mb-10">
              <a href="#projects" className="btn-primary">
                View my work
              </a>
              <a href="#contact" className="btn-secondary">
                Contact
              </a>
              <a
                href="https://docs.google.com/document/d/12Ppr4Iyz8lv6sU1SLtFKgibnxDfpPej-gtVUwpLhMdA/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FileText size={18} />
                Resume
              </a>
            </div>

            <div className="flex items-center gap-2">
              {[
                { href: "https://www.linkedin.com/in/anushka-kamalja/", label: "LinkedIn", icon: <Linkedin size={18} /> },
                { href: "https://github.com/anushkakamalja", label: "GitHub", icon: <Github size={18} /> },
                { href: "mailto:anushkakamalj08@gmail.com", label: "Email", icon: <Mail size={18} /> },
                { href: "https://public.tableau.com/app/profile/anushka.ramesh.kamalja/vizzes", label: "Tableau Public", icon: (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
                    <path d="M10.5 2h3v3h-3V2zm0 5h3v3h-3V7zm0 5h3v3h-3v-3zm0 5h3v3h-3v-3zM5 7h3v3H5V7zm0 5h3v3H5v-3zm11-5h3v3h-3V7zm0 5h3v3h-3v-3zM2.5 12h2v2h-2v-2zm17 0h2v2h-2v-2z" />
                  </svg>
                )},
                { href: "https://calendar.app.google/Q2WXWZDkzcHmQaPB6", label: "Schedule Meeting", icon: <Calendar size={18} /> },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="p-2.5 rounded-xl text-[#6b6680] hover:text-teal hover:bg-white/80 border border-transparent hover:border-[#ddd6ec] transition-all duration-200 hover:-translate-y-0.5"
                  aria-label={item.label}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-in-up" style={{ animationDelay: '0.12s' }}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#c4bce0]/50 via-transparent to-[#9f93c9]/30 blur-xl" aria-hidden />
              
              {activeChips.map((chip) => (
                <div
                  key={chip.id}
                  className={`${chipPositions[chip.position]} z-20 rounded-xl border border-[#ddd6ec] bg-white/95 backdrop-blur-sm px-3 py-2 shadow-tint text-xs font-semibold text-ink whitespace-nowrap transition-all duration-300 ${
                    chip.visible
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-90'
                  }`}
                >
                  {chip.label}
                </div>
              ))}

              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[22rem] md:h-[22rem] overflow-hidden rounded-[1.75rem] border-[3px] border-white shadow-[0_20px_50px_-20px_rgba(123,111,175,0.45)] bg-mist">
                <img
                  src="/lovable-uploads/52449439-80b8-4f87-80b7-cfb673526d3f.png"
                  alt="Anushka Kamalja"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
