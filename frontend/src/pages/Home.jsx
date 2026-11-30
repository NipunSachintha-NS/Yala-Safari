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
import {
  heroLeopard,
  leopardPortrait,
  elephantHerd,
  slothBear,
  peacock,
  crocodile,
  spottedDeer,
  jeepConvoy,
  jeepHardtop,
  jeepOpenRoof
} from '../assets/images';

export default function Home() {
  const wildlife = [
    {
      name: "Sri Lankan Leopard",
      tag: "Apex Predator",
      fact: "An endemic subspecies. Yala's Block 1 has one of the highest leopard densities in the world.",
      photo: leopardPortrait
    },
    {
      name: "Sri Lankan Elephant",
      tag: "Gentle Giants",
      fact: "Family herds gather at lakes and waterholes, especially on late-afternoon drives.",
      photo: elephantHerd
    },
    {
      name: "Sloth Bear",
      tag: "Rare Sighting",
      fact: "Shy and elusive. Best chances come in June and July, when the palu trees are fruiting.",
      photo: slothBear
    },
    {
      name: "Indian Peafowl",
      tag: "Birdlife",
      fact: "Seen on almost every drive. Males fan their shimmering trains in a striking courtship display.",
      photo: peacock
    },
    {
      name: "Mugger Crocodile",
      tag: "Reptiles",
      fact: "Basks along the banks of Yala's lakes and lagoons, often within sight of the jeep track.",
      photo: crocodile
    },
    {
      name: "Spotted Deer",
      tag: "Grazing Herds",
      fact: "Large herds roam the open plains, and their alarm calls often give away a hidden leopard.",
      photo: spottedDeer
    }
  ];

  const fleet = [
    {
      id: 1,
      title: "Toyota Hilux Safari Spec",
      capacity: "6 Passengers",
      desc: "Elevated cushioned seats with 360-degree photography mounts, USB charging, and cooler box.",
      photo: jeepConvoy
    },
    {
      id: 2,
      title: "Land Cruiser Hardtop",
      capacity: "6 Passengers",
      desc: "Designed for rough terrain Block 1 and Block 5 deep wilderness game drives with soft suspension.",
      photo: jeepHardtop
    },
    {
      id: 3,
      title: "Safari Open-Roof Cruiser",
      capacity: "4-6 Passengers",
      desc: "Full open canvas roof for panoramic wildlife tracking and unobstructed telephoto lens shooting.",
      photo: jeepOpenRoof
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
          role="img"
          aria-label={heroLeopard.alt}
          style={{
            backgroundImage: `url('${heroLeopard.src}')`,
            backgroundPosition: '72% center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-left w-full py-20">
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

      {/* 3. WILDLIFE OF YALA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-black uppercase tracking-widest text-secondary">Wildlife of Yala</span>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold mt-2">Who You'll Meet on the Trail</h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                From elusive leopards to bathing elephants, no two game drives are alike. These are the residents our trackers find most often.
              </p>
            </div>
            <Link
              to="/packages"
              className="text-xs font-bold text-secondary hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap"
            >
              <span>Explore Safari Packages</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wildlife.map((animal) => (
              <figure key={animal.name} className="group relative aspect-4/3 rounded-2xl overflow-hidden bg-[#1b3b26] border border-white/10">
                <img
                  src={animal.photo.src}
                  alt={animal.photo.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent"></div>
                <figcaption className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-secondary">{animal.tag}</span>
                  <h3 className="font-playfair text-lg font-bold text-white mt-0.5">{animal.name}</h3>
                  <p className="text-xs text-slate-200 mt-1 leading-relaxed">{animal.fact}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FLEET SHOWCASE */}
      <section className="py-20 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-secondary">Our Fleet</span>
              <h2 className="font-playfair text-3xl font-bold text-primary mt-1">Built for the Wild Terrain</h2>
              <p className="text-xs text-slate-600 mt-1">Clean, high-visibility 4x4 jeeps prepared daily for game tracking.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fleet.map((item) => (
              <div key={item.id} className="bg-card-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={item.photo.src}
                    alt={item.photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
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

      {/* 5. REVIEWS */}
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
                <div className="pt-4 border-t border-slate-100 flex justify-between items-end">
                  <div>
                    <h4 className="font-playfair text-xs font-bold text-primary">{t.name}</h4>
                    <p className="text-[11px] text-slate-500">{t.country}</p>
                  </div>
                    <span className="text-[10px] text-slate-400 font-semibold">{t.date}</span>
              </div>
                <p className="text-xs text-slate-700 leading-relaxed italic mt-4 mb-4">
                  "{t.review}"
                </p>
                <div className="flex gap-1 text-secondary">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-secondary" />
                  ))}
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
