
import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';

const Publications = () => {
  const publications = [
    {
      title: "Decision system for bone disease diagnosis using crisp rule set theory",
      url: "https://www.degruyter.com/document/doi/10.1515/9783110781663-006/html",
      description: "This research paper presents a novel approach to bone disease diagnosis using crisp rule set theory, improving diagnostic accuracy and efficiency in clinical settings.",
      year: "2024",
      publisher: "De Gruyter",
      icon: "https://publishingperspectives.com/wp-content/uploads/2023/01/De-Gruyter-logo-new-lined-ftw.jpg",
      keywords: [
        "AI in healthcare",
        "Medical image analysis",
        "Predictive analytics",
        "Deep learning applications",
        "Clinical decision support"
      ]
    },
    {
      title: "A comprehensive assessment of artificial intelligence applications for cancer diagnosis",
      url: "https://link.springer.com/article/10.1007/s10462-024-10783-6",
      description: "A systematic review of AI applications in cancer diagnosis, evaluating effectiveness, limitations, and future directions across various cancer types and diagnostic techniques.",
      year: "2024",
      publisher: "Springer",
      icon: "https://lebaneselibraryassociation.org/wp-content/uploads/2021/05/springer-logo_image-LLA-1.png",
      keywords: [
        "AI in cancer diagnosis",
        "Machine learning in oncology",
        "Deep learning for medical imaging",
        "Neural networks in healthcare",
        "Cancer detection technologies"
      ]
    }
  ];

  return (
    <section id="publications" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Research Publications</h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            My contributions to academic research and scientific literature.
          </p>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {publications.map((pub, index) => (
            <a
              key={index}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="bg-white p-6 border border-slate-200 rounded-2xl transition-all duration-500 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transform hover:-translate-y-1 animate-fade-in-up"
                   style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  <div className="hidden sm:block flex-shrink-0">
                    <div className="w-16 h-16 flex items-center justify-center">
                      <img src={pub.icon} alt={pub.publisher} className="w-full h-full object-contain" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-xl font-semibold">{pub.title}</h3>
                      <p className="text-gray-600 italic mb-2">
                        {pub.publisher}, {pub.year}
                      </p>
                    </div>
                    <p className="text-gray-700 mb-4">{pub.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {pub.keywords.map((keyword, idx) => (
                        <span key={idx} className="text-xs px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full border border-blue-200">
                          {keyword}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center text-blue-600 hover:text-blue-700 font-medium">
                      <span className="mr-2">Read publication</span>
                      <ExternalLink size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
