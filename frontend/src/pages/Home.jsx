import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  ShieldCheck, 
  Award, 
  MapPin, 
  Users, 
  ChevronRight, 
  Star, 
  PhoneCall,
  CheckCircle2
} from 'lucide-react';

export default function Home() {
  const fleet = [
    {
      id: 1,
      title: "Toyota Hilux Safari Spec",
      type: "Modified 4x4 Luxury",
      capacity: "6 Passengers",
      desc: "Elevated cushioned seats with 360-degree photography mounts, USB charging, and cooler box.",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Land Cruiser Hardtop",
      type: "Heavy-Duty Deep Forest",
      capacity: "6 Passengers",
      desc: "Designed for rough terrain Block 1 and Block 5 deep wilderness game drives with soft suspension.",
      image: "https://images.unsplash.com/photo-1519074069444-1ba4ee16e6f0?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Safari Open-Roof Cruiser",
      type: "Bird & Wildlife Focus",
      capacity: "4-6 Passengers",
      desc: "Full open canvas roof for panoramic wildlife tracking and unobstructed telephoto lens shooting.",
      image: "https://images.unsplash.com/photo-1541417904950-b855846fe074?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Marcus Vance",
      country: "United Kingdom",
      review: "We spotted two leopards on our morning game drive near Palatupana! The driver had incredible tracking knowledge and positioned the jeep perfectly for photography.",
      rating: 5,
      date: "August 2026"
    },
    {
      id: 2,
      name: "Elena Rostova",
      country: "Germany",
      review: "Extremely professional service. The customized luxury jeep made the 4-hour rough ride through Yala completely comfortable for our family.",
      rating: 5,
      date: "July 2026"
    },
    {
      id: 3,
      name: "Chaminda Rathnayake",
      country: "Sri Lanka",
      review: "The booking process was effortless. Driver was on time at 5:30 AM at the hotel gate, and we saw elephants, sloth bears, and spotted deer.",
      rating: 5,
      date: "June 2026"
    }
  ];

  return (
    <div className="bg-[#f8fafc] text-primary flex flex-col min-h-screen font-poppins">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center text-white px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1920&q=80')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-left w-full py-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-secondary text-xs font-bold uppercase tracking-wider mb-6">
            <Compass className="w-4 h-4" />
            <span>Official Yala National Park Game Drives</span>
          </div>

          <h1 className="font-playfair text-4xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight max-w-3xl">
            Witness the <span className="text-secondary italic">Wild Spirit</span> of Yala.
          </h1>

          <p className="mt-6 text-sm sm:text-base text-slate-200 max-w-2xl font-light leading-relaxed">
            Experience world-class wildlife safaris guided by certified naturalists. Track the highest density of wild leopards, majestic Sri Lankan elephants, and exotic tropical birds in tailor-made 4x4 safari vehicles.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <Link
              to="/booking"
              className="px-8 py-4 rounded-xl text-white font-bold bg-secondary hover:bg-white hover:text-primary shadow-lg shadow-secondary/25 transition-all text-xs uppercase tracking-wider flex items-center gap-2"
            >
              <span>Book Your Safari</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+94771234567"
              className="px-6 py-4 rounded-xl text-white font-bold bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all text-xs flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-secondary" />
              <span>+94 77 123 4567</span>
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/15 max-w-2xl">
            <div>
              <p className="font-playfair text-2xl sm:text-3xl font-black text-secondary">#1</p>
              <p className="text-xs text-slate-300 mt-0.5 font-medium">Leopard Density in World</p>
            </div>
            <div>
              <p className="font-playfair text-2xl sm:text-3xl font-black text-secondary">100%</p>
              <p className="text-xs text-slate-300 mt-0.5 font-medium">Certified 4x4 Fleet</p>
            </div>
            <div>
              <p className="font-playfair text-2xl sm:text-3xl font-black text-secondary">15+ Yrs</p>
              <p className="text-xs text-slate-300 mt-0.5 font-medium">Field Tracking Expertise</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-secondary">Why Choose Us</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mt-2">
            The Gold Standard in Yala Wilderness Expeditions
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-3 font-normal">
            Every game drive is coordinated to give you the highest viewing probability while respecting park conservation regulations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-playfair text-lg font-bold text-primary mb-2">Expert Native Trackers</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Our drivers have over a decade of experience tracking leopard pugmarks, animal alarm calls, and seasonal waterhole migration routes.
            </p>
          </div>

          <div className="bg-card-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-playfair text-lg font-bold text-primary mb-2">Safety & Modified Jeeps</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Customized suspensions, front-facing elevated tiered seats, safety belts, and complete rollover protection for all family members.
            </p>
          </div>

          <div className="bg-card-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-playfair text-lg font-bold text-primary mb-2">Hotel Pickup & Gate Entry</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Complimentary pickup from hotels in Yala, Tissamaharama, and Kirinda with advance entry ticket booking to skip gate queues.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FLEET SHOWCASE */}
      <section className="py-20 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-secondary">Our Fleet</span>
              <h2 className="font-playfair text-3xl font-bold text-primary mt-1">Built for the Wild Terrain</h2>
              <p className="text-xs text-slate-600 mt-1">Clean, high-visibility 4x4 jeeps prepared daily for game tracking.</p>
            </div>
            <Link
              to="/booking"
              className="text-xs font-bold text-primary hover:text-secondary flex items-center gap-1 transition-colors"
            >
              <span>Reserve a specific vehicle</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fleet.map((item) => (
              <div key={item.id} className="bg-card-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 bg-primary/90 backdrop-blur-md text-secondary text-[10px] font-bold px-2.5 py-1 rounded-md">
                    {item.type}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-playfair text-base font-bold text-primary">{item.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 mb-3">
                      <Users className="w-3.5 h-3.5 text-secondary" />
                      <span>{item.capacity}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Fully Insured
                    </span>
                    <Link
                      to="/booking"
                      className="text-xs font-bold text-secondary hover:text-primary transition-colors"
                    >
                      Book This Jeep &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REVIEWS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-secondary">Testimonials</span>
          <h2 className="font-playfair text-3xl font-bold text-primary mt-2">Stories from the Wilderness</h2>
          <p className="text-xs text-slate-600 mt-2">Verified reviews from travelers across the globe.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-card-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-secondary mb-4">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-secondary" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic mb-6">
                  "{t.review}"
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                <div>
                  <h4 className="font-playfair text-xs font-bold text-primary">{t.name}</h4>
                  <p className="text-[11px] text-slate-500">{t.country}</p>
                </div>
                <span className="text-[10px] text-slate-400 font-semibold">{t.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-primary text-slate-300 pt-16 pb-8 border-t border-primary/20 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <h3 className="font-playfair text-xl font-black text-white">LASSA <span className="text-secondary italic">SAFARI</span></h3>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Premier Yala National Park safari operator providing luxury modified jeeps and wildlife excursions since 2011.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
              <li><Link to="/packages" className="hover:text-secondary transition-colors">Packages & Pricing</Link></li>
              <li><Link to="/booking" className="hover:text-secondary transition-colors">Book a Jeep</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Operating Hours</h4>
            <p className="text-xs text-slate-400">Park Gates Open: 06:00 AM - 06:00 PM</p>
            <p className="text-xs text-slate-400 mt-1">Booking Desk: 24/7 Support</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Direct Contact</h4>
            <p className="text-xs text-slate-300">Palatupana Road, Yala, Sri Lanka</p>
            <p className="text-xs text-secondary font-bold mt-1">+94 77 123 4567</p>
            <p className="text-xs text-slate-400">info@lassayalasafari.com</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Lassa Yala Safari. All rights reserved.
        </div>
      </footer>

    </div>
  );
}