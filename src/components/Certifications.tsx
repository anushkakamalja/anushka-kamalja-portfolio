import { useState } from 'react';
import CertificationModal from './CertificationModal';

type Certification = {
  title: string;
  organization: string;
  logo: string;
  date?: string;
  skills: string[];
  url: string;
};

const Certifications = () => {
  const [selectedCertification, setSelectedCertification] = useState<Certification | null>(null);
  
  const certifications: Certification[] = [
    {
      title: "Looker Studio for Beginners",
      organization: "LinkedIn",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
      date: "June 2024",
      skills: ["Google Data Studio"],
      url: "https://www.linkedin.com/learning/certificates/55edb7ad5bc9aa1a51df18200d9e1fd32f1fb93c1fa019dd9969d0422c955c19"
    },
    {
      title: "Google Data Analytics",
      organization: "Coursera",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
      date: "May 2023",
      skills: ["SQL", "Spreadsheets", "Analytical Skills", "Problem Solving"],
      url: "https://coursera.org/share/f9ef08adc23103792dcdc7c746ae045f"
    },
    {
      title: "30 Days of Google Cloud",
      organization: "Qwiklabs",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
      date: "October 2020",
      skills: ["Google Cloud", "Data Analytics"],
      url: "https://google.qwiklabs.com/public_profiles/1fb12462-b37d-4718-9ba4-164d4af2b17a"
    },
    {
      title: "Salesforce Administrator Bootcamp",
      organization: "Salesforce",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg",
      skills: ["Salesforce Administration"],
      url: "https://www.salesforce.com/dreamforce/training-and-certifications/"
    }
  ];
  
  return (
    <section id="certifications" className="section-pad">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="section-label mb-3">Credentials</p>
          <h2 className="section-title">Certifications</h2>
          <p className="section-lede">
            Formal coursework that backs analytics and cloud foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, index) => (
            <button
              key={index}
              type="button"
              className="text-left surface p-5 hover:border-teal/40 transition-colors shadow-tint animate-fade-in-up"
              style={{ animationDelay: `${index * 0.06}s` }}
              onClick={() => setSelectedCertification(cert)}
            >
              <div className="w-10 h-10 rounded-lg bg-mist/80 border border-mist flex items-center justify-center mb-4">
                <img
                  src={cert.logo}
                  alt=""
                  className="w-6 h-6 object-contain"
                />
              </div>

              <h3 className="font-display text-base font-semibold text-ink mb-1 leading-snug">{cert.title}</h3>
              <p className="text-sm text-muted-foreground mb-1">{cert.organization}</p>
              {cert.date && <p className="text-xs text-muted-foreground mb-3 tabular-nums">{cert.date}</p>}

              <div className="flex flex-wrap gap-1.5 mt-2">
                {cert.skills.slice(0, 2).map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
                {cert.skills.length > 2 && (
                  <span className="tag">+{cert.skills.length - 2}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {selectedCertification && (
        <CertificationModal
          certification={selectedCertification}
          onClose={() => setSelectedCertification(null)}
        />
      )}
    </section>
  );
};

export default Certifications;
