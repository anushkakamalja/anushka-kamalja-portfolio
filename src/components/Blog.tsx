import { ArrowUpRight } from 'lucide-react';

const Blog = () => {
  const linkedinPosts = [
    {
      title: "Roadmap to pursuing master's abroad",
      excerpt: "Session for undergrad students covering exam prep, university selection, SOPs, visas, and career guidance.",
      date: "October 2025",
      category: "Mentorship",
      url: "https://www.linkedin.com/posts/anushka-kamalja_mastersabroad-studyabroad-rait-activity-7383645985274650624-mOWj",
    },
    {
      title: "Vercept meetup",
      excerpt: "Built an event marketing workflow with Vy and shared it with the AI House community.",
      date: "August 2025",
      category: "AI events",
      url: "https://www.linkedin.com/posts/anushka-kamalja_vercept-vybyvercept-aitools-activity-7359720648551649281-Pla0",
    },
    {
      title: "International Women's Day 2025",
      excerpt: "Reflections on women in tech and leadership, and initiatives that grow inclusive STEM communities.",
      date: "March 2025",
      category: "Community",
      url: "https://www.linkedin.com/posts/anushka-kamalja_iwd2025-womenintech-womeninleadership-activity-7306720850144043008-Towb",
    },
    {
      title: "Foster Global AI Summit",
      excerpt: "Notes from conversations with practitioners on where applied AI is heading in industry.",
      date: "March 2025",
      category: "Conferences",
      url: "https://www.linkedin.com/posts/anushka-kamalja_fosterglobalaisummit-fosterglobalaisummit-activity-7311441984148148224-3qeC",
    },
    {
      title: "Generative AI ethics",
      excerpt: "On responsible development, bias mitigation, and keeping innovation accountable.",
      date: "January 2025",
      category: "AI ethics",
      url: "https://www.linkedin.com/posts/anushka-kamalja_generativeai-ethics-artificialintelligence-activity-7278310818402725889-lpJY",
    },
    {
      title: "MSIM capstone — AI forecasting",
      excerpt: "AI-driven demand forecasting for supply chain: ML pipeline, model comparison, dashboard, and chatbot.",
      date: "June 2025",
      category: "Data science",
      url: "https://www.linkedin.com/posts/anushka-kamalja_msim-capstone-ai-activity-7336591767695147008-71q_",
    },
    {
      title: "UW MSIM graduation",
      excerpt: "Closing the University of Washington MSIM chapter.",
      date: "June 2025",
      category: "Personal",
      url: "https://www.linkedin.com/posts/anushka-kamalja_uwgrad-msim-graduation-activity-7342410603182944257-BCpC",
    },
    {
      title: "PyTorch vs TensorFlow",
      excerpt: "Takeaways on graphs, distributed training, visualization, deployment, and GPU acceleration.",
      date: "June 2024",
      category: "ML",
      url: "https://www.linkedin.com/posts/anushka-kamalja_today-i-delved-into-an-insightful-article-activity-7206393981650313217-Fw6J",
    }
  ];

  return (
    <section id="blog" className="section-pad">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="section-label mb-3">Writing</p>
          <h2 className="section-title">Notes from LinkedIn</h2>
          <p className="section-lede">
            Short posts on AI, data work, events, and the path through MSIM.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {linkedinPosts.map((post, index) => (
            <a
              key={index}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-t border-mist pt-5 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.04}s` }}
            >
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-teal mb-2">
                <span>{post.category}</span>
                <span className="text-mist">·</span>
                <span className="text-muted-foreground normal-case tracking-normal font-medium">{post.date}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink group-hover:text-teal transition-colors mb-2 flex items-start gap-2">
                <span className="flex-1">{post.title}</span>
                <ArrowUpRight size={16} className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 text-teal" />
              </h3>
              <p className="text-sm text-[#4a5560] leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
