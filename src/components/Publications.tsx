import { ArrowUpRight } from 'lucide-react';

const Publications = () => {
  const publications = [
    {
      title: "Decision system for bone disease diagnosis using crisp rule set theory",
      url: "https://www.degruyter.com/document/doi/10.1515/9783110781663-006/html",
      description: "Rule-based approach to bone disease diagnosis aimed at improving accuracy and efficiency in clinical settings.",
      year: "2024",
      publisher: "De Gruyter",
      logo: "/lovable-uploads/publishers/degruyter.svg",
      keywords: [
        "Healthcare AI",
        "Clinical decision support",
        "Predictive analytics",
      ]
    },
    {
      title: "A comprehensive assessment of artificial intelligence applications for cancer diagnosis",
      url: "https://link.springer.com/article/10.1007/s10462-024-10783-6",
      description: "Systematic review of AI for cancer diagnosis across modalities, limits, and future directions.",
      year: "2024",
      publisher: "Springer",
      logo: "/lovable-uploads/publishers/springer.svg",
      keywords: [
        "Cancer diagnosis",
        "Medical imaging",
        "Deep learning",
      ]
    }
  ];

  return (
    <section id="publications" className="section-pad border-y border-mist/80 bg-white/40">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="section-label mb-3">Research</p>
          <h2 className="section-title">Publications</h2>
          <p className="section-lede">
            Peer-reviewed work on clinical decision systems and AI for cancer diagnosis.
          </p>
        </div>

        <div className="space-y-5">
          {publications.map((pub, index) => (
            <a
              key={index}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block surface p-6 md:p-7 hover:border-teal/40 transition-colors shadow-tint animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="flex items-start gap-4 md:gap-5">
                <div className="flex-shrink-0 w-[4.5rem] h-14 sm:w-28 sm:h-16 rounded-xl border border-mist bg-white flex items-center justify-center overflow-hidden px-2.5 py-2">
                  <img
                    src={pub.logo}
                    alt={`${pub.publisher} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <h3 className="font-display text-xl font-semibold text-ink group-hover:text-teal transition-colors max-w-3xl">
                      {pub.title}
                    </h3>
                    <span className="text-sm text-muted-foreground whitespace-nowrap tabular-nums">
                      {pub.publisher}, {pub.year}
                    </span>
                  </div>
                  <p className="text-[#4a5560] mb-4 max-w-3xl leading-relaxed">{pub.description}</p>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {pub.keywords.map((keyword) => (
                      <span key={keyword} className="tag">{keyword}</span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                    Read publication
                    <ArrowUpRight size={14} />
                  </span>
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
