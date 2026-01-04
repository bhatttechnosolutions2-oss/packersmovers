
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, ArrowRight, Facebook, Twitter, Instagram, Linkedin, Phone as PhoneIcon, Loader2 } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.phone || !formData.city) {
      alert("Please provide your phone number and city.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        "https://instamovez.digitalduniyahub.online/wp-json/pm-lead-pro/v1/lead",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            phone: formData.phone,
            city: formData.city,
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message
          })
        }
      );

      const data = await response.json();

      if (data.success || response.ok) {
        alert("Thank you! Our team will contact you shortly.");
        setFormData({
          name: '',
          email: '',
          phone: '',
          city: '',
          subject: 'General Inquiry',
          message: ''
        });
      } else {
        alert(data.message || "Something went wrong. Please check your inputs.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Connection error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-white">
      <section className="bg-bgLight py-16 md:py-24 border-b border-borderSoft">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Contact Us</h1>
            <p className="text-xl text-textSecondary">We're here to help you move forward. Reach out to us for any queries, support, or feedback.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info Column */}
            <div className="w-full lg:w-2/5">
              <h2 className="text-3xl font-display font-bold text-primary mb-10">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6 p-6 rounded-3xl bg-bgLight border border-borderSoft hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xl mb-1">Call Support</h4>
                    <p className="text-textSecondary mb-2">Speak directly with our moving consultants.</p>
                    <a href="tel:1800-123-4567" className="text-secondary font-bold text-lg">1800-123-4567</a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-6 rounded-3xl bg-bgLight border border-borderSoft hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xl mb-1">Email Us</h4>
                    <p className="text-textSecondary mb-2">Send us your detailed requirements.</p>
                    <a href="mailto:support@boxigo.in" className="text-secondary font-bold text-lg">support@boxigo.in</a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-6 rounded-3xl bg-bgLight border border-borderSoft hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xl mb-1">Headquarters</h4>
                    <p className="text-textSecondary">123 Logistics Hub, Electronic City Phase 1,<br />Bangalore, KA - 560100</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-6 rounded-3xl bg-bgLight border border-borderSoft hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm shrink-0">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xl mb-1">Working Hours</h4>
                    <p className="text-textSecondary">Mon - Sat: 9:00 AM to 8:00 PM<br />Sunday: 10:00 AM to 4:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 ml-4">
                <h4 className="text-sm font-bold text-textSecondary uppercase tracking-widest mb-6">Follow Our Journey</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-secondary transition-colors"><Facebook size={22} /></a>
                  <a href="#" className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-secondary transition-colors"><Twitter size={22} /></a>
                  <a href="#" className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-secondary transition-colors"><Instagram size={22} /></a>
                  <a href="#" className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-secondary transition-colors"><Linkedin size={22} /></a>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="w-full lg:w-3/5">
              <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-borderSoft relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                
                <h3 className="text-3xl font-display font-bold text-primary mb-2">Send us a Message</h3>
                <p className="text-textSecondary mb-10">Have a specific request or feedback? Fill out the form and we'll get back to you within 2 hours.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name" 
                        className="w-full bg-bgLight rounded-2xl border border-borderSoft p-4 focus:border-primary outline-none transition-all font-medium" 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@example.com" 
                        className="w-full bg-bgLight rounded-2xl border border-borderSoft p-4 focus:border-primary outline-none transition-all font-medium" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Your Phone Number" 
                        className="w-full bg-bgLight rounded-2xl border border-borderSoft p-4 focus:border-primary outline-none transition-all font-medium" 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Your City</label>
                      <input 
                        type="text" 
                        name="city"
                        id="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Current City" 
                        className="w-full bg-bgLight rounded-2xl border border-borderSoft p-4 focus:border-primary outline-none transition-all font-medium" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Subject</label>
                    <select 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-bgLight rounded-2xl border border-borderSoft p-4 focus:border-primary outline-none transition-all font-medium"
                    >
                      <option>General Inquiry</option>
                      <option>Quote Support</option>
                      <option>Booking Status</option>
                      <option>Partnership Inquiry</option>
                      <option>Feedback / Complaint</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Your Message</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5} 
                      placeholder="Tell us how we can help..." 
                      className="w-full bg-bgLight rounded-2xl border border-borderSoft p-4 focus:border-primary outline-none transition-all font-medium resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-opacity-95 disabled:opacity-70 transition-all flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : "Send Message"}
                    {!isSubmitting && <Send size={24} />}
                  </button>
                </form>

                <div className="mt-8 pt-8 border-t border-borderSoft flex items-center gap-4 text-textSecondary text-sm">
                  <MessageSquare size={20} className="text-secondary" />
                  <p>Or chat with us on <a href="#" className="text-primary font-bold hover:underline">WhatsApp</a> for a faster response.</p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-10 rounded-[2.5rem] overflow-hidden border border-borderSoft shadow-lg h-[300px] relative bg-bgLight">
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                       <MapPin size={48} className="text-primary mx-auto mb-4" />
                       <p className="font-bold text-primary">Map View Integration</p>
                       <p className="text-sm text-textSecondary">Click to view location in Google Maps</p>
                    </div>
                 </div>
                 <img 
                   src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
                   alt="Map background" 
                   className="w-full h-full object-cover opacity-20"
                 />
                 <button className="absolute bottom-6 right-6 bg-white text-primary px-6 py-3 rounded-xl font-bold shadow-xl border border-borderSoft flex items-center gap-2 hover:bg-primary hover:text-white transition-all">
                    Open in Maps <ArrowRight size={18} />
                 </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
