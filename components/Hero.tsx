
import React, { useState } from 'react';
import { Calendar, MapPin, Home, ArrowRight, Phone as PhoneIcon, Loader2 } from 'lucide-react';

interface HeroProps {
  onGetQuote?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetQuote }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fromCity: '',
    toCity: '',
    phone: '',
    moveDate: '',
    propertyType: '1 BHK'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.phone || !formData.fromCity) {
      alert("Please fill in your phone number and pickup city.");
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
            city: formData.fromCity,
            toCity: formData.toCity,
            moveDate: formData.moveDate,
            propertyType: formData.propertyType
          })
        }
      );

      const data = await response.json();

      if (data.success || response.ok) {
        alert("Thank you! Our team will contact you shortly.");
        setFormData({
          fromCity: '',
          toCity: '',
          phone: '',
          moveDate: '',
          propertyType: '1 BHK'
        });
      } else {
        alert(data.message || "Something went wrong. Please check your details.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Connection failed. Please check your internet or try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section className="relative pt-24 pb-12 md:pt-40 md:pb-24 overflow-hidden bg-bgLight">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary opacity-[0.02] -skew-x-12 transform translate-x-1/4"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 mb-6 bg-white border border-secondary border-opacity-30 rounded-full">
              <span className="text-secondary text-xs md:text-sm font-bold tracking-wider uppercase">
                India's Trusted Logistics Partner
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary leading-[1.15] mb-6">
              Safe, Reliable & <br className="hidden md:block" />
              <span className="text-secondary">Hassle-Free</span> Packers <br className="hidden md:block" />
              and Movers
            </h1>
            <p className="text-textSecondary text-lg md:text-xl mb-10 max-w-lg mx-auto lg:mx-0">
              Transparent pricing • Professional packing • On-time delivery
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button onClick={onGetQuote} className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg group">
                Get Instant Quote
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-white border-2 border-primary text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
                Call Now
              </button>
            </div>

            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 grayscale opacity-60">
              <img src="https://picsum.photos/id/1/120/40" alt="Partner 1" className="h-8 object-contain" />
              <img src="https://picsum.photos/id/2/120/40" alt="Partner 2" className="h-8 object-contain" />
              <img src="https://picsum.photos/id/3/120/40" alt="Partner 3" className="h-8 object-contain" />
            </div>
          </div>

          <div id="quote-form" className="w-full lg:w-[450px]">
            <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl border border-borderSoft">
              <h3 className="text-2xl font-display font-bold text-primary mb-6 text-center">
                Check Move Price
              </h3>
              
              <div className="space-y-4">
                <div className="relative">
                  <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-1 block ml-1">From City</label>
                  <div className="flex items-center bg-bgLight rounded-xl border border-borderSoft p-3.5 focus-within:border-primary transition-colors">
                    <MapPin size={20} className="text-secondary mr-3" />
                    <input 
                      type="text" 
                      name="fromCity"
                      id="city"
                      required
                      value={formData.fromCity}
                      onChange={handleChange}
                      placeholder="Pickup City" 
                      className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-1 block ml-1">To City</label>
                  <div className="flex items-center bg-bgLight rounded-xl border border-borderSoft p-3.5 focus-within:border-primary transition-colors">
                    <MapPin size={20} className="text-primary mr-3" />
                    <input 
                      type="text" 
                      name="toCity"
                      value={formData.toCity}
                      onChange={handleChange}
                      placeholder="Destination City" 
                      className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-1 block ml-1">Phone Number</label>
                  <div className="flex items-center bg-bgLight rounded-xl border border-borderSoft p-3.5 focus-within:border-primary transition-colors">
                    <PhoneIcon size={20} className="text-secondary mr-3" />
                    <input 
                      type="tel" 
                      name="phone"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your 10-digit number" 
                      className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-1 block ml-1">Move Date</label>
                    <div className="flex items-center bg-bgLight rounded-xl border border-borderSoft p-3.5 transition-colors">
                      <Calendar size={18} className="text-textSecondary mr-2" />
                      <input 
                        type="date" 
                        name="moveDate"
                        value={formData.moveDate}
                        onChange={handleChange}
                        className="bg-transparent border-none outline-none w-full text-xs font-medium" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-1 block ml-1">Property</label>
                    <div className="flex items-center bg-bgLight rounded-xl border border-borderSoft p-3.5 transition-colors">
                      <Home size={18} className="text-textSecondary mr-2" />
                      <select 
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="bg-transparent border-none outline-none w-full text-xs font-medium"
                      >
                        <option>1 BHK</option>
                        <option>2 BHK</option>
                        <option>3 BHK</option>
                        <option>Villa</option>
                        <option>Office</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-secondary text-white py-4 rounded-xl font-bold text-lg mt-4 shadow-lg hover:bg-opacity-90 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : "Check Price Estimate"}
                  {!isSubmitting && <ArrowRight size={20} />}
                </button>
              </div>
              
              <p className="text-center text-[10px] text-textSecondary mt-4 leading-relaxed">
                By clicking, you agree to our Terms and authorize us to contact you regarding your move requirements.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
