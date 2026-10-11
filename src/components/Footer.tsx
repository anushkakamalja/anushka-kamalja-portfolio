import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-mist bg-white/60">
      <div className="container py-10 md:py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">
              Anushka Kamalja
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Full-stack production systems · targeting data &amp; AI
            </p>
          </div>
          
          <div className="flex items-center gap-1">
            <a 
              href="https://github.com/anushkakamalja"
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-[#5a6570] hover:text-teal hover:bg-teal-soft transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href="https://www.linkedin.com/in/anushka-kamalja/"
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-[#5a6570] hover:text-teal hover:bg-teal-soft transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="mailto:anushkakamalj08@gmail.com"
              className="p-2.5 rounded-lg text-[#5a6570] hover:text-teal hover:bg-teal-soft transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-mist flex flex-col sm:flex-row justify-between gap-3 text-sm text-muted-foreground">
          <p>© {currentYear} Anushka Kamalja</p>
          <nav className="flex gap-5">
            <a href="#home" className="hover:text-teal transition-colors">Home</a>
            <a href="#projects" className="hover:text-teal transition-colors">Projects</a>
            <a href="#contact" className="hover:text-teal transition-colors">Contact</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
