import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  MapPin, 
  CheckCircle2, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function About() {
  const milestones = [
    { year: "2011", title: "Humble Beginnings", desc: "Started with a single modified Hilux 4x4 operating out of Palatupana." },
    { year: "2016", title: "Fleet Expansion", desc: "Added custom tiered-seating safari jeeps with specialized photography mounts." },
    { year: "2021", title: "Conservation Partner", desc: "Committed 100% adherence to Yala park speed limits and zero-plastic policy inside the blocks." },
    { year: "2026", title: "Top-Rated Operator", desc: "Over 5,000 successful game drives completed with premier leopard tracking records." }
  ];

  const team = [
    {
      name: "Kasun Perera",
      role: "Head Wildlife Tracker & Senior Driver",
      exp: "14 Years in Yala",
      desc: "Specialist in leopard territory mapping (Block 1) and bird identification.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Nuwan Bandara",
      role: "Wildlife Photography Guide",
      exp: "9 Years in Yala",
      desc: "Skilled in vehicle positioning for optimal lighting and behavioral animal shots.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Dilantha Kumara",
      role: "Naturalist & Gate Coordinator",
      exp: "8 Years in Yala",
      desc: "Expert in park regulations, ticketing logistics, and tracking sloth bears.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="bg-[#f8fafc] text-primary flex flex-col min-h-screen font-poppins">
      
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1920&q=80')"
          }}
        ></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-secondary text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
            <Sparkles className="w-3.5 h-3.5" />
            Our Heritage & Passion
          </span>
          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight">
            Connecting You with the Untamed Spirit of Yala
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Rooted in the southern wilderness of Sri Lanka, Lassa Yala Safari delivers responsible, thrilling, and conservation-focused wildlife expeditions.
          </p>
        </div>
      </section>

      {/* 2. OUR STORY & PHILOSOPHY */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1000&q=80" 
                alt="Yala Leopard" 
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-card-white border border-slate-200 p-5 rounded-2xl shadow-lg max-w-xs">
              <div className="flex items-center gap-2 text-secondary mb-1">
                <Award className="w-5 h-5" />
                <span className="font-playfair text-xs font-bold uppercase tracking-wider">Commitment</span>
              </div>
              <p className="text-xs text-slate-600 font-normal">
                Ethical wildlife tracking that prioritizes animal welfare over intrusive close encounters.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-secondary">Our Story</span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary leading-tight">
              More Than Just a Safari Company — We Are Guardians of the Wild.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Born out of a deep reverence for the Ruhunu National Park (Yala), Lassa Yala Safari was created to bridge travelers with genuine wildlife encounters. We grew up watching leopards prowl the rocky ridges of Palatupana and elephants migrate between seasonal waterholes.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Every member of our team is native to Hambantota and Tissamaharama. We read the morning pugmarks, listen for warning alarm barks, and track shifting wind currents to guide you safely.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-primary">Certified Wildlife Naturalists</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-primary">Zero Plastic In-Park Policy</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-primary">Custom Suspensions for Comfort</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-primary">Priority Gate Entry Logistics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TIMELINE / MILESTONES */}
      <section className="py-16 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-black uppercase tracking-widest text-secondary">Our Journey</span>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-primary mt-1">Milestones of Excellence</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-card-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="font-playfair text-3xl font-black text-secondary">{m.year}</span>
                  <h3 className="font-playfair text-base font-bold text-primary mt-2">{m.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TRACKING TEAM */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-secondary">The Experts Behind The Wheel</span>
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-primary mt-1">Meet Our Lead Trackers</h2>
          <p className="text-xs text-slate-600 mt-2">Certified drivers with unmatched tracking experience across Yala's five blocks.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-card-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
              <div className="h-60 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-playfair text-base font-bold text-primary">{member.name}</h3>
                  <p className="text-xs font-semibold text-secondary mt-0.5">{member.role}</p>
                  
                  <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md mt-2">
                    {member.exp}
                  </span>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed font-normal">{member.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER */}
      <section className="py-12 bg-card-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-playfair text-2xl font-bold text-primary">Ready to Explore Yala With Us?</h3>
            <p className="text-xs text-slate-600 mt-1">Reserve your jeep directly or get in touch for customized safari schedules.</p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/booking"
              className="px-6 py-3 rounded-xl text-card-white font-bold bg-secondary hover:bg-primary transition-all text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-secondary/20"
            >
              <span>Book Safari Now</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl text-primary font-bold bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all text-xs uppercase tracking-wider"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}