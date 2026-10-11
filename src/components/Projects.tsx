import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectModal, { type WalkthroughStep } from './ProjectModal';
import AmbientShapes from './AmbientShapes';

type Project = {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  imageStyle?: string;
  tags: string[];
  url: string;
  features: string[];
  roleContext?: string;
  problem?: string;
  approach?: string;
  outcome?: string;
  featured?: boolean;
  walkthrough?: WalkthroughStep[];
};

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const projects: Project[] = [
    {
      id: 13,
      title: "Enterprise Tablet Check-In Kiosk",
      description:
        "Secure, hardware-agnostic check-in kiosk for off-site care locations—office staff punch in/out of admin shifts and track time off with strict RBAC and backend API integration.",
      roleContext: "Project Manager & Backend Developer | Verveware × UW Capstone",
      problem:
        "Off-site locations needed a dedicated time clock for admin shifts, with secure device setup and audit-ready clock-in/out photos.",
      approach:
        "Led as PM and Backend SDE across web, mobile, and tablet. Built registration passcodes + device lifecycle APIs, PIN auth with admin override, and camera-gated punch verification.",
      outcome:
        "Shipped a production kiosk: admin provisioning, employee select + PIN, clock in/out with photo capture, and location-aware terminals.",
      category: "webdev",
      featured: true,
      image: "/lovable-uploads/kiosk/admin-login.png",
      imageStyle: "w-full h-full object-contain bg-white",
      tags: ["React Native", "Node.js", "Express", "JWT", "REST APIs", "MongoDB"],
      url: "https://documentation.vervecare.io/docs/admin-shifts/kiosk-setup",
      features: [
        "<strong>Device provisioning</strong> – 6-digit registration passcodes, location profiles, and Draft → Active device lifecycle with remote deactivation.",
        "<strong>PIN + RBAC</strong> – Employee PIN auth with admin setup/override for dedicated workplace clocks.",
        "<strong>Audit photos</strong> – Camera permission required so every punch captures a verification photo.",
        "<strong>Shift workflow</strong> – Select employee, clock in/out, scheduled vs actual hours, and shift notes."
      ],
      walkthrough: [
        {
          label: "Admin setup",
          caption: "Admin logs in first to provision the device as a dedicated workplace time clock.",
          image: "/lovable-uploads/kiosk/admin-login.png"
        },
        {
          label: "Device PIN",
          caption: "6-digit admin PIN locks the kiosk to a secure registration flow.",
          image: "/lovable-uploads/kiosk/admin-pin.png"
        },
        {
          label: "Select employee",
          caption: "Location-aware terminal lists staff with live status (Not Started, Clocked In, PTO).",
          image: "/lovable-uploads/kiosk/select-employee.png"
        },
        {
          label: "Clock in",
          caption: "Employee dashboard shows schedule vs actual hours, PTO, and clock actions.",
          image: "/lovable-uploads/kiosk/clock-in.png"
        },
        {
          label: "Photo verify",
          caption: "Camera access is required so clock-in/out punches include audit-ready photos.",
          image: "/lovable-uploads/kiosk/camera-permission.png"
        }
      ]
    },
    {
      id: 1,
      title: "Healthcare AI assistant with RAG",
      description:
        "Generative healthcare chatbot that retrieves from a lung-cancer research corpus, then answers with grounded, source-aware responses—or falls back / refuses when context is missing.",
      roleContext: "AI Engineer | Independent / Academic Project",
      problem:
        "General LLMs can hallucinate medical answers; users need responses tied to retrieved research, with clear limits when knowledge is out of scope.",
      approach:
        "Built a LangChain RAG pipeline: PDF chunking → Chroma + HuggingFace embeddings → Gemini generation, wrapped in a Gradio UI with prompts that prefer retrieved context and admit gaps.",
      outcome:
        "Demo handles lung-cancer Q&A from the corpus, web-style fallback for adjacent topics, and polite refusal for non-medical queries.",
      category: "ai",
      featured: true,
      image: "/lovable-uploads/healthcare-rag/cover.jpg",
      imageStyle: "w-full h-full object-cover",
      tags: ["Python", "LangChain", "RAG", "Chroma", "Gemini", "Gradio"],
      url: "https://github.com/anushkakamalja/Healthcare-AI-Assistant",
      features: [
        "<strong>Corpus RAG</strong> – Vector retrieval over lung-cancer research PDFs before generation.",
        "<strong>Prompt guardrails</strong> – Prefer retrieved context; escalate or refuse when information is insufficient.",
        "<strong>Out-of-domain handling</strong> – Adjacent healthcare queries get careful answers; non-medical asks are declined.",
        "<strong>Gradio demo</strong> – Simple submit/clear UI for symptoms, diagnosis, and treatment questions."
      ],
      walkthrough: [
        {
          label: "Symptoms (RAG)",
          caption: "In-corpus query: common lung-cancer symptoms grounded in the retrieved medical documents.",
          image: "/lovable-uploads/healthcare-rag/chat-210852.png"
        },
        {
          label: "How it develops",
          caption: "Explains disease progression and risk factors from the research knowledge base.",
          image: "/lovable-uploads/healthcare-rag/chat-210919.png"
        },
        {
          label: "Diagnosis path",
          caption: "Walks through exams, imaging, and biopsy steps with a consult-a-clinician disclaimer.",
          image: "/lovable-uploads/healthcare-rag/chat-210909.png"
        },
        {
          label: "Out of corpus",
          caption: "Asthma query notes the lung-cancer corpus miss, then answers carefully with external resources.",
          image: "/lovable-uploads/healthcare-rag/chat-210838.png"
        },
        {
          label: "Domain refusal",
          caption: "Non-medical ask (fried rice recipe) is declined—assistant stays in healthcare scope.",
          image: "/lovable-uploads/healthcare-rag/chat-210825.png"
        }
      ]
    },
    {
      id: 4,
      title: "Spam email classification with BERT",
      description: "Fine-tuned BERT classifier that separates spam from legitimate mail with contextual language understanding.",
      roleContext: "ML Engineer | Independent NLP Project",
      problem: "Rule-based spam filters miss nuanced phishing and context-heavy junk.",
      approach: "Fine-tuned BERT embeddings on labeled email text and evaluated precision/recall against baseline classifiers.",
      outcome: "Higher accuracy than traditional filters, with a path to real-time enterprise filtering.",
      category: "ai",
      featured: true,
      image: "/lovable-uploads/spam-bert/cover.jpg",
      imageStyle: "w-full h-full object-cover",
      tags: ["NLP", "BERT", "Python", "Classification"],
      url: "https://github.com/anushkakamalja/Spam_Email_Classification-BERT",
      features: [
        "<strong>Fine-tuned BERT</strong> – Contextual embeddings for email body and subject signals.",
        "<strong>Stronger than rules</strong> – Captures semantic spam patterns traditional filters miss.",
        "<strong>Deployable pattern</strong> – Architecture suitable for live filtering pipelines."
      ]
    },
    {
      id: 6,
      title: "Netflix content analysis in Tableau",
      description: "Interactive Tableau dashboard exploring genre mix, regional distribution, and content trends over time.",
      roleContext: "Data Analyst | Personal BI Project",
      problem: "Content strategy questions were hard to answer from raw Netflix catalog tables alone.",
      approach: "Modeled catalog data and built interactive views for genre, region, and temporal trends.",
      outcome: "A public dashboard that makes distribution and engagement patterns explorable in minutes.",
      category: "dataviz",
      featured: true,
      image: "/lovable-uploads/074841c4-3a82-4522-b5fa-e83e75d006b3.png",
      imageStyle: "w-full h-full object-contain",
      tags: ["Tableau", "Data Visualization", "BI"],
      url: "https://public.tableau.com/app/profile/anushka.ramesh.kamalja/viz/Netflix_17125307410260/Netflix",
      features: [
        "<strong>Genre & regional trends</strong> – Content mix by region and category.",
        "<strong>Time-based exploration</strong> – Filters for year and catalog growth.",
        "<strong>Interactive story</strong> – Built for stakeholder walkthroughs."
      ]
    },
    {
      id: 12,
      title: "Supply chain demand forecasting",
      description: "Multi-model forecasting on 100k+ supply-chain rows for Trimlite, with Power BI performance views.",
      roleContext: "AI-Based ML Engineer | Trimlite Capstone",
      problem: "Demand planning needed better signal than spreadsheet heuristics on a large historical dataset.",
      approach: "Compared ARIMA, Prophet, and LSTM; engineered features in Python; tracked experiments toward Azure ML deployment.",
      outcome: "Stakeholder-ready forecasts and dashboards that clarified model tradeoffs for operations.",
      category: "ai",
      featured: true,
      image: "/lovable-uploads/supply-chain/cover.jpg",
      imageStyle: "w-full h-full object-cover",
      tags: ["Forecasting", "Python", "Azure ML", "Power BI"],
      url: "https://trimlite.com/",
      features: [
        "<strong>Model comparison</strong> – ARIMA, Prophet, and LSTM on the same dataset.",
        "<strong>Feature pipeline</strong> – Cleaning, transforms, and engineering in Python.",
        "<strong>Business visibility</strong> – Power BI dashboards for performance and impact."
      ]
    },
    {
      id: 2,
      title: "Text summarization with transformers",
      description: "Transformer-based summarization for long-form documents using WikiSum-style training data.",
      roleContext: "NLP Engineer | Academic Project",
      problem: "Long documents are slow to scan; teams need concise summaries without losing core meaning.",
      approach: "Implemented transformer-based extractive and abstractive summarization on WikiSum-style corpora and compared model quality.",
      outcome: "A working summarization pipeline that speeds information retrieval for research and dense text.",
      category: "ai",
      image: "/lovable-uploads/2fd9fdf0-bb23-42b1-811d-b9de80fe2b51.png",
      imageStyle: "w-full h-full object-contain p-4",
      tags: ["Python", "Transformers", "NLP"],
      url: "https://docs.google.com/presentation/d/1t9ns4WIiqrViaHAgPsLPnXQ9kvZU3t4sIiDdCTAYfUU/edit#slide=id.g271bd7a407e_2_8",
      features: [
        "<strong>Transformer models</strong> – Pre-trained architectures for abstractive and extractive summaries.",
        "<strong>Long-document focus</strong> – Built for research, news, and dense text.",
        "<strong>Retrieval efficiency</strong> – Faster scanning of lengthy source material."
      ]
    },
    {
      id: 3,
      title: "Essay scoring with Universal Sentence Encoder",
      description: "Automated essay scoring using semantic similarity from Universal Sentence Encoder.",
      roleContext: "ML Engineer | Academic NLP Project",
      problem: "Manual essay grading does not scale and can be inconsistent across large cohorts.",
      approach: "Used Universal Sentence Encoder embeddings to score essays by semantic similarity against reference answers in TensorFlow.",
      outcome: "An automated scoring flow suitable for batch evaluation with linguistic and semantic signals.",
      category: "ai",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1073&q=80",
      tags: ["NLP", "TensorFlow", "USE"],
      url: "https://colab.research.google.com/drive/1SdPVhiR9xM-tQ9kqKlAYPwFom2EQLjnb?usp=sharing",
      features: [
        "<strong>Semantic scoring</strong> – Compares essays to reference answers.",
        "<strong>Automated grading</strong> – Linguistic and semantic signals drive scores.",
        "<strong>Batch evaluation</strong> – Designed for larger essay volumes."
      ]
    },
    {
      id: 5,
      title: "EdCloud hybrid cloud for UW systems",
      description: "Hybrid cloud architecture proposal for UW educational systems focused on scale, security, and cost.",
      roleContext: "Cloud Architect | UW Academic Project",
      problem: "Campus systems needed a scalable, secure design that balanced on-prem control with cloud elasticity and cost.",
      approach: "Designed a hybrid Azure architecture with RBAC, encryption, and capacity patterns for variable educational workloads.",
      outcome: "A documented hybrid-cloud proposal covering security, scale, and cost-aware operations for UW systems.",
      category: "cloud",
      image: "/lovable-uploads/882f2e1e-06be-4d4e-9168-c94af9ca6cd4.png",
      tags: ["Azure", "Hybrid Cloud", "Architecture"],
      url: "https://docs.google.com/presentation/d/1kVNL4Vi3nZ4J8JKFBSh6gvCnezKydnjw3sZ_yoq6Lpk/edit?usp=sharing",
      imageStyle: "w-full h-full object-contain p-4",
      features: [
        "<strong>Hybrid design</strong> – On-prem plus cloud elasticity.",
        "<strong>Access control</strong> – RBAC and encryption considerations.",
        "<strong>Cost-aware scale</strong> – Capacity that follows demand."
      ]
    },
    {
      id: 8,
      title: "Power BI data professional survey dashboard",
      description: "Power BI dashboard on salary, skills, and work patterns across data roles.",
      roleContext: "BI Analyst | Personal Data Project",
      problem: "Survey data on data careers was hard to explore without cleaning and a clear visual story.",
      approach: "Prepared survey data in Power Query and built interactive Power BI views for salary, skills, and career paths.",
      outcome: "A responsive dashboard that makes industry trends scannable for career and skills decisions.",
      category: "dataviz",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2070&q=80",
      tags: ["Power BI", "Survey Analysis", "BI"],
      url: "https://www.linkedin.com/posts/anushka-kamalja_powerbi-datavisualization-dataanalytics-activity-7304687052523020288-3SX4",
      features: [
        "<strong>Power Query prep</strong> – Cleaned survey data for analysis.",
        "<strong>Career insights</strong> – Salary, skills, and path trends.",
        "<strong>Responsive layout</strong> – Usable across devices."
      ]
    },
    {
      id: 9,
      title: "British Airways satisfaction analysis",
      description: "Tableau story on airline satisfaction drivers, delays, and service quality over time.",
      roleContext: "Data Analyst | Personal BI Project",
      problem: "Airline satisfaction drivers were scattered across years of review data without a clear comparative narrative.",
      approach: "Built a Tableau story analyzing yearly sentiment, service ratings, and the link between delays and dissatisfaction.",
      outcome: "An interactive story that surfaces service pain points and delay impact for stakeholder review.",
      category: "dataviz",
      image: "/lovable-uploads/ea00667f-e97b-4b96-9be2-10382db5ae74.png",
      imageStyle: "w-full h-full object-contain",
      tags: ["Tableau", "Customer Insights"],
      url: "https://public.tableau.com/app/profile/anushka.ramesh.kamalja/viz/FlightSatisfactionAnalysis/Story1",
      features: [
        "<strong>Year comparisons</strong> – Sentiment across periods.",
        "<strong>Service drivers</strong> – Food, seating, cleanliness ratings.",
        "<strong>Delay impact</strong> – Correlation with dissatisfaction."
      ]
    },
    {
      id: 10,
      title: "Retail data analysis & insights",
      description: "Retail sales, inventory, and revenue forecasting analysis for operational decisions.",
      roleContext: "Data Analyst | Independent Analytics Project",
      problem: "Retail teams needed clearer signals on sales patterns, inventory risk, and forward revenue.",
      approach: "Analyzed retail data with SQL and Tableau to model purchasing behavior, stock risk, and revenue projections.",
      outcome: "Actionable insights for inventory and revenue planning grounded in historical trends.",
      category: "dataviz",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=2070&q=80",
      tags: ["SQL", "Tableau", "Retail Analytics"],
      url: "https://www.linkedin.com/posts/anushka-kamalja_retail-data-analysis-activity-7198806764694241280-SRo2",
      features: [
        "<strong>Sales patterns</strong> – Purchasing behavior over time.",
        "<strong>Inventory signals</strong> – Stockout and overstock risk.",
        "<strong>Revenue forecasts</strong> – Forward-looking projections."
      ]
    },
    {
      id: 11,
      title: "Hotel management system",
      description: "MERN hotel operations app with booking, guest services, and admin dashboard.",
      roleContext: "Full-Stack Developer | Academic / Internship Project",
      problem: "Hotel operations needed a unified app for bookings, guest services, and admin oversight.",
      approach: "Built a MERN stack system with reservation flows, guest portal features, and an administrative dashboard.",
      outcome: "A working operations app covering booking, guest services, and day-to-day hotel management.",
      category: "webdev",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2070&q=80",
      tags: ["MERN", "React", "MongoDB"],
      url: "https://www.linkedin.com/posts/anushka-kamalja_hotel-management-system-activity-7198485502679793664-yCw_",
      features: [
        "<strong>Booking flow</strong> – Reservations with availability.",
        "<strong>Guest portal</strong> – Service requests in-app.",
        "<strong>Admin tools</strong> – Operations dashboard."
      ]
    },
    {
      id: 7,
      title: "Organizational network analysis",
      description: "Polinode-based ONA mapping collaboration patterns inside organizations.",
      roleContext: "Business Analyst | Network Analysis Project",
      problem: "Collaboration gaps and informal influence networks are hard to see from org charts alone.",
      approach: "Mapped team relationships in Polinode to visualize hubs, gaps, and communication structure.",
      outcome: "Graph-based insights teams can use when redesigning collaboration and communication paths.",
      category: "bonus",
      image: "/lovable-uploads/8afe0aa8-682f-4620-8077-b45b76b15885.png",
      tags: ["Network Analysis", "Polinode"],
      url: "https://www.polinode.com/",
      imageStyle: "w-full h-full object-contain p-4",
      features: [
        "<strong>Graph views</strong> – Collaboration structure visualization.",
        "<strong>Org insights</strong> – Gaps and hubs in communication.",
        "<strong>Decision support</strong> – Data for team design."
      ]
    }
  ];

  const featured = projects.filter((p) => p.featured);
  const archive = projects.filter((p) => !p.featured);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'ai', name: 'AI & ML' },
    { id: 'cloud', name: 'Cloud' },
    { id: 'dataviz', name: 'Visualization' },
    { id: 'webdev', name: 'Software' },
    { id: 'bonus', name: 'Other' },
  ];

  const filteredArchive = filter === 'all' ? archive : archive.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-pad border-y border-mist/80 bg-white/50 relative overflow-hidden">
      <AmbientShapes variant="section" />
      <div className="container relative z-10">
        <div className="max-w-2xl mb-14">
          <p className="section-label mb-3">Projects</p>
          <h2 className="section-title">Selected work</h2>
          <p className="section-lede">
            Featured case studies in product delivery, AI, and BI—plus an archive of earlier builds.
          </p>
        </div>

        <div className="space-y-12 mb-20">
          {featured.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={project.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center animate-fade-in-up ${
                  reversed ? '' : ''
                }`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`lg:col-span-6 group text-left overflow-hidden rounded-2xl border border-[#e2e7ec] bg-mist/40 aspect-[16/10] ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={project.image}
                    alt=""
                    className={`${project.imageStyle || "w-full h-full object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                </button>

                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="section-label mb-2">Case study 0{index + 1}</p>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-2">
                    {project.title}
                  </h3>
                  {project.roleContext && (
                    <p className="mb-5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                      {project.roleContext}
                    </p>
                  )}
                  <dl className="space-y-4 mb-6">
                    {project.problem && (
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Problem</dt>
                        <dd className="text-[#4a5560] leading-relaxed">{project.problem}</dd>
                      </div>
                    )}
                    {project.approach && (
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Approach</dt>
                        <dd className="text-[#4a5560] leading-relaxed">{project.approach}</dd>
                      </div>
                    )}
                    {project.outcome && (
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Outcome</dt>
                        <dd className="text-[#4a5560] leading-relaxed">{project.outcome}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="btn-secondary"
                    >
                      Read more
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      Open project
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="section-label mb-2">Archive</p>
              <h3 className="font-display text-2xl font-semibold text-ink">More projects</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setFilter(category.id)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    filter === category.id
                      ? 'bg-teal text-white'
                      : 'bg-white border border-[#e2e7ec] text-[#4a5560] hover:border-teal hover:text-teal'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredArchive.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-left surface overflow-hidden hover:border-teal/40 transition-all duration-300 hover:-translate-y-0.5 shadow-tint animate-fade-in-up"
                style={{ animationDelay: `${index * 0.04}s` }}
              >
                <div className="h-40 bg-mist/50 overflow-hidden flex items-center justify-center">
                  <img
                    src={project.image}
                    alt=""
                    className={project.imageStyle || "w-full h-full object-cover"}
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-display text-lg font-semibold text-ink mb-1.5 line-clamp-2">
                    {project.title}
                  </h4>
                  {project.roleContext && (
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal line-clamp-1">
                      {project.roleContext}
                    </p>
                  )}
                  <p className="text-sm text-[#4a5560] line-clamp-2 mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};

export default Projects;
