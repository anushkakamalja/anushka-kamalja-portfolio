
import { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const smoothScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for fixed navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false); // Close mobile menu after navigation
  };
  
  const menuItems = [
    { title: 'Home', href: '#home' },
    { title: 'About', href: '#about' },
    { title: 'Skills', href: '#skills' },
    { title: 'Experience', href: '#experience' },
    { title: 'Projects', href: '#projects' },
    { title: 'Blog', href: '#blog' },
    { title: 'Publications', href: '#publications' },
    { title: 'Certifications', href: '#certifications' },
    { title: 'Contact', href: '#contact' },
  ];
  
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg py-2 border-b border-white/10' : 'bg-black/90 backdrop-blur-md py-4'
    }`}>
    
      <nav className="container flex items-center justify-between">
        <button onClick={() => smoothScrollToSection('home')} className="text-xl font-bold hover:scale-105 transition-transform duration-300 cursor-pointer">
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">AK</span>
        </button>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-8">
            {menuItems.map((item) => (
              <li key={item.title}>
                <button
                  onClick={() => smoothScrollToSection(item.href.substring(1))}
                  className="text-gray-200 hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 hover:bg-clip-text hover:text-transparent px-3 py-2 rounded-lg transition-all duration-300 font-medium cursor-pointer"
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center space-x-4 ml-6">
            <a
              href="https://docs.google.com/document/d/1HAjQIXugtEdcR0hw9XrVcXMPMdEUrPAlemFBw7uKpv4/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5 transition-all duration-300 font-medium"
            >
              <FileText size={18} />
              <span>Resume</span>
            </a>
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-all duration-300" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md shadow-xl border-t border-white/10 md:hidden">
            <ul className="flex flex-col py-4">
              {menuItems.map((item) => (
                <li key={item.title}>
                  <button
                    onClick={() => smoothScrollToSection(item.href.substring(1))}
                    className="block px-6 py-3 text-gray-200 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 hover:bg-clip-text transition-all duration-300 text-left"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
              <li className="px-6 py-3">
                <a
                  href="https://docs.google.com/document/d/1HAjQIXugtEdcR0hw9XrVcXMPMdEUrPAlemFBw7uKpv4/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium"
                  onClick={toggleMenu}
                >
                  <FileText size={18} />
                  <span>Resume</span>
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
