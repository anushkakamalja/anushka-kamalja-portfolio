
import React from 'react';

const Skills = () => {
  const professionalSkills = {
    "Data & Analytics": [
      { name: "Data Analysis", link: "https://en.wikipedia.org/wiki/Data_analysis" },
      { name: "Data Science", link: "https://en.wikipedia.org/wiki/Data_science" },
      { name: "Business Intelligence", link: "https://en.wikipedia.org/wiki/Business_intelligence" },
      { name: "ETL & Data Pipelines", link: "https://en.wikipedia.org/wiki/Extract,_transform,_load" },
      { name: "Dashboard Development", link: "https://en.wikipedia.org/wiki/Dashboard_(business)" },
      { name: "Cloud Data Warehousing", link: "https://en.wikipedia.org/wiki/Data_warehouse" },
      { name: "Query Optimization", link: "https://en.wikipedia.org/wiki/Query_optimization" },
    ],
    "AI & Machine Learning": [
      { name: "AI-driven Solutions", link: "https://en.wikipedia.org/wiki/Artificial_intelligence" },
      { name: "Machine Learning", link: "https://en.wikipedia.org/wiki/Machine_learning" },
      { name: "Deep Learning", link: "https://en.wikipedia.org/wiki/Deep_learning" },
      { name: "NLP", link: "https://en.wikipedia.org/wiki/Natural_language_processing" },
      { name: "Large Language Models", link: "https://en.wikipedia.org/wiki/Large_language_model" },
      { name: "Neural Networks", link: "https://en.wikipedia.org/wiki/Neural_network" },
    ],
    "SDE Skills": [
      { name: "AI & Automation", link: "https://en.wikipedia.org/wiki/Artificial_intelligence" },
      { name: "Prompt Engineering", link: "https://en.wikipedia.org/wiki/Prompt_engineering" },
      { name: "Cloud & DevOps", link: "https://en.wikipedia.org/wiki/DevOps" },
      { name: "Serverless Architecture", link: "https://en.wikipedia.org/wiki/Serverless_computing" },
      { name: "CI/CD", link: "https://en.wikipedia.org/wiki/CI/CD" },
      { name: "REST APIs", link: "https://en.wikipedia.org/wiki/REST" },
      { name: "Microservices", link: "https://en.wikipedia.org/wiki/Microservices" },
    ],
    "Statistics & Modeling": [
      { name: "Statistical Modeling", link: "https://en.wikipedia.org/wiki/Statistical_model" },
      { name: "Predictive Analytics", link: "https://en.wikipedia.org/wiki/Predictive_analytics" },
      { name: "A/B Testing", link: "https://en.wikipedia.org/wiki/A/B_testing" },
      { name: "Predictive Modeling", link: "https://en.wikipedia.org/wiki/Predictive_modelling" },
      { name: "Data Mining", link: "https://en.wikipedia.org/wiki/Data_mining" },
      { name: "Feature Engineering", link: "https://en.wikipedia.org/wiki/Feature_engineering" },
      { name: "Model Optimization", link: "https://en.wikipedia.org/wiki/Hyperparameter_optimization" },
    ]
  };
  
  const technologies = [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://www.python.org/" },
    { name: "JavaScript (Node.js, React)", icon: "/lovable-uploads/js.png", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    {
      name: "SQL",
      icon: "https://gimgs2.nohat.cc/thumb/f/640/sql-logo-illustration-microsoft-azure-sql-database-microsoft-sql-server-database-blue-text-logo-png--compngwingzoupl.jpg",
      url: "https://www.mysql.com/"
    },
    { name: "R", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg", url: "https://www.r-project.org/" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", url: "https://git-scm.com/" },
    {
      name: "PySpark",
      icon: "https://codeinterview.io/landing-assets/img/lang-logos/pyspark-lang.png",
      url: "https://spark.apache.org/docs/latest/api/python/"
    },
    {
      name: "Docker",
      icon: "https://www.docker.com/wp-content/uploads/2022/03/vertical-logo-monochromatic.png",
      url: "https://www.docker.com/"
    },
    { name: "Cursor (AI Dev)", icon: "/lovable-uploads/cursor.jpeg", url: "https://cursor.sh/" },
    {
      name: "Tableau",
      icon: "https://b-new.be/wp-content/uploads/2020/07/TB.png",
      url: "https://www.tableau.com/"
    },
    {
      name: "Power BI",
      icon: "/lovable-uploads/0d5fdabe-1133-4787-be14-0ac6f6f2bdec.png",
      url: "https://powerbi.microsoft.com/"
    },
    {
      name: "Looker Studio",
      icon: "https://images.seeklogo.com/logo-png/39/1/google-looker-logo-png_seeklogo-394597.png",
      url: "https://looker.com/"
    },
    { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg", url: "https://www.tensorflow.org/" },
    { name: "Hugging Face", icon: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg", url: "https://huggingface.co/" },
    {
      name: "Excel",
      icon: "https://images.seeklogo.com/logo-png/26/1/excel-logo-png_seeklogo-266583.png",
      url: "https://www.microsoft.com/en-us/microsoft-365/excel"
    },
    { name: "Google Analytics 4", icon: "https://www.gstatic.com/analytics-suite/header/suite/v2/ic_analytics.svg", url: "https://analytics.google.com/" },
    { name: "Snowflake", icon: "https://www.vectorlogo.zone/logos/snowflake/snowflake-icon.svg", url: "https://www.snowflake.com/" },
    {
      name: "AWS",
      icon: "https://www.logo.wine/a/logo/Amazon_Web_Services/Amazon_Web_Services-Logo.wine.svg",
      url: "https://aws.amazon.com/"
    },
    { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", url: "https://azure.microsoft.com/" },
    { name: "GCP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", url: "https://cloud.google.com/" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://www.mongodb.com/" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://www.mysql.com/" },
  ];
  
  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Skills</h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Here are my professional skills and the technologies I work with.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {/* Professional Skills */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 text-center bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">Professional Skills</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {Object.entries(professionalSkills).map(([category, skills], categoryIndex) => (
                <div
                  key={category}
                  className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-500 h-full transform hover:-translate-y-1 animate-fade-in-up"
                  style={{ animationDelay: `${categoryIndex * 0.1}s` }}
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm sm:text-lg">
                      {categoryIndex + 1}
                    </div>
                    <h4 className="font-bold text-base sm:text-lg text-slate-800 group-hover:text-blue-700 transition-colors duration-300">{category}</h4>
                  </div>
                  <div className="flex flex-col gap-4">
                    {skills.map((skill, idx) => (
                      <a
                        key={idx}
                        href={skill.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-3 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-xl text-left hover:from-blue-50 hover:to-purple-50 hover:border-blue-300 hover:shadow-md transition-all duration-300 text-sm font-medium hover:scale-[1.02] cursor-pointer group/item"
                      >
                        <span className="truncate w-full text-slate-700 group-hover/item:text-blue-700 transition-colors duration-300 flex items-center">
                          {skill.name}
                          <svg className="w-4 h-4 ml-2 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 text-center bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">Tools & Technologies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
              {technologies.map((tech, index) => (
                <a
                  key={index}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col items-center p-4 sm:p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-500 h-full transform hover:-translate-y-1 hover:scale-105 animate-fade-in-scale"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mb-3 sm:mb-4 relative flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl group-hover:from-blue-50 group-hover:to-purple-50 transition-all duration-300">
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-8 h-8 sm:w-12 sm:h-12 object-contain transition-all duration-300 group-hover:scale-110 filter group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 text-center group-hover:text-blue-700 transition-colors duration-300 leading-tight px-1">{tech.name}</span>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
