import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Software Development Engineer",
      company: "Verveware",
      logo: "/lovable-uploads/verveware.jpeg",
      period: "July 2025 – Present",
      url: "https://verveware.co/",
      location: "Chicago, Illinois, USA",
      description: [
        "Engineer ETL and data workflows across client, caregiver, and scheduling data on a 1.5M+ user homecare SaaS platform, improving operational efficiency by 30%.",
        "Build interactive dashboards on admin tickets and ops metrics, surfacing high-priority issues and helping cut tickets by 60% platform-wide.",
        "Apply time-series forecasting to client demand trends to support resource planning and scheduling decisions.",
        "Validate and reconcile cross-module datasets for billing and compliance, improving data accuracy by 30%.",
        "Push filtering, pagination, and running totals into MongoDB aggregation pipelines so analytics reads stay accurate at scale instead of loading full collections in app code.",
        "Standardize logging and monitoring pipelines (CloudWatch) across backend services, cutting compute waste by 35% and making data quality issues easier to catch.",
        "Develop PR analytics dashboards and AI-assisted review workflows that reduced time-to-production by 40%.",
        "Ship production features across 6 codebases (APIs, React, data paths) with Jest coverage and on-call incident response so data-backed product flows stay reliable."
      ]
    },
    {
      title: "AI-Based ML Engineer",
      company: "Trimlite",
      logo: "/lovable-uploads/40bf05c6-4c70-4b5f-ab65-ccbfd609e6df.png",
      period: "November 2024 – June 2025",
      location: "Remote, USA",
      url: "https://trimlite.com/",
      description: [
        "Improved supply-chain demand forecasting accuracy by 70% across 100K+ records with automated Python data pipelines.",
        "Deployed ML training and inference workflows on Azure ML.",
        "Integrated ML prediction microservices with customer-facing applications.",
        "Ran stress, regression, and integration test suites to improve system reliability."
      ]
    },
    {
      title: "Graduate Teaching Assistant — Full-Stack & AI-Integrated Web Apps",
      company: "UW GIX",
      logo: "/lovable-uploads/01589783-f9d8-4a38-95d2-a7ab7feb2101.png",
      period: "January 2025 – June 2025",
      location: "Bellevue, Washington, USA",
      url: "https://gix.uw.edu/",
      description: [
        "Mentored 50+ students on full-stack web architecture, system scalability, and Git version control.",
        "Supported integrating AI and data science components into Streamlit and Python applications."
      ]
    },
    {
      title: "Business Analyst",
      company: "University of Washington - Environmental Health & Safety (EH&S)",
      logo: "/lovable-uploads/uw-logo.png",
      period: "July 2024 – June 2025",
      location: "Seattle, Washington, United States",
      url: "https://www.ehs.washington.edu/",
      description: [
        "Led migration of 5000+ records from legacy systems to Docfinity, reducing retrieval time by 50%.",
        "Designed and implemented ETL pipelines for data migration and query performance.",
        "Developed Python workflows to extract and integrate metadata from 6+ university departments.",
        "Built SQL data models for document classification and automated validation for retention policies."
      ]
    },
    {
      title: "Data Analyst",
      company: "UW Foster School of Business",
      logo: "/lovable-uploads/3b5f9302-ec08-4785-a37c-84182babde4a.png",
      period: "June 2024 – September 2024",
      location: "Seattle, Washington, United States",
      url: "https://foster.uw.edu/",
      description: [
        "Optimized student admissions strategy through data analytics, increasing conversion rates by 40%.",
        "Built Python ETL pipelines to extract ranking data from 150+ university websites.",
        "Developed Tableau and Looker Studio dashboards for GRE/GMASS and marketing KPIs.",
        "Analyzed 10,000+ student records with SQL to identify program interests and engagement."
      ]
    },
    {
      title: "Data Analyst Intern",
      company: "Ciora Solutions | Salesforce Partner",
      logo: "/lovable-uploads/6a0f34e6-f18f-4dde-a756-d1f74c1206e9.png",
      period: "November 2022 – August 2023",
      location: "Michigan, United States",
      url: "https://ciora.com/",
      description: [
        "Conducted data cleaning and transformation on HR datasets for workforce analytics.",
        "Assisted in employee records management and HR reporting.",
        "Supported HR data entry and compliance tracking for workforce planning."
      ]
    },
    {
      title: "Software Developer Intern",
      company: "TechCiti Software Consulting Private Limited",
      logo: "/lovable-uploads/cc6c8a13-0b73-4c39-b7c0-c421e1a70bf8.png",
      period: "July 2021 – September 2021",
      location: "Bengaluru, Karnataka, India",
      url: "http://www.techcitisoftware.in/",
      description: [
        "Built a MERN-based placement platform for 500+ students, automating job applications.",
        "Developed a Random Forest recommendation engine, boosting student-job match accuracy by 25%.",
        "Implemented role-based access control (RBAC), reducing job processing time by 20%."
      ]
    }
  ];

  return (
    <section id="experience" className="section-pad">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <p className="section-label mb-3">Experience</p>
          <h2 className="section-title">Where I&apos;ve shipped work</h2>
          <p className="section-lede">
            Full-stack production at Verveware, AI/ML systems at Trimlite, plus analytics and teaching across UW.
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px bg-mist" aria-hidden />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <article
                key={`${exp.company}-${exp.title}`}
                className="relative pl-10 md:pl-12 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="absolute left-0 top-2 w-[23px] h-[23px] md:w-[31px] md:h-[31px] flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal ring-4 ring-paper" />
                </div>

                <div className="surface p-6 md:p-8 shadow-tint hover:border-teal/30 transition-colors duration-300">
                  <div className="flex flex-row items-start gap-4 md:gap-6 mb-5">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl md:text-2xl font-semibold text-ink mb-2">
                        {exp.title}
                      </h3>
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-teal font-medium hover:underline underline-offset-4"
                      >
                        {exp.company}
                        <ExternalLink size={14} className="opacity-70" aria-hidden />
                        <span className="sr-only">(opens in new tab)</span>
                      </a>

                      <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={14} className="text-teal" />
                          <span className="font-medium tabular-nums">{exp.period}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} className="text-teal" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl border border-mist bg-white flex items-center justify-center overflow-hidden p-2.5 hover:border-teal transition-colors"
                    >
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="w-full h-full object-contain"
                      />
                    </a>
                  </div>

                  <ul className="w-full space-y-2.5">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-[#4a5560] leading-relaxed text-[0.95rem]">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
                        <span className={`min-w-0 flex-1 ${i === 0 ? "font-medium text-ink" : ""}`}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
