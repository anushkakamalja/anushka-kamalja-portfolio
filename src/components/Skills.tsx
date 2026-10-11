const Skills = () => {
  const professionalSkills = {
    "Backend & systems": [
      "REST APIs & Node.js",
      "MongoDB aggregation & indexing",
      "Query & batch optimization",
      "Concurrency & idempotency",
      "Observability (CloudWatch)",
      "Production incident response",
    ],
    "Frontend & product": [
      "React & Redux",
      "React Native / Expo",
      "Form-heavy workflows",
      "Accessible UI",
      "PDF & document flows",
      "Multi-repo release tooling",
    ],
    "Data & AI": [
      "Python data pipelines",
      "Demand forecasting",
      "Azure ML workflows",
      "LangGraph / multi-agent apps",
      "Vertex AI & Gemini",
      "Analytics & dashboards",
    ],
    "Cloud & quality": [
      "AWS (S3, CloudWatch)",
      "Docker & CI/CD",
      "Jest unit/integration tests",
      "Git / GitHub reviews",
      "Linux / Unix",
      "Cursor AI & Claude Code",
    ],
  };
  
  const technologies = [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://www.python.org/" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", url: "https://www.typescriptlang.org/" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://en.wikipedia.org/wiki/SQL" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", url: "https://nodejs.org/" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", url: "https://expressjs.com/" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev/" },
    { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg", url: "https://redux.js.org/" },
    { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://reactnative.dev/" },
    { name: "Expo", icon: "https://cdn.simpleicons.org/expo/000020", url: "https://expo.dev/" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://www.mongodb.com/" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://www.mysql.com/" },
    { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", url: "https://aws.amazon.com/" },
    { name: "Azure ML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", url: "https://azure.microsoft.com/en-us/products/machine-learning" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", url: "https://www.docker.com/" },
    { name: "Jest", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg", url: "https://jestjs.io/" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", url: "https://github.com/" },
    { name: "Tableau", icon: "https://cdn.simpleicons.org/tableau/E97627", url: "https://www.tableau.com/" },
    { name: "Power BI", icon: "/lovable-uploads/0d5fdabe-1133-4787-be14-0ac6f6f2bdec.png", url: "https://powerbi.microsoft.com/" },
    { name: "Streamlit", icon: "https://cdn.simpleicons.org/streamlit/FF4B4B", url: "https://streamlit.io/" },
    { name: "LangGraph", icon: "https://cdn.simpleicons.org/langchain/1C3C3C", url: "https://www.langchain.com/langgraph" },
    { name: "Vertex AI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", url: "https://cloud.google.com/vertex-ai" },
    { name: "Gemini", icon: "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d473530027055243512cf.svg", url: "https://gemini.google.com/" },
    { name: "Cursor", icon: "/lovable-uploads/cursor.jpeg", url: "https://cursor.com/" },
    { name: "Claude Code", icon: "https://cdn.simpleicons.org/anthropic/D97757", url: "https://claude.ai/code" },
  ];
  
  return (
    <section id="skills" className="section-pad border-y border-mist/80 bg-white/40">
      <div className="container">
        <div className="max-w-2xl mb-10">
          <p className="section-label mb-3">Skills</p>
          <h2 className="section-title">What I use to ship</h2>
          <p className="section-lede">
            Full-stack production systems, applied ML, and the engineering practices that keep software reliable at scale.
          </p>
          <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-[#ddd6ec] bg-white/80 px-4 py-2.5 text-sm text-[#5a5568]">
            <span className="font-semibold text-teal">AI workflows:</span>
            <span>I build with AI using Cursor AI and Claude Code to ship faster without skipping reviews, tests, or production quality.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mb-16">
          {Object.entries(professionalSkills).map(([category, skills], categoryIndex) => (
            <div
              key={category}
              className="animate-fade-in-up"
              style={{ animationDelay: `${categoryIndex * 0.08}s` }}
            >
              <h3 className="font-display text-lg font-semibold text-ink mb-4 pb-2 border-b border-mist">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {skills.map((skill) => (
                  <li key={skill} className="text-sm text-[#4a5560] leading-snug">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <h3 className="font-display text-xl font-semibold text-ink mb-6">Tools & technologies</h3>
          <div className="flex flex-wrap gap-3">
            {technologies.map((tech, index) => (
              <a
                key={tech.name}
                href={tech.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-[#e2e7ec] bg-white px-3.5 py-2.5 text-sm font-medium text-ink hover:border-[#c4bce0] transition-colors duration-200 animate-fade-in-scale"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <img
                  src={tech.icon}
                  alt=""
                  className="w-5 h-5 object-contain shrink-0"
                  style={{ filter: 'none' }}
                />
                <span className="group-hover:text-ink">{tech.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
