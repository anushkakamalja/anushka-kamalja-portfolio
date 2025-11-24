import { ArrowRight, BookOpen } from 'lucide-react';

const Blog = () => {
  const linkedinPosts = [
    {
      title: "Roadmap to Pursuing Master's Abroad",
      excerpt: "Today, I got the opportunity to conduct a session for students of my undergrad college on the Roadmap to pursuing a Master's abroad. An engaging discussion covering exam prep, university selection, SOPs, visas, and career guidance.",
      date: "October 2025",
      category: "Mentorship & Education",
      url: "https://www.linkedin.com/posts/anushka-kamalja_mastersabroad-studyabroad-rait-activity-7383645985274650624-mOWj",
      platform: "LinkedIn"
    },
    {
      title: "Vercept Meetup Experience",
      excerpt: "Had such a great time at Vercept's first-ever meetup at AI House! Built an entire event marketing workflow using Vy and shared it with an inspiring community. Big thanks to the Vercept team for their amazing energy!",
      date: "August 2025",
      category: "AI & Tech Events",
      url: "https://www.linkedin.com/posts/anushka-kamalja_vercept-vybyvercept-aitools-activity-7359720648551649281-Pla0",
      platform: "LinkedIn"
    },
    {
      title: "International Women's Day 2025 Reflections",
      excerpt: "Celebrating International Women's Day 2025 with reflections on women in tech and leadership. Honored to be part of initiatives that empower women in STEM and foster inclusive innovation.",
      date: "March 2025",
      category: "Women in Tech",
      url: "https://www.linkedin.com/posts/anushka-kamalja_iwd2025-womenintech-womeninleadership-activity-7306720850144043008-Towb",
      platform: "LinkedIn"
    },
    {
      title: "Foster Global AI Summit Experience",
      excerpt: "An incredible experience at the Foster Global AI Summit! Engaged with cutting-edge AI discussions, networked with industry leaders, and gained valuable insights into the future of artificial intelligence.",
      date: "March 2025",
      category: "AI & Conferences",
      url: "https://www.linkedin.com/posts/anushka-kamalja_fosterglobalaisummit-fosterglobalaisummit-activity-7311441984148148224-3qeC",
      platform: "LinkedIn"
    },
    {
      title: "Generative AI Ethics & Future",
      excerpt: "Exploring the ethical implications of Generative AI and its transformative potential. Discussing responsible AI development, bias mitigation, and the balance between innovation and ethical considerations.",
      date: "January 2025",
      category: "AI Ethics",
      url: "https://www.linkedin.com/posts/anushka-kamalja_generativeai-ethics-artificialintelligence-activity-7278310818402725889-lpJY",
      platform: "LinkedIn"
    },
    {
      title: "MSIM Capstone Project - AI-Driven Forecasting for Supply Chain",
      excerpt: "Capstone Spotlight: AI-Driven Forecasting for Real-World Supply Chain Impact. Led the development of a scalable AI-powered demand forecasting system for the door industry, featuring ML pipeline, model comparison tool, interactive dashboard, and AI chatbot.",
      date: "June 2025",
      category: "AI & Data Science",
      url: "https://www.linkedin.com/posts/anushka-kamalja_msim-capstone-ai-activity-7336591767695147008-71q_",
      platform: "LinkedIn"
    },
    {
      title: "UW MSIM Graduation Journey",
      excerpt: "From Dreams to Reality: The UW Chapter Completes! Officially graduated with a Master of Science in Information Management. A journey of growth, resilience, and achieving dreams planted long ago.",
      date: "June 2025",
      category: "Personal Growth",
      url: "https://www.linkedin.com/posts/anushka-kamalja_uwgrad-msim-graduation-activity-7342410603182944257-BCpC",
      platform: "LinkedIn"
    },
    {
      title: "Comparison of PyTorch and TensorFlow",
      excerpt: "Delved into an insightful article comparing PyTorch and TensorFlow. Key takeaways on computational graphs, distributed processing, visualization tools, deployment frameworks, and GPU acceleration capabilities.",
      date: "June 2024",
      category: "AI & Machine Learning",
      url: "https://www.linkedin.com/posts/anushka-kamalja_today-i-delved-into-an-insightful-article-activity-7206393981650313217-Fw6J",
      platform: "LinkedIn"
    }
  ];

  return (
    <section id="blog" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-5xl">LinkedIn Articles</h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Insights on AI, Data Science, Tech Events, and Career Journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {linkedinPosts.map((post, index) => (
            <a
              key={index}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-500 hover:-translate-y-1 transform flex flex-col h-full animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-2 text-sm font-medium mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">in</span>
                </div>
                <span className="text-blue-600">{post.category}</span>
              </div>
              <h3 className="text-lg font-bold mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-600 mb-4 line-clamp-3 flex-grow text-sm leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between text-sm text-slate-500 mt-4 pt-4 border-t border-slate-100">
                <span className="font-medium">{post.date}</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-blue-600 font-medium">
                  View Post <ArrowRight size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

