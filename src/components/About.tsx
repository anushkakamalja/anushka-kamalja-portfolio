import AmbientShapes from './AmbientShapes';

const About = () => {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <AmbientShapes variant="section" />
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="section-label mb-3">About</p>
            <h2 className="section-title">Full-stack in production. Data &amp; AI in focus.</h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-[#4a5560] leading-relaxed text-lg max-w-[42rem]">
              I&apos;m a Software Development Engineer at Verveware, building and operating full-stack systems for a 1.5M+ user
              homecare and EVV SaaS platform. Day to day that means backend architecture, MongoDB optimization, React apps,
              observability, testing, and production incident response across scheduling, billing, and compliance.
            </p>
            <p className="text-[#4a5560] leading-relaxed text-lg max-w-[42rem]">
              Before that I improved supply-chain demand forecasting by 70% at Trimlite with Python pipelines and Azure ML,
              and I hold an MS in Information Management from the University of Washington. I&apos;m targeting data analytics
              and data science roles where I can pair production engineering habits with modeling, analysis, and insight.
            </p>
            <p className="text-[#4a5560] leading-relaxed text-lg max-w-[42rem]">
              Stack I use most: Python, TypeScript/JavaScript, SQL, Node.js, React, MongoDB, AWS, and AI-assisted workflows
              (Cursor, LangGraph, Vertex AI) when they speed up real delivery.
            </p>

            <dl className="grid grid-cols-3 gap-6 pt-6 border-t border-mist max-w-xl">
              <div>
                <dt className="section-label mb-1">Experience</dt>
                <dd className="font-display text-3xl font-semibold text-ink tabular-nums">2.5</dd>
                <dd className="text-sm text-muted-foreground mt-1">years</dd>
              </div>
              <div>
                <dt className="section-label mb-1">Focus</dt>
                <dd className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">Data, AI</dd>
                <dd className="text-sm text-muted-foreground mt-1">&amp; software</dd>
              </div>
              <div>
                <dt className="section-label mb-1">Education</dt>
                <dd className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">MS</dd>
                <dd className="text-sm text-muted-foreground mt-1">Information Management</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
