
import { X } from 'lucide-react';
import { useEffect } from 'react';

type ProjectModalProps = {
  project: {
    title: string;
    description: string;
    image: string;
    imageStyle?: string;
    tags: string[];
    url: string;
    features?: string[];
  } | null;
  onClose: () => void;
};

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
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

  if (!project) return null;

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
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">
        <div className="sticky top-0 bg-white rounded-t-3xl p-6 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{project.title}</h3>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-xl transition-all duration-300 hover:scale-110">
            <X size={20} className="text-slate-600" />
          </button>
        </div>
        
        <div className="p-8">
          <div className="h-80 overflow-hidden mb-8 flex items-center justify-center rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100">
            <img
              src={project.image}
              alt={project.title}
              className={`${project.imageStyle || "w-full h-full object-cover"} rounded-2xl shadow-lg`}
            />
          </div>

          <div className="mb-8">
            <p className="text-slate-700 text-lg leading-relaxed">{project.description}</p>
          </div>
          
          {project.features && project.features.length > 0 && (
            <div className="mb-8">
              <h4 className="font-bold text-xl mb-4 text-slate-800">Key Features</h4>
              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                    <span className="text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: feature }} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="mb-8">
            <h4 className="font-bold text-xl mb-4 text-slate-800">Technologies</h4>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full border border-blue-200 font-medium text-sm hover:shadow-md transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5 transition-all duration-300 font-semibold text-lg"
            >
              View Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
