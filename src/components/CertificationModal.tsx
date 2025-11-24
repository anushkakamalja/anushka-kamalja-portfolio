
import { X } from 'lucide-react';
import { useEffect } from 'react';

type CertificationModalProps = {
  certification: {
    title: string;
    organization: string;
    logo: string;
    date: string;
    skills: string[];
    url: string;
  } | null;
  onClose: () => void;
};

const CertificationModal = ({ certification, onClose }: CertificationModalProps) => {
  // Close modal when clicking outside or pressing escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  if (!certification) return null;

  const handleOutsideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleOutsideClick}
    >
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">
        <div className="sticky top-0 bg-white rounded-t-3xl p-6 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{certification.title}</h3>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-xl transition-all duration-300 hover:scale-110">
            <X size={20} className="text-slate-600" />
          </button>
        </div>
        
        <div className="p-8">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-4 flex items-center justify-center border border-blue-200">
              <img
                src={certification.logo}
                alt={certification.organization}
                className="w-12 h-12 object-contain"
              />
            </div>
            <div>
              <h4 className="font-bold text-xl text-slate-800">{certification.organization}</h4>
              {certification.date && <p className="text-slate-500 text-base font-medium mt-1">{certification.date}</p>}
            </div>
          </div>
          
          <div className="mb-8">
            <h4 className="font-bold text-xl mb-4 text-slate-800">Skills Covered</h4>
            <div className="flex flex-wrap gap-3">
              {certification.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full border border-blue-200 font-medium text-sm hover:shadow-md transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center">
            <a
              href={certification.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5 transition-all duration-300 font-semibold text-lg"
            >
              View Certification
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationModal;
