import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquareText, 
  Send, 
  CheckCircle2 
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { createInquiry } from '../services/api';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createInquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      });
      addToast('Your inquiry has been sent to our Yala Safari dispatch desk!', 'success');
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const message = validationErrors
        ? Object.values(validationErrors).flat()[0]
        : error.response?.data?.message || 'Failed to send inquiry. Please check your network or try again.';
      addToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div className="bg-[#f8fafc] text-primary flex flex-col min-h-screen font-poppins">
      
      {/* 1. Header Banner */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1920&q=80')"
          }}
        ></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center font-poppins">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-secondary text-xs font-bold uppercase tracking-wider mb-4 border border-white/10 font-poppins">
            We Are Here To Help
          </span>
          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight">
            Contact Yala Safari
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed font-poppins">
            Have questions regarding seasonal leopard activity, customized multi-day photography drives, or hotel pickups? Reach out to our operational team.
          </p>
        </div>
      </section>

      {/* 2. Contact Content Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 font-poppins">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-secondary font-poppins">Direct Access</span>
              <h2 className="font-playfair text-2xl font-bold text-primary mt-1">Get in Touch Directly</h2>
              <p className="text-xs text-slate-600 mt-2 font-poppins leading-relaxed">
                Our base station is located near the Palatupana entrance gate for immediate park coordination.
              </p>
            </div>

            <div className="space-y-4 font-poppins">
              <div className="bg-card-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-slate-50 text-secondary rounded-xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-playfair text-sm font-bold text-primary">Phone Inquiries</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Booking Desk & Emergencies</p>
                  <a href="tel:+94771234567" className="text-xs font-bold text-secondary hover:text-primary mt-1 inline-block">
                    +94 77 123 4567
                  </a>
                </div>
              </div>

              <div className="bg-card-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                  <MessageSquareText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-playfair text-sm font-bold text-primary">WhatsApp Live Chat</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Quick responses for foreign travelers</p>
                  <a 
                    href="https://wa.me/94771234567" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-xs font-bold text-emerald-700 hover:underline mt-1 inline-block"
                  >
                    Chat on WhatsApp &rarr;
                  </a>
                </div>
              </div>

              <div className="bg-card-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-slate-50 text-secondary rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-playfair text-sm font-bold text-primary">Email Support</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Itineraries & Corporate bookings</p>
                  <a href="mailto:info@lassayalasafari.com" className="text-xs font-bold text-secondary hover:text-primary mt-1 inline-block">
                    info@lassayalasafari.com
                  </a>
                </div>
              </div>

              <div className="bg-card-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="p-3 bg-slate-50 text-secondary rounded-xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-playfair text-sm font-bold text-primary">Base Operations Office</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Main Palatupana Entrance Road, Yala, Kirinda 82600, Southern Province, Sri Lanka.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Message Form */}
          <div className="lg:col-span-7 bg-card-white border border-slate-200 p-8 rounded-2xl shadow-sm font-poppins">
            <h2 className="font-playfair text-2xl font-bold text-primary mb-2">Send an Inquiry</h2>
            <p className="text-xs text-slate-600 mb-6 font-poppins">
              Fill out this form and our reservations officer will get back to you within 2 hours.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-playfair text-lg font-bold text-emerald-950">Inquiry Sent Successfully!</h3>
                <p className="text-xs text-emerald-800 mt-2 font-poppins">
                  Thank you for reaching out. We have received your message and will reply shortly via phone/email.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 bg-primary text-white text-xs font-bold px-6 py-2.5 rounded-xl hover:bg-secondary transition-all font-poppins"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-poppins">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+94 77 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins font-medium"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Leopard Safari Booking">Leopard Safari Booking</option>
                      <option value="Photography Tour Customization">Photography Tour Customization</option>
                      <option value="Hotel Pickup Coordination">Hotel Pickup Coordination</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Message / Details</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us your preferred dates, party size, or specific requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary hover:bg-primary text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shadow-secondary/20 flex items-center justify-center gap-2 font-poppins"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
