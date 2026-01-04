
import React, { useState } from 'react';
import { MapPin, Calendar, Home, ArrowRight, User, Mail, Phone, Package, ShieldCheck, Loader2 } from 'lucide-react';

const QuotePage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    pickupCity: '',
    destCity: '',
    date: '',
    property: '1 BHK Apartment',
    name: '',
    email: '',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!formData.phone || !formData.pickupCity) {
      alert("Missing required fields: Phone and Pickup City");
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
            city: formData.pickupCity,
            name: formData.name,
            email: formData.email,
            destination: formData.destCity,
            property: formData.property,
            moveDate: formData.date
          })
        }
      );

      const data = await response.json();

      if (data.success || response.ok) {
        alert("Thank you! Our team will contact you shortly.");
        // Reset or redirect
        setStep(1);
        setFormData({
          pickupCity: '',
          destCity: '',
          date: '',
          property: '1 BHK Apartment',
          name: '',
          email: '',
          phone: ''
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

  return (
    <div className="pt-24 pb-20 bg-bgLight min-h-screen">
      <section className="bg-primary py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">Get Your Free Estimate</h1>
          <p className="text-white/70 max-w-2xl mx-auto">Tell us about your move and get a detailed pricing estimate in minutes. Transparent, no hidden costs.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-borderSoft">
          {/* Progress Bar */}
          <div className="flex">
            <div className={`flex-1 h-2 transition-colors ${step >= 1 ? 'bg-secondary' : 'bg-borderSoft'}`}></div>
            <div className={`flex-1 h-2 transition-colors ${step >= 2 ? 'bg-secondary' : 'bg-borderSoft'}`}></div>
            <div className={`flex-1 h-2 transition-colors ${step >= 3 ? 'bg-secondary' : 'bg-borderSoft'}`}></div>
          </div>

          <div className="p-8 md:p-12">
            {step === 1 && (
              <div className="animate-fadeIn">
                <h2 className="text-2xl font-display font-bold text-primary mb-8 flex items-center gap-3">
                  <span className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center text-sm">1</span>
                  Move Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Pickup City</label>
                      <div className="flex items-center bg-bgLight rounded-2xl border border-borderSoft p-4 focus-within:border-primary transition-all">
                        <MapPin size={22} className="text-secondary mr-3" />
                        <input 
                          type="text" 
                          name="pickupCity"
                          id="city"
                          value={formData.pickupCity}
                          onChange={handleChange}
                          placeholder="Where are we moving from?" 
                          className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Destination City</label>
                      <div className="flex items-center bg-bgLight rounded-2xl border border-borderSoft p-4 focus-within:border-primary transition-all">
                        <MapPin size={22} className="text-primary mr-3" />
                        <input 
                          type="text" 
                          name="destCity"
                          value={formData.destCity}
                          onChange={handleChange}
                          placeholder="Where are we going?" 
                          className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Planned Date</label>
                      <div className="flex items-center bg-bgLight rounded-2xl border border-borderSoft p-4 focus-within:border-primary transition-all">
                        <Calendar size={22} className="text-textSecondary mr-3" />
                        <input 
                          type="date" 
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Property Type</label>
                      <div className="flex items-center bg-bgLight rounded-2xl border border-borderSoft p-4 focus-within:border-primary transition-all">
                        <Home size={22} className="text-textSecondary mr-3" />
                        <select 
                          name="property"
                          value={formData.property}
                          onChange={handleChange}
                          className="bg-transparent border-none outline-none w-full text-textPrimary font-medium"
                        >
                          <option>Select Property Size</option>
                          <option>1 BHK Apartment</option>
                          <option>2 BHK Apartment</option>
                          <option>3 BHK Apartment</option>
                          <option>4+ BHK / Villa</option>
                          <option>Office Space</option>
                          <option>Few Items Only</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-opacity-95 transition-all flex items-center justify-center gap-3">
                  Next: Item Details <ArrowRight size={24} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fadeIn">
                <h2 className="text-2xl font-display font-bold text-primary mb-8 flex items-center gap-3">
                  <span className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center text-sm">2</span>
                  Inventory Summary
                </h2>
                <div className="bg-bgLight p-8 rounded-3xl border border-borderSoft mb-10">
                  <p className="text-textSecondary mb-6">Tell us about major items to help us estimate truck size and packing material.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {['AC', 'Fridge', 'TV', 'Sofa', 'Bed', 'Dining Table', 'Almirah', 'Washing Machine'].map((item) => (
                      <div key={item} className="bg-white p-4 rounded-xl border border-borderSoft flex flex-col items-center gap-3 hover:border-secondary cursor-pointer transition-colors">
                        <Package size={24} className="text-primary" />
                        <span className="text-xs font-bold text-center">{item}</span>
                        <div className="flex items-center gap-3">
                          <button className="w-6 h-6 rounded-full bg-bgLight flex items-center justify-center text-textSecondary">-</button>
                          <span className="text-sm font-bold">0</span>
                          <button className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center">+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-1 border-2 border-primary text-primary py-5 rounded-2xl font-bold text-xl hover:bg-bgLight transition-all">
                    Back
                  </button>
                  <button onClick={() => setStep(3)} className="flex-[2] bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-opacity-95 transition-all flex items-center justify-center gap-3">
                    Next: Contact Info <ArrowRight size={24} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fadeIn">
                <h2 className="text-2xl font-display font-bold text-primary mb-8 flex items-center gap-3">
                  <span className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center text-sm">3</span>
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Full Name</label>
                      <div className="flex items-center bg-bgLight rounded-2xl border border-borderSoft p-4 focus-within:border-primary transition-all">
                        <User size={22} className="text-textSecondary mr-3" />
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name" 
                          className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Email Address</label>
                      <div className="flex items-center bg-bgLight rounded-2xl border border-borderSoft p-4 focus-within:border-primary transition-all">
                        <Mail size={22} className="text-textSecondary mr-3" />
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="email@example.com" 
                          className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2 block">Phone Number</label>
                      <div className="flex items-center bg-bgLight rounded-2xl border border-borderSoft p-4 focus-within:border-primary transition-all">
                        <Phone size={22} className="text-textSecondary mr-3" />
                        <input 
                          type="tel" 
                          name="phone"
                          id="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 00000 00000" 
                          className="bg-transparent border-none outline-none w-full text-textPrimary font-medium" 
                        />
                      </div>
                    </div>
                    <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-2xl flex items-center gap-3">
                      <ShieldCheck size={32} className="text-secondary shrink-0" />
                      <p className="text-xs text-textPrimary">Your details are safe. We only use them to provide your moving quote.</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="flex-1 border-2 border-primary text-primary py-5 rounded-2xl font-bold text-xl hover:bg-bgLight transition-all">
                    Back
                  </button>
                  <button 
                    onClick={() => handleSubmit()} 
                    disabled={isSubmitting}
                    className="flex-[2] bg-secondary text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-opacity-95 disabled:opacity-70 transition-all flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : "Submit Quote Request"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <h4 className="font-bold text-primary mb-2">Instant Quote</h4>
            <p className="text-sm text-textSecondary">Get prices based on distance and items instantly.</p>
          </div>
          <div className="text-center">
            <h4 className="font-bold text-primary mb-2">Expert Consultation</h4>
            <p className="text-sm text-textSecondary">Free call with moving experts to discuss tricky items.</p>
          </div>
          <div className="text-center">
            <h4 className="font-bold text-primary mb-2">Safe Booking</h4>
            <p className="text-sm text-textSecondary">Transparent billing with no hidden last-minute costs.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuotePage;
