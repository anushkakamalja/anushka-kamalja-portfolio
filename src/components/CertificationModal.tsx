import { X, ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';

type CertificationModalProps = {
  certification: {
    title: string;
    organization: string;
    logo: string;
    date?: string;
    skills: string[];
    url: string;
  } | null;
  onClose: () => void;
};

const CertificationModal = ({ certification, onClose }: CertificationModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  if (!certification) return null;

  return (
    <div
      className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-paper w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-mist shadow-tint animate-scale-in">
        <div className="sticky top-0 bg-paper/95 backdrop-blur-md px-6 py-4 border-b border-mist flex justify-between items-start gap-4">
          <h3 className="font-display text-xl font-semibold text-ink pr-2">{certification.title}</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-mist rounded-lg transition-colors flex-shrink-0"
            aria-label="Close"
          >
            <X size={20} className="text-[#4a5560]" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-mist/80 rounded-xl border border-mist p-3 flex items-center justify-center">
              <img
                src={certification.logo}
                alt=""
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <h4 className="font-semibold text-ink">{certification.organization}</h4>
              {certification.date && (
                <p className="text-sm text-muted-foreground mt-0.5 tabular-nums">{certification.date}</p>
              )}
            </div>
          </div>
          
          <div className="mb-6">
            <h4 className="font-display font-semibold text-ink mb-3">Skills covered</h4>
            <div className="flex flex-wrap gap-2">
              {certification.skills.map((skill) => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>
          
          {certification.url !== '#' && (
            <a
              href={certification.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View certification
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificationModal;
