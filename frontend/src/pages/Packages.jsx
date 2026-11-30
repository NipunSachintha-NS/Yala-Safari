import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  MapPin, 
  Check, 
  X, 
  ChevronRight, 
  Camera, 
  Coffee, 
  ShieldCheck 
} from 'lucide-react';
import ParkFeeModal from '../components/ParkFeeModal';
import { getPackages } from '../services/api';
import { leopardMorning, deerWalking, elephantTrack, yalaDusk } from '../assets/images';

export default function Packages() {
  const packageDetails = [
    {
      id: 1,
      title: "Morning Leopard Hunt Safari",
      slot: "06:00 AM – 10:00 AM",
      duration: "4 Hours",
      price: "25,000",
      gate: "Palatupana (Block 1)",
      popular: true,
      photo: leopardMorning,
      description: "Optimized for early morning light when Yala's apex predator is actively moving across rocky outcrops and sand tracks.",
      inclusions: [
        "Certified English-speaking wildlife tracker",
        "Modified 4x4 Jeep with elevated tiered seating",
        "Binoculars & photography beanbag mounts",
        "Free pickup in Yala & Tissamaharama area",
        "Park entrance ticketing logistics assistance"
      ],
      exclusions: [
        "National Park entry ticket fee",
        "Heavy cooked breakfast (light refreshments provided)"
      ]
    },
    {
      id: 2,
      title: "Afternoon Elephant & Sunset Safari",
      slot: "02:30 PM – 06:00 PM",
      duration: "3.5 Hours",
      price: "24,000",
      gate: "Palatupana or Katagamuwa",
      popular: false,
      photo: deerWalking,
      description: "Ideal for spotting large herds of Sri Lankan elephants congregating near lakes, deer herds, and breathtaking sunset horizons.",
      inclusions: [
        "Certified wildlife tracking driver",
        "High-ground-clearance modified 4x4",
        "Chilled bottled water & light fruit snacks",
        "Hotel pickup & drop-off included",
        "Sunset viewpoint stopover"
      ],
      exclusions: [
        "National Park entry ticket fee",
        "Alcoholic beverages"
      ]
    },
    {
      id: 3,
      title: "Full-Day Deep Wilderness Expedition",
      slot: "06:00 AM – 06:00 PM",
      duration: "12 Hours",
      price: "45,000",
      gate: "Palatupana (Blocks 1 & 2)",
      popular: false,
      photo: elephantTrack,
      description: "The complete wildlife pilgrimage exploring deep interior tracks, resting at Patanangala beach during the midday heat.",
      inclusions: [
        "Master tracker dedicated for full 12 hours",
        "Continuous game tracking across Block 1 & 2",
        "Midday shaded rest stop at Patanangala beach",
        "Cooler box with ice, fruit packs & water",
        "Full vehicle battery pack & phone chargers"
      ],
      exclusions: [
        "Park entry ticket fee",
        "Packed picnic lunch (available upon request)"
      ]
    }
  ];

  const [packagesList, setPackagesList] = useState([]);
  const [feeModalOpen, setFeeModalOpen] = useState(false);

  useEffect(() => {
    getPackages()
      .then((response) => {
        const livePackages = response.data?.data;

        if (!Array.isArray(livePackages)) {
          throw new Error('Invalid package response');
        }

        setPackagesList(packageDetails.map((details) => {
          const livePackage = livePackages.find((pkg) => pkg.id === details.id);

          if (!livePackage) return details;

          return {
            ...details,
            title: livePackage.name,
            slot: livePackage.time_slot,
            duration: `${livePackage.duration_hours} Hours`,
            price: Number(livePackage.base_price).toLocaleString(),
            gate: livePackage.gate,
          };
        }));
      })
      .catch(() => setPackagesList(packageDetails));
  }, []);

  return (
    <div className="bg-[#f8fafc] text-primary flex flex-col min-h-screen font-poppins">
      
      {/* 1. Header Banner */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: `url('${yalaDusk.src}')`
          }}
        ></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center font-poppins">
          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight">
            Yala Safari Packages & Rates
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed font-poppins">
            All game drives are private tours exclusively for your party in high-clearance, modified 4x4 safari vehicles.
          </p>
        </div>
      </section>

      {/* 2. Packages Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 font-poppins">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packagesList.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`bg-card-white rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                pkg.popular
                  ? 'border-secondary shadow-xl ring-2 ring-secondary/20'
                  : 'border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                {pkg.photo && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={pkg.photo.src}
                      alt={pkg.photo.alt}
                      loading="lazy"
                      style={{ objectPosition: pkg.photo.position }}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  {pkg.popular && (
                    <span className="bg-secondary text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4 font-poppins">
                      Most Popular Choice
                    </span>
                  )}

                  <h3 className="font-playfair text-xl font-bold text-primary">{pkg.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed font-poppins">{pkg.description}</p>

                  <div className="my-6 pb-6 border-b border-slate-100 flex items-baseline gap-1">
                    <span className="text-xs text-slate-500 font-semibold font-poppins">LKR</span>
                    <span className="font-playfair text-3xl sm:text-4xl font-black text-primary">{pkg.price}</span>
                    <span className="text-xs text-slate-400 font-medium font-poppins">/ Jeep (Up to 6 Pax)</span>
                  </div>

                  <div className="space-y-2 mb-6 text-xs text-slate-600 font-medium font-poppins">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-secondary flex-shrink-0" />
                      <span>{pkg.slot} ({pkg.duration})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>Gate: {pkg.gate}</span>
                    </div>
                  </div>

                  {/* Inclusions */}
                  <div className="space-y-2.5 mb-6 font-poppins">
                    <p className="text-xs font-bold text-primary uppercase tracking-wider">Included in Drive:</p>
                    {pkg.inclusions.map((inc, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="font-poppins">{inc}</span>
                      </div>
                    ))}
                  </div>

                  {/* Exclusions */}
                  <div className="space-y-2 font-poppins">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Not Included:</p>
                    {pkg.exclusions.map((exc, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-500">
                        <X className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                        <span className="font-poppins">{exc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <Link
                  to="/booking"
                  className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all font-poppins ${
                    pkg.popular
                      ? 'bg-secondary text-white hover:bg-primary shadow-md shadow-secondary/20'
                      : 'bg-primary text-white hover:bg-secondary'
                  }`}
                >
                  <span>Select & Reserve</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    
      {/* 3. Guidelines & Important Information */}
      <section className="bg-slate-100 py-14 border-t border-slate-200 font-poppins">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Permits with Modal Trigger */}
            <div className="flex flex-col justify-between bg-card-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-slate-50 rounded-xl text-secondary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-playfair text-sm font-bold text-primary">Department of Wildlife Permits</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed font-poppins">
                    Park entrance tickets must be purchased at the gate. We assist with quick ticket queuing so you enter as soon as gates open.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Photography */}
            <div className="flex gap-4 items-start bg-card-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="p-3 bg-slate-50 rounded-xl text-secondary">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-playfair text-sm font-bold text-primary">Photography Etiquette</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed font-poppins">
                  Flash photography and drone cameras are strictly prohibited inside Yala. Our jeeps provide stable sandbag mounts for telephoto lenses.
                </p>
              </div>
            </div>

            {/* Card 3: Meals & Refreshments */}
            <div className="flex gap-4 items-start bg-card-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="p-3 bg-slate-50 rounded-xl text-secondary">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-playfair text-sm font-bold text-primary">Meals & Refreshments</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed font-poppins">
                  All morning and full-day drives include cool mineral water, fruits, and biscuits. Pre-packed hotel breakfast packs are recommended.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DWC Fee Calculator Modal Component */}
      <ParkFeeModal 
        isOpen={feeModalOpen} 
        onClose={() => setFeeModalOpen(false)} 
      />
    </div>
  );
}
