import React, { useState, useEffect } from 'react';
import { getPackages, createBooking } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Clock, MapPin, CheckCircle, ShieldAlert, ChevronRight, CalendarCheck } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { jeepTrackView, leopardMorning, deerWalking, elephantTrack } from '../assets/images';

// Thumbnail for each package, keyed by its time slot (the same values the API and fallback use).
const PACKAGE_PHOTOS = {
  Morning: leopardMorning,
  Afternoon: deerWalking,
  Full_Day: elephantTrack,
};

export default function CustomerPortal() {
  const { addToast } = useToast();
  const [packages, setPackages] = useState([]);
  const [formData, setFormData] = useState({
    safari_package_id: '',
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    safari_date: '',
    guest_count: 2,
    pickup_location: '',
  });
  const [confirmed, setConfirmed] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Set minimum date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  // Set maximum date to 6 months ahead
  const maxDateObj = new Date();
  maxDateObj.setMonth(maxDateObj.getMonth() + 6);
  const maxDate = maxDateObj.toISOString().split('T')[0];

  useEffect(() => {
    getPackages()
      .then((res) => {
        setPackages(res.data.data);
        if (res.data.data.length > 0) {
          setFormData((prev) => ({ ...prev, safari_package_id: res.data.data[0].id }));
        }
      })
      .catch(() => {
        setPackages([
          { id: 1, name: 'Morning Leopard Hunt Safari', time_slot: 'Morning', duration_hours: 4, base_price: 25000 },
          { id: 2, name: 'Afternoon Elephant & Sunset Safari', time_slot: 'Afternoon', duration_hours: 3.5, base_price: 24000 },
          { id: 3, name: 'Full-Day Deep Wilderness Expedition', time_slot: 'Full_Day', duration_hours: 12, base_price: 45000 }
        ]);
        setFormData((prev) => ({ ...prev, safari_package_id: 1 }));
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Simple phone format check
    if (formData.customer_phone.replace(/\D/g, '').length < 9) {
      setError('Please provide a valid phone/WhatsApp number with country code.');
      setLoading(false);
      return;
    }

    try {
      const res = await createBooking({
        ...formData,
        pickup_location: formData.pickup_location || 'Palatupana Gate',
        source: 'Web_Portal'
      });
      setConfirmed(res.data.data);
      addToast('Safari reservation confirmed successfully!', 'success');
    } catch (err) {
      const validationErrors = err.response?.data?.errors;
      const msg = validationErrors
        ? Object.values(validationErrors).flat()[0]
        : err.response?.data?.message || 'Could not connect to the booking server. Please verify backend is active.';
      setError(msg);
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

// Inside CustomerPortal component:
const [searchParams] = useSearchParams();

useEffect(() => {
  const urlPkgId = searchParams.get('package_id');
  const urlGuests = searchParams.get('guests');
  const urlDate = searchParams.get('date');

  if (urlPkgId) {
    setSelectedPackageId(Number(urlPkgId));
  }
  if (urlGuests) {
    setFormData((prev) => ({ ...prev, guest_count: Number(urlGuests) }));
  }
  if (urlDate) {
    setFormData((prev) => ({ ...prev, safari_date: urlDate }));
  }
}, [searchParams]);

  return (
    <div className="bg-[#f8fafc] text-primary flex flex-col min-h-screen font-poppins">
      {/* 1. Header Banner */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: `url('${jeepTrackView.src}')`
          }}
        ></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-secondary text-xs font-bold uppercase tracking-wider mb-4 border border-white/10 font-poppins">
            <CalendarCheck className="w-3.5 h-3.5" />
            Live Reservations
          </span>
          <h1 className="font-playfair text-3xl sm:text-5xl font-bold tracking-tight">
            Secure Your Game Drive
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed font-poppins">
            Select your preferred official package and provide your details to lock in your dedicated tracking vehicle and naturalist driver.
          </p>
        </div>
      </section>

      {/* 2. Booking Form Area */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Package Selection */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-playfair text-2xl font-bold text-primary mb-4">Select Safari Experience</h2>
            
            <div className="grid gap-3">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => setFormData({ ...formData, safari_package_id: pkg.id })}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    formData.safari_package_id === pkg.id
                      ? 'bg-card-white border-secondary shadow-md ring-1 ring-secondary'
                      : 'bg-card-white border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {PACKAGE_PHOTOS[pkg.time_slot] && (
                      <img
                        src={PACKAGE_PHOTOS[pkg.time_slot].src}
                        alt={PACKAGE_PHOTOS[pkg.time_slot].alt}
                        loading="lazy"
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-playfair text-base font-bold text-primary">{pkg.name}</h3>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500 font-poppins">
                        <span className="flex items-center space-x-1.5">
                          <Clock className="w-3.5 h-3.5 text-secondary" />
                          <span>{pkg.duration_hours} Hours ({pkg.time_slot})</span>
                        </span>
                        <span className="flex items-center space-x-1.5">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Palatupana Gate</span>
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold font-poppins">LKR</span>
                      <p className="font-playfair text-xl font-black text-primary">
                        {Number(pkg.base_price).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-slate-100 p-5 rounded-2xl border border-slate-200">
              <h4 className="font-playfair text-sm font-bold text-primary mb-2">Reservation Note</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-poppins">
                Payment is not required right now. Upon submission, your booking reference is generated, and a dedicated jeep is allocated. Our operations team will contact you via WhatsApp/Email to coordinate pickup logistics and park entry fees.
              </p>
            </div>
          </div>

          {/* Right Column: Guest Details Form */}
          <div className="lg:col-span-5 bg-card-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm">
            <h2 className="font-playfair text-2xl font-bold text-primary mb-6">Guest Details</h2>

            {error && (
              <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 font-poppins">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {confirmed ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-playfair text-lg font-bold text-emerald-950">Reservation Confirmed!</h3>
                
                <div className="my-4 p-4 bg-white rounded-xl border border-emerald-100 text-left space-y-2">
                  <p className="text-xs text-slate-500 font-poppins">Reference Code:</p>
                  <p className="font-mono font-black text-primary text-base">{confirmed.booking_ref}</p>
                  
                  <div className="pt-2 mt-2 border-t border-slate-50">
                    <p className="text-xs text-slate-600 font-poppins">Date: <strong>{confirmed.safari_date}</strong></p>
                    <p className="text-xs text-slate-600 font-poppins">Guests: <strong>{confirmed.guest_count}</strong></p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-2 font-poppins mb-6">
                  Our dispatcher will contact you shortly to confirm your exact hotel pickup time.
                </p>
                
                <button
                  onClick={() => setConfirmed(null)}
                  className="w-full bg-primary hover:bg-slate-900 text-white text-xs font-bold py-3 rounded-xl transition-all font-poppins"
                >
                  Make Another Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-poppins">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Lead Guest Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kasun Fernando"
                    value={formData.customer_name}
                    onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone (WhatsApp)</label>
                    <input
                      type="tel"
                      required
                      placeholder="+94 77 123 4567"
                      value={formData.customer_phone}
                      onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="kasun@example.com"
                      value={formData.customer_email}
                      onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Safari Date</label>
                    <input
                      type="date"
                      required
                      min={minDate}
                      max={maxDate}
                      value={formData.safari_date}
                      onChange={(e) => setFormData({ ...formData, safari_date: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Total Guests</label>
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={formData.guest_count}
                      onChange={(e) => setFormData({ ...formData, guest_count: parseInt(e.target.value) || 1 })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Pickup Hotel / Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Jetwing Yala (Leave blank to meet at gate)"
                    value={formData.pickup_location}
                    onChange={(e) => setFormData({ ...formData, pickup_location: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-primary focus:outline-none focus:border-secondary font-poppins"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-secondary hover:bg-[#d97706] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shadow-secondary/20 flex items-center justify-center gap-2 font-poppins mt-2"
                >
                  {loading ? (
                    <span>Processing Securely...</span>
                  ) : (
                    <>
                      <span>Confirm Reservation</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
