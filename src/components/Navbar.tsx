import { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import Logo from './Logo';

const menuItems = [
  { title: 'Home', href: '#home' },
  { title: 'About', href: '#about' },
  { title: 'Skills', href: '#skills' },
  { title: 'Experience', href: '#experience' },
  { title: 'Projects', href: '#projects' },
  { title: 'Writing', href: '#blog' },
  { title: 'Publications', href: '#publications' },
  { title: 'Certifications', href: '#certifications' },
  { title: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const sections = menuItems.map((item) => item.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY + 120 >= el.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const smoothScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };
  
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-paper/90 backdrop-blur-md border-b border-mist py-2.5 shadow-[0_8px_30px_-18px_rgba(20,24,32,0.25)]'
        : 'bg-transparent py-4'
    }`}>
      <nav className="container flex items-center justify-between">
        <button
          onClick={() => smoothScrollToSection('home')}
          className="rounded-xl transition-opacity hover:opacity-80"
          aria-label="Home"
        >
          <Logo withWordmark />
        </button>
        
        <div className="hidden lg:flex items-center gap-1">
          <ul className="flex items-center gap-0.5">
            {menuItems.map((item) => {
              const id = item.href.substring(1);
              const isActive = activeSection === id;
              return (
                <li key={item.title}>
                  <button
                    onClick={() => smoothScrollToSection(id)}
                    className={`px-2.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'text-teal bg-teal-soft'
                        : 'text-[#4a5560] hover:text-ink hover:bg-mist/60'
                    }`}
                  >
                    {item.title}
                  </button>
                </li>
              );
            })}
          </ul>
          
          <a
            href="https://docs.google.com/document/d/12Ppr4Iyz8lv6sU1SLtFKgibnxDfpPej-gtVUwpLhMdA/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 btn-primary py-2 px-4 text-sm"
          >
            <FileText size={16} />
            Resume
          </a>
        </div>
        
        <button
          className="lg:hidden p-2 text-ink hover:bg-mist rounded-lg transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-paper/95 backdrop-blur-md border-b border-mist lg:hidden shadow-tint">
            <ul className="flex flex-col py-3">
              {menuItems.map((item) => (
                <li key={item.title}>
                  <button
                    onClick={() => smoothScrollToSection(item.href.substring(1))}
                    className="block w-full text-left px-6 py-3 text-[#4a5560] hover:text-teal hover:bg-teal-soft/50 transition-colors"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
              <li className="px-6 py-3">
                <a
                  href="https://docs.google.com/document/d/12Ppr4Iyz8lv6sU1SLtFKgibnxDfpPej-gtVUwpLhMdA/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                  onClick={toggleMenu}
                >
                  <FileText size={16} />
                  Resume
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
