
import { Mail, Phone, MapPin, Send, Calendar } from 'lucide-react';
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
      // Create mailto URL
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      const mailtoUrl = `mailto:anushkak@uw.edu?subject=${subject}&body=${body}`;
      
      // Open the mail client
      window.open(mailtoUrl, '_blank');
      
      // Show success message
      toast({
        title: "Message sent!",
        description: "Your email client has been opened with the message details.",
        duration: 5000,
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: "Failed to open mail client",
        description: "Please contact directly at anushkak@uw.edu",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: 'anushkakamalj08@gmail.com'
    },
    {
      icon: <Phone size={20} />,
      label: 'Phone',
      value: '+1 (206) 123-4567'
    },
    {
      icon: <MapPin size={20} />,
      label: 'Location',
      value: 'Seattle, WA, United States'
    }
  ];
  
  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 -z-10 opacity-5">
        <div className="w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 -z-10 opacity-5">
        <div className="w-80 h-80 bg-purple-500 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10 opacity-3">
        <div className="w-[600px] h-[600px] bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-title bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Contact Me</h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Have a question or want to work together? Send me a message.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          <div className="lg:w-1/3">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 shadow-xl hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 space-y-8 relative overflow-hidden group">
              {/* Subtle background pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50/30 to-purple-50/30 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-50/20 to-blue-50/20 rounded-full translate-y-12 -translate-x-12"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 text-slate-800 text-center">Get In Touch</h3>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <a
                      key={index}
                      href={
                        item.label === 'Email' ? `mailto:${item.value}` :
                        item.label === 'Phone' ? `tel:${item.value.replace(/\s+/g, '').replace(/[()]/g, '')}` :
                        item.label === 'Location' ? `https://www.google.com/maps/search/?api=1&query=Seattle,WA, United States` :
                        '#'
                      }
                      target={item.label === 'Location' ? '_blank' : undefined}
                      rel={item.label === 'Location' ? 'noopener noreferrer' : undefined}
                      className="block group/item"
                    >
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-slate-50/50 to-slate-100/50 hover:from-blue-50/70 hover:to-purple-50/70 transition-all duration-300 border border-slate-200/50 cursor-pointer">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center border border-blue-200/50 group-hover/item:scale-110 transition-all duration-300">
                          <div className="text-blue-600">
                            {item.icon}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-800 mb-1 group-hover/item:text-blue-700 transition-colors duration-300">{item.label}</h4>
                          <p className="text-slate-600 text-sm leading-relaxed">{item.value}</p>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-slate-200/50 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 relative overflow-hidden group">
              {/* Subtle background pattern */}
              <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-blue-50/30 to-purple-50/30 rounded-full -translate-y-20 -translate-x-20"></div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-cyan-50/20 to-blue-50/20 rounded-full translate-y-16 translate-x-16"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 text-slate-800 text-center">Send a Message</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/70"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/70"
                      required
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or just say hello..."
                    rows={6}
                    className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 resize-none bg-white/50 backdrop-blur-sm hover:bg-white/70"
                    required
                  ></textarea>
                </div>
              
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl hover:shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 font-semibold text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none group"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                  <a
                    href="https://calendar.app.google/Q2WXWZDkzcHmQaPB6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white py-4 px-8 rounded-xl hover:shadow-xl hover:shadow-green-500/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 font-semibold text-lg flex items-center justify-center gap-3 group"
                  >
                    <span>Schedule Meeting</span>
                    <Calendar size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
