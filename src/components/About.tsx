
import { Award, BookOpen, Briefcase } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-5xl">About Me</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mt-10">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-6 text-slate-800">
            Data Scientist & AI Engineer | MSIM Graduate from University of Washington
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
            I specialize in transforming complex data into actionable business insights through advanced analytics, machine learning, and predictive modeling. My expertise spans the full data science lifecycle from data engineering to model deployment and business intelligence.</p>
            <p className="text-slate-600 mb-6 leading-relaxed">
            My technical foundation includes Python, SQL, cloud platforms (AWS, Azure), and BI tools (Tableau, Power BI). I've led impactful projects including AI-driven supply chain forecasting, NLP-powered chatbots, and comprehensive data visualization dashboards that improved operational efficiency by 25-40%.</p>
            <p className="text-slate-600 leading-relaxed">
            Passionate about ethical AI development and responsible data practices, I bridge the gap between technical implementation and business strategy, delivering solutions that drive measurable results and fuel innovation.
</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-500 transform hover:-translate-y-1 animate-fade-in-up flex flex-col items-center text-center" style={{ animationDelay: '0.1s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center mb-4 border border-blue-200">
                <Briefcase size={32} className="text-blue-700" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-bold mb-2 text-slate-800">2+</h4>
              <p className="text-slate-600 font-medium">Years Experience</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-500 transform hover:-translate-y-1 animate-fade-in-up flex flex-col items-center text-center" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center mb-4 border border-blue-200">
                <Award size={32} className="text-blue-700" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-bold mb-2 text-slate-800">10+</h4>
              <p className="text-slate-600 font-medium">Projects</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-500 transform hover:-translate-y-1 animate-fade-in-up flex flex-col items-center text-center" style={{ animationDelay: '0.3s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center mb-4 border border-blue-200">
                <BookOpen size={32} className="text-blue-700" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-bold mb-2 text-slate-800">MSIM</h4>
              <p className="text-slate-600 font-medium">UW Seattle</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
