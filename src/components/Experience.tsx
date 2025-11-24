
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Software Development Engineer",
      company: "Verveware",
      logo: "/lovable-uploads/verveware.jpeg",
      logoSize: "w-24 h-12", // Adjusted for wide logo
      period: "July 2025 – Present",
      url: "https://verveware.co/",
      location: "Chicago, Illinois, USA",
      description: [
        "Designed & maintained ELT pipelines replacing legacy manual workflows, enabling bulk ingestion and automated daily processing of millions of schedule records.",
        "Built monitoring & validation rules to detect drift & upstream failures, increasing pipeline reliability & reducing exceptions by 25%.",
        "Developed reconciliation logic to standardize, dedupe, and group schedules by client/location, improving billing accuracy by 30%.",
        "Automated downstream processes such as invoice generation, digital signatures, & client delivery, reducing turnaround time by 80%.",
        "Troubleshooted & resolved data quality issues across staging & production layers, building backfill & correction scripts to maintain accuracy.",
        "Used Git + AWS CodeCommit for version control, PR reviews, and basic CI/CD, improving deployment stability.",
        "Leveraged AI-assisted development (Cursor + Vibe Coding) to accelerate coding tasks by 85–90%.",
        "Partnered with product and operations to define business rules, lineage, and pipeline logic for client-facing workflows."
      ]
    },
    {
      title: "Applied Data Scientist (Capstone Project)",
      company: "Trimlite LLC",
      logo: "/lovable-uploads/40bf05c6-4c70-4b5f-ab65-ccbfd609e6df.png",
      logoSize: "w-16 h-16 scale-150", // Increased size with scaling
      period: "October 2024 - Present (6 months)",
      location: "United States",
      url: "https://trimlite.com/?srsltid=AfmBOooqJIgbFPkc3wTgAg30SNgYGWMcT1aE0n_T3z5bkeR4qQN7W1Hm",
      description: [
        "Led demand forecasting project using ARIMA, Prophet, and LSTM on 100k+ row supply chain dataset.",
        "Built Python pipeline for data cleaning, transformation, and feature engineering to support model development.",
        "Integrated Azure ML for scalable AI model experimentation and future deployment.",
        "Developed interactive dashboards using Power BI to visualize model performance and business impact.",
        "Conducted weekly meetings with stakeholders to align progress and adapt models to business needs.",]
    },
    {
      title: "Business Analyst",
      company: "University of Washington - Environmental Health & Safety (EH&S)",
      logo: "/lovable-uploads/6ccbf3c8-dc00-454f-82ad-b6cec948db15.png",
      logoSize: "w-16 h-16", // Customizable logo size
      period: "July 2024 - Present (9 months)",
      location: "Seattle, Washington, United States",
      url: "https://www.ehs.washington.edu/",
      description: [
        "Led migration of 5000+ records from legacy systems to Docfinity, reducing retrieval time by 50%.",
        "Designed and implemented ETL pipelines for seamless data migration, improving query performance.",
        "Developed Python-based workflows to extract and integrate metadata from 6+ university departments.",
        "Built SQL-based data models for document classification, enhancing search efficiency.",
        "Automated data validation scripts to ensure compliance with university data retention policies.",
        "Provided training on Docfinity system usage, increasing adoption and improving records management."
      ]
    },
    {
      title: "Data Analyst",
      company: "UW Foster School of Business",
      logo: "/lovable-uploads/3b5f9302-ec08-4785-a37c-84182babde4a.png",
      logoSize: "w-16 h-16", // Customizable logo size
      period: "June 2024 - September 2024 (4 months)",
      location: "Seattle, Washington, United States",
      url: "https://foster.uw.edu/",
      description: [
        "Optimized student admissions strategy through data analytics, increasing conversion rates by 40%.",
        "Designed and implemented Python ETL pipelines using Beautiful Soup to extract ranking data from 150+ university websites.",
        "Developed Tableau dashboards to visualize GRE/GMASS data, analyzing demographics, age distribution, and geographic trends.",
        "Crafted SQL queries to analyze 10,000+ student records, identifying program interests and engagement metrics.",
        "Evaluated Google Ads performance using Google Analytics metrics (CTR, website visits) to optimize marketing campaigns.",
        "Developed Google Looker Studio dashboards to monitor KPIs, empowering the marketing team to make data-driven decisions."
      ]
    },
    {
      title: "Graduate Teaching Assistant: Reader/Grader",
      company: "University of Washington Information School",
      logo: "/lovable-uploads/01589783-f9d8-4a38-95d2-a7ab7feb2101.png",
      logoSize: "w-20 h-16 scale-125", // Adjusted size with scaling
      logoPadding: "p-1", // Added padding to ensure logo stays within container
      period: "June 2024 - August 2024 (3 months)",
      location: "Seattle, Washington, United States",
      url: "https://ischool.uw.edu/",
      description: [
        "Efficiently graded assignments for IMT 543 Relational Database Systems course",
        "Supported student learning through SQL exercises covering topics from basic commands to advanced concepts",
        "Evaluated student projects involving the entire database development lifecycle",
        "Assisted students in resolving errors and clarifying doubts about database concepts"
      ]
    },
    {
      title: "Data Analyst Intern",
      company: "Ciora Solutions | Salesforce Partner",
      logo: "/lovable-uploads/6a0f34e6-f18f-4dde-a756-d1f74c1206e9.png",
      logoSize: "w-16 h-16", // Customizable logo size
      period: "November 2022 - August 2023 (10 months)",
      location: "Michigan, United States",
      url: "https://ciora.com/",
      description: [
        "Conducted data cleaning and transformation on HR datasets, ensuring accuracy for workforce analytics.",
        "Assisted in employee records management and HR reporting.",
        "Supported HR data entry and compliance tracking for workforce planning."
      ]
    },
    {
      title: "Software Developer Intern",
      company: "TechCiti Software Consulting Private Limited",
      logo: "/lovable-uploads/cc6c8a13-0b73-4c39-b7c0-c421e1a70bf8.png",
      logoSize: "w-16 h-16", // Customizable logo size
      period: "July 2021 - September 2021 (3 months)",
      location: "Bengaluru, Karnataka, India",
      url: "http://www.techcitisoftware.in/",
      description: [
        "Built a MERN-based placement platform for 500+ students, automating job applications and improving efficiency.",
        "Developed a Random Forest recommendation engine, boosting student-job match accuracy by 25% and increasing placements.",
        "Implemented role-based access control (RBAC), enhancing security and reducing job processing time by 20%.",
        "Optimized backend data pipelines and queries, ensuring efficient student-job matching and seamless ML model integration."
      ]
    }
  ];

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-5xl">My Experience</h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            My professional journey and work experience.
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline center line with enhanced styling */}
          <div className="absolute left-16 md:left-32 h-full w-2 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 rounded-full shadow-lg"></div>
          <div className="absolute left-16 md:left-32 h-full w-1 bg-gradient-to-b from-blue-400/50 to-purple-400/50 rounded-full animate-pulse"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="block"
              >
                <div className="relative flex flex-row">
                  {/* Timeline bullet point with enhanced design */}
                  <div className="absolute left-16 md:left-32 top-8 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 z-10 shadow-xl border-4 border-white group-hover:scale-110 transition-all duration-300">
                    <div className="absolute inset-1 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 animate-pulse"></div>
                  </div>

                  {/* Content */}
                  <div className="ml-24 md:ml-48 w-full pr-4">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-100/60 transition-all duration-700 h-full transform hover:-translate-y-2 hover:rotate-1 animate-fade-in-up relative overflow-hidden group" style={{ animationDelay: `${index * 0.15}s` }}>
                      {/* Subtle background pattern */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50/30 to-purple-50/30 rounded-full -translate-y-16 translate-x-16"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-50/20 to-blue-50/20 rounded-full translate-y-12 -translate-x-12"></div>
                      <div className="flex flex-col md:flex-row gap-6 relative z-10">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center flex-shrink-0">
                              <Briefcase size={20} className="text-blue-600" />
                            </div>
                            <div>
                              <h3 className="text-xl md:text-2xl font-bold mb-1 text-slate-800 group-hover:text-blue-700 transition-colors duration-300">{exp.title}</h3>
                              <a
                                href={exp.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-600 font-semibold text-lg hover:text-blue-600 hover:underline inline-block transition-all duration-300"
                              >
                                {exp.company}
                              </a>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4 mb-6">
                            <div className="flex items-center text-slate-500 text-sm bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                              <Calendar size={14} className="mr-2 text-blue-500" />
                              <span className="font-medium">{exp.period}</span>
                            </div>

                            <div className="flex items-center text-slate-500 text-sm bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                              <MapPin size={14} className="mr-2 text-green-500" />
                              <span className="font-medium">{exp.location}</span>
                            </div>
                          </div>

                          <ul className="space-y-2">
                            {exp.description.map((item, i) => (
                              <li key={i} className="flex items-start gap-3">
                                {i === 0 ? (
                                  <>
                                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-blue-500"></div>
                                    <span className="text-slate-700 leading-relaxed italic font-medium">{item}</span>
                                  </>
                                ) : (
                                  <>
                                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-slate-400"></div>
                                    <span className="text-slate-700 leading-relaxed">{item}</span>
                                  </>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex-shrink-0 flex items-center justify-center md:ml-6">
                          <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                            <a
                              href={exp.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="relative w-20 h-20 bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 cursor-pointer transform hover:scale-105 flex items-center justify-center overflow-hidden"
                            >
                              <img
                                src={exp.logo}
                                alt={exp.company}
                                className={`object-contain transition-all duration-300 group-hover:brightness-110 max-w-16 max-h-16 ${exp.logoSize ? exp.logoSize.replace('w-', 'max-w-').replace('h-', 'max-h-') : ""}`}
                              />
                              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50/0 to-purple-50/0 group-hover:from-blue-50/20 group-hover:to-purple-50/20 transition-all duration-300"></div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
