import { Mail, MapPin, Send, Calendar } from 'lucide-react';
import { useState } from 'react';
import { useToast } from "@/components/ui/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      const mailtoUrl = `mailto:anushkakamalj08@gmail.com?subject=${subject}&body=${body}`;
      
      window.open(mailtoUrl, '_blank');
      
      toast({
        title: "Opening your mail client",
        description: "Your message details have been prepared.",
        duration: 5000,
      });
      
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch {
      toast({
        title: "Could not open mail client",
        description: "Please email anushkakamalj08@gmail.com directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <section id="contact" className="section-pad">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="section-label mb-3">Contact</p>
            <h2 className="section-title mb-4">Let&apos;s talk</h2>
            <p className="text-[#4a5560] leading-relaxed mb-8 max-w-sm">
              Open to data analytics and data science roles. Currently in Chicago, IL, and looking to relocate to Seattle, WA.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:anushkakamalj08@gmail.com"
                className="flex items-center gap-3 text-[#4a5560] hover:text-teal transition-colors"
              >
                <Mail size={18} className="text-teal" />
                <span className="text-sm font-medium">anushkakamalj08@gmail.com</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Chicago,IL"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#4a5560] hover:text-teal transition-colors"
              >
                <MapPin size={18} className="text-teal" />
                <span className="text-sm font-medium">Chicago, IL · relocating to Seattle, WA</span>
              </a>
              <a
                href="https://calendar.app.google/Q2WXWZDkzcHmQaPB6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline underline-offset-4 mt-2"
              >
                <Calendar size={16} />
                Schedule a meeting
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="surface p-6 sm:p-8 shadow-tint">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-ink mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full p-3.5 border border-[#d8dee5] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full p-3.5 border border-[#d8dee5] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-ink mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What are you working on?"
                  rows={5}
                  className="w-full p-3.5 border border-[#d8dee5] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors resize-none"
                  required
                />
              </div>
            
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary disabled:opacity-50 disabled:pointer-events-none"
              >
                <span>{isSubmitting ? 'Opening…' : 'Send message'}</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
