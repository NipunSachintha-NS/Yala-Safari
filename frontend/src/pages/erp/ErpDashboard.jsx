import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Compass, 
  CalendarCheck, 
  Truck, 
  Sun, 
  LogOut, 
  PanelLeft, 
  UserCheck, 
  ExternalLink,
  MapPin,
  Clock,
  Phone,
  MessageSquare,
  CheckCheck,
  Plus,
  Edit2,
  X,
  Check,
  Tag
} from 'lucide-react';
import { 
  createJeep, 
  updateJeep, 
  deleteJeep,
  updatePackagePrice,
  getPackages 
} from '../../services/api';
import { useToast } from '../../context/ToastContext';
import {
  assignVehicle,
  getFleet,
  getOwnerInquiries,
  getOwnerBookings,
  toggleInquiryResolved,
  updateBookingStatus,
} from '../../services/api';

export default function ErpDashboard() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // 1. Operational Safari Packages
  const [packages, setPackages] = useState([]);
  const [packagesLoading, setPackagesLoading] = useState(true);

  // 2. Active 4x4 Safari Fleet
  const [fleet, setFleet] = useState([
    { id: 1, plate: "SP WP-4589", model: "Toyota Hilux Spec A", driver: "Kasun Perera", seats: 6, status: "Active", dwc_permit: "Valid 2026" },
    { id: 2, plate: "SP WP-7812", model: "Land Cruiser Hardtop", driver: "Nuwan Bandara", seats: 6, status: "Active", dwc_permit: "Valid 2026" },
    { id: 3, plate: "SP WP-9021", model: "Safari Cruiser Open-Roof", driver: "Dilantha Kumara", seats: 6, status: "Maintenance", dwc_permit: "Inspection Due" }
  ]);

  // 3. Live Customer Bookings
  const [bookings, setBookings] = useState([
    { 
      id: 1, 
      ref: "LYS-2026-9041", 
      customer: "Marcus Vance", 
      phone: "+44 7700 900123", 
      date: "2026-09-05", 
      time_slot: "Morning (06:00 AM)", 
      package: "Morning Leopard Hunt", 
      pickup: "Jetwing Yala", 
      guests: 3, 
      vehicle_id: 1,
      status: "Confirmed" 
    },
    { 
      id: 2, 
      ref: "LYS-2026-9042", 
      customer: "Elena Rostova", 
      phone: "+49 151 23456789", 
      date: "2026-09-06", 
      time_slot: "Afternoon (02:30 PM)", 
      package: "Afternoon Elephant Safari", 
      pickup: "Cinnamon Wild Yala", 
      guests: 2, 
      vehicle_id: null,
      status: "Pending" 
    },
    { 
      id: 3, 
      ref: "LYS-2026-9043", 
      customer: "Kenji Sato", 
      phone: "+81 90 1234 5678", 
      date: "2026-09-07", 
      time_slot: "Full-Day (06:00 AM)", 
      package: "Full-Day Expedition", 
      pickup: "Palatupana Gate Meeting", 
      guests: 4, 
      vehicle_id: 2,
      status: "Confirmed" 
    }
  ]);

  // 4. Guest Pre-Booking Inquiries
  const [inquiries, setInquiries] = useState([
    { id: 1, date: "2026-09-02", name: "Sarah Jenkins", email: "sarah.j@travel.uk", phone: "+44 7911 123456", subject: "Camera Sandbag Mounts & DWC Permits" },
    { id: 2, date: "2026-09-03", name: "David Meier", email: "meier.d@web.de", phone: "+49 170 9876543", subject: "Pick up from Tangalle Resort surcharge" }
  ]);

  // 5. Authorized Dispatch Staff & Trackers
  const [trackers, setTrackers] = useState([
    { id: 1, name: "Nalin Wickramasinghe", email: "admin@yala.com", role: "Owner & Dispatcher", phone: "+94 77 123 4567", status: "Active" },
    { id: 2, name: "Kasun Perera", email: "kasun@lassayala.com", role: "Lead Leopard Naturalist", phone: "+94 77 458 9012", status: "On Safari" },
    { id: 3, name: "Nuwan Bandara", email: "nuwan@lassayala.com", role: "Senior Wildlife Tracker", phone: "+94 77 341 5567", status: "On Safari" }
  ]);

  useEffect(() => {
    const token = localStorage.getItem('owner_token');
    if (!token) {
      navigate('/erp/login', { replace: true });
      return;
    }

    const loadOperations = async () => {
      try {
        const [bookingsResponse, fleetResponse, inquiriesResponse, packagesResponse] = await Promise.all([
          getOwnerBookings(),
          getFleet(),
          getOwnerInquiries(),
          getPackages(),
        ]);

        const bookingData = bookingsResponse.data?.data;
        const fleetData = fleetResponse.data?.data;
        const inquiryData = inquiriesResponse.data?.data;
        const packageData = packagesResponse.data?.data;

        if (Array.isArray(bookingData)) {
          setBookings(bookingData.map((booking) => ({
            id: booking.id,
            ref: booking.booking_ref,
            customer: booking.customer_name,
            phone: booking.customer_phone,
            date: booking.safari_date,
            time_slot: booking.package?.time_slot || 'Not specified',
            package: booking.package?.name || 'Unknown package',
            pickup: booking.pickup_location,
            guests: booking.guest_count,
            vehicle_id: booking.jeep_id,
            status: booking.status,
          })));
        }

        if (Array.isArray(fleetData)) {
          setFleet(fleetData.map((jeep) => ({
            id: jeep.id,
            plate: jeep.vehicle_number,
            model: jeep.jeep_type?.replaceAll('_', ' '),
            driver: jeep.driver_name,
            seats: 6,
            status: jeep.status,
            dwc_permit: 'Valid',
          })));
        }

        if (Array.isArray(inquiryData)) {
          setInquiries(inquiryData.map((inquiry) => ({
            ...inquiry,
            date: inquiry.created_at?.slice(0, 10) || '',
          })));
        }

        if (Array.isArray(packageData)) {
          setPackages(packageData);
        }
      } catch (error) {
        const message = error.response?.status === 401
          ? 'Your ERP session is invalid. Please log in again.'
          : 'Could not load live ERP data.';
        addToast(message, 'error');

        if (error.response?.status === 401) {
          localStorage.removeItem('owner_token');
          navigate('/erp/login', { replace: true });
        }
      } finally {
        setPackagesLoading(false);
      }
    };

    loadOperations();
  }, [addToast, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('owner_token');
    addToast('Logged out of Lassa Operations Terminal', 'info');
    navigate('/erp/login');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
    { id: 'fleet', label: 'Safari Fleet', icon: Truck },
    { id: 'packages', label: 'Packages', icon: Compass },
    { id: 'inquiries', label: 'Inquiries', icon: FileText },
    { id: 'users', label: 'Staff & Trackers', icon: Users },
  ];

  // Clean phone number format and open WhatsApp chat in a new tab
  const handleWhatsAppReply = (inquiry) => {
    // Strip all non-numeric characters except leading '+'
    let cleanPhone = inquiry.phone.replace(/[^0-9]/g, '');

    // Default to Sri Lanka country code (94) if typed with local leading 0
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '94' + cleanPhone.substring(1);
    }

    const message = encodeURIComponent(
      `Hello ${inquiry.name}, thank you for contacting Yala Safari regarding "${inquiry.subject}". How can we help you plan your safari experience?`
    );

    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  // Toggle resolved state
  const handleToggleResolve = async (id) => {
    try {
      await toggleInquiryResolved(id);
    } catch {
      // Allow optimistic fallback for local preview
    }

    setInquiries((prev) =>
      prev.map((iq) => (iq.id === id ? { ...iq, is_resolved: !iq.is_resolved } : iq))
    );
    addToast('Inquiry status updated', 'success');
  };

  const [fleetModalOpen, setFleetModalOpen] = useState(false);
  const [editingJeep, setEditingJeep] = useState(null);
  const [fleetForm, setFleetForm] = useState({
    vehicle_number: '',
    jeep_type: 'Luxury_Modified_4x4',
    driver_name: '',
    driver_phone: '',
    status: 'Available',
  });

  const openAddJeepModal = () => {
    setEditingJeep(null);
    setFleetForm({
      vehicle_number: '',
      jeep_type: 'Luxury_Modified_4x4',
      driver_name: '',
      driver_phone: '',
      status: 'Available',
    });
    setFleetModalOpen(true);
  };

  const openEditJeepModal = (jeep) => {
    setEditingJeep(jeep);
    setFleetForm({
      vehicle_number: jeep.vehicle_number || jeep.plate || '',
      jeep_type: jeep.jeep_type || jeep.model || 'Luxury_Modified_4x4',
      driver_name: jeep.driver_name || jeep.driver || '',
      driver_phone: jeep.driver_phone || '',
      status: jeep.status === 'Active' ? 'Available' : jeep.status,
    });
    setFleetModalOpen(true);
  };

  const handleFleetFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingJeep) {
        const res = await updateJeep(editingJeep.id, fleetForm);
        setFleet((prev) =>
          prev.map((item) =>
            item.id === editingJeep.id
              ? {
                  ...item,
                  ...res.data.data,
                  plate: res.data.data.vehicle_number,
                  model: res.data.data.jeep_type,
                  driver: res.data.data.driver_name,
                }
              : item
          )
        );
        addToast('Jeep details updated successfully', 'success');
      } else {
        const res = await createJeep(fleetForm);
        const newJeep = {
          ...res.data.data,
          plate: res.data.data.vehicle_number,
          model: res.data.data.jeep_type,
          driver: res.data.data.driver_name,
          seats: 6,
        };
        setFleet((prev) => [...prev, newJeep]);
        addToast('New 4x4 added to Yala Safari fleet', 'success');
      }
      setFleetModalOpen(false);
    } catch {
      addToast('Failed to save jeep. Check unique vehicle number or connection.', 'error');
    }
  };

  const handleQuickStatusToggle = async (jeep, newStatus) => {
    try {
      await updateJeep(jeep.id, { status: newStatus });
      setFleet((prev) =>
        prev.map((item) => (item.id === jeep.id ? { ...item, status: newStatus } : item))
      );
      addToast(`${jeep.vehicle_number || jeep.plate} status changed to ${newStatus}`, 'success');
    } catch {
      addToast('Error updating vehicle status', 'error');
    }
  };

  const [editingPackage, setEditingPackage] = useState(null);
  const [newPrice, setNewPrice] = useState('');
  const [priceModalOpen, setPriceModalOpen] = useState(false);

  // Open modal with current package price
  const openEditPriceModal = (pkg) => {
    setEditingPackage(pkg);
    setNewPrice(pkg.base_price || pkg.price);
    setPriceModalOpen(true);
  };

  // Submit updated price to Laravel API
  const handlePriceUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingPackage || !newPrice) return;

    try {
      await updatePackagePrice(editingPackage.id, {
        base_price: Number(newPrice),
      });

      // Update local state so UI updates immediately
      setPackages((prev) =>
        prev.map((item) =>
          item.id === editingPackage.id
            ? { ...item, base_price: Number(newPrice), price: Number(newPrice) }
            : item
        )
      );

      addToast(`Updated price for ${editingPackage.name} to LKR ${Number(newPrice).toLocaleString()}`, 'success');
      setPriceModalOpen(false);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save package price.';
      addToast(message, 'error');
    }
  };

  return (
    <div className="flex h-screen bg-[#fcfcfd] text-slate-800 font-poppins overflow-hidden">
      
      {/* 1. SIDEBAR */}
      <aside 
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-slate-200 transition-all duration-300 flex flex-col justify-between select-none z-30 flex-shrink-0`}
      >
        <div>
          {/* Brand Logo Header */}
          <div className="p-5 flex items-center gap-3 border-b border-slate-100">
            <img
              src="https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=120&q=80"
              alt="Yala Leopard"
              className="w-10 h-10 rounded-xl object-cover shadow-sm flex-shrink-0"
            />
            {sidebarOpen && (
              <div className="overflow-hidden leading-tight">
                <h2 className="font-bold text-sm text-slate-900 truncate">Lassa Yala ERP</h2>
                <span className="text-[11px] text-slate-400">Operations Desk</span>
              </div>
            )}
          </div>

          {/* Nav List */}
          <div className="p-3">
            {sidebarOpen && (
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
                Main Menu
              </p>
            )}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive 
                        ? 'text-slate-900 bg-slate-100 font-bold' 
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-slate-900' : 'text-slate-500'}`} />
                    {sidebarOpen && <span>{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 text-xs text-slate-500 space-y-3">
          {sidebarOpen ? (
            <>
              <div className="flex items-center justify-between px-2 text-xs">
                <span>Theme</span>
                <button className="p-1 text-slate-500 hover:text-slate-900 transition-colors">
                  <Sun className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-2 py-1.5 text-xs text-slate-600 hover:text-red-600 transition-colors font-medium"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>

              <div className="px-2 pt-1 border-t border-slate-100 text-[11px] text-slate-400 truncate font-mono">
                admin@yala.com
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <button onClick={handleLogout} title="Logout" className="text-slate-500 hover:text-red-600">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        
        {/* Top Header */}
        <header className="px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-white text-slate-600 transition-colors"
              title="Toggle Sidebar"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
            <a 
              href="/" 
              target="_blank" 
              rel="noreferrer" 
              className="text-xs text-slate-400 hover:text-slate-700 flex items-center gap-1 font-medium transition-colors"
            >
              <span>View Customer Portal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </header>

        {/* Content Views */}
        <main className="px-8 pb-12">
          
          {/* VIEW 1: DASHBOARD OVERVIEW */}
          {currentView === 'dashboard' && (
            <div className="space-y-8">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>

              {/* Exact 4 Cards from Reference */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                
                {/* Total Inquiries */}
                <div 
                  onClick={() => setCurrentView('inquiries')}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow transition-all cursor-pointer flex flex-col justify-between min-h-[140px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600">Total Inquiries</span>
                    <FileText className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-3xl font-black text-slate-900 mt-4">{inquiries.length}</p>
                </div>

                {/* Total Packages */}
                <div 
                  onClick={() => setCurrentView('packages')}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow transition-all cursor-pointer flex flex-col justify-between min-h-[140px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600">Total Packages</span>
                    <Compass className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-3xl font-black text-slate-900 mt-4">{packages.length}</p>
                </div>

                {/* Total Bookings */}
                <div 
                  onClick={() => setCurrentView('bookings')}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow transition-all cursor-pointer flex flex-col justify-between min-h-[140px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600">Total Bookings</span>
                    <CalendarCheck className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-3xl font-black text-slate-900 mt-4">{bookings.length}</p>
                </div>

                {/* Admin Users */}
                <div 
                  onClick={() => setCurrentView('users')}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow transition-all cursor-pointer flex flex-col justify-between min-h-[140px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-600">Admin Users</span>
                    <UserCheck className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-3xl font-black text-slate-900 mt-4">{trackers.length}</p>
                </div>

              </div>

              {/* Quick Game Drive Dispatch Table */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Upcoming Game Drives</h2>
                    <span className="text-xs text-slate-400">Assigned 4x4 vehicles & Palatupana gate schedules</span>
                  </div>
                  <button 
                    onClick={() => setCurrentView('bookings')}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                  >
                    Open Dispatch Desk &rarr;
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-600">
                    <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Ref</th>
                        <th className="py-3 px-4">Guest</th>
                        <th className="py-3 px-4">Date & Slot</th>
                        <th className="py-3 px-4">Package</th>
                        <th className="py-3 px-4">Assigned Jeep</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {bookings.map((b) => {
                        const assignedJeep = fleet.find((f) => f.id === b.vehicle_id);
                        return (
                          <tr key={b.id} className="hover:bg-slate-50/60">
                            <td className="py-3 px-4 font-mono font-bold text-slate-900">{b.ref}</td>
                            <td className="py-3 px-4">{b.customer}</td>
                            <td className="py-3 px-4">{b.date} ({b.time_slot.split(' ')[0]})</td>
                            <td className="py-3 px-4">{b.package}</td>
                            <td className="py-3 px-4 font-mono text-[11px]">
                              {assignedJeep ? `${assignedJeep.plate} (${assignedJeep.driver})` : <span className="text-amber-600 font-bold">Unassigned</span>}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                                b.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                              }`}>
                                {b.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: BOOKINGS DISPATCH */}
          {currentView === 'bookings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Game Drive Reservations</h1>
                <span className="text-xs text-slate-500 font-semibold">{bookings.length} Total Bookings</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-6">Reference</th>
                      <th className="py-3.5 px-6">Guest Contact</th>
                      <th className="py-3.5 px-6">Safari Date</th>
                      <th className="py-3.5 px-6">Package & Pickup</th>
                      <th className="py-3.5 px-6">Assigned Vehicle</th>
                      <th className="py-3.5 px-6">Status Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50/60">
                        <td className="py-4 px-6 font-mono font-bold text-slate-900">{b.ref}</td>
                        <td className="py-4 px-6">
                          <strong className="text-slate-900 block">{b.customer}</strong>
                          <a href={`tel:${b.phone}`} className="text-amber-600 hover:underline flex items-center gap-1 mt-0.5 font-medium">
                            <Phone className="w-3 h-3" />
                            <span>{b.phone}</span>
                          </a>
                        </td>
                        <td className="py-4 px-6">
                          <span className="font-bold text-slate-900 block">{b.date}</span>
                          <span className="text-[11px] text-slate-400">{b.time_slot}</span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-slate-900 font-semibold block">{b.package}</span>
                          <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-emerald-600" />
                            {b.pickup} ({b.guests} Guests)
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <select
                            value={b.vehicle_id || ''}
                            onChange={async (e) => {
                              const vId = Number(e.target.value) || null;
                              try {
                                await assignVehicle(b.id, vId);
                              } catch {
                                addToast(`Could not assign a jeep for ${b.ref}`, 'error');
                                return;
                              }
                              setBookings((prev) =>
                                prev.map((item) => (item.id === b.id ? { ...item, vehicle_id: vId } : item))
                              );
                              addToast(`Jeep assigned for ${b.ref}`, 'success');
                            }}
                            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 focus:outline-none"
                          >
                            <option value="">-- Unassigned --</option>
                            {fleet.map((v) => (
                              <option key={v.id} value={v.id}>
                                {v.plate} ({v.driver})
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-4 px-6">
                          <select
                            value={b.status}
                            onChange={async (e) => {
                              const newStatus = e.target.value;
                              try {
                                await updateBookingStatus(b.id, newStatus);
                              } catch {
                                addToast(`Could not update ${b.ref}`, 'error');
                                return;
                              }
                              setBookings((prev) =>
                                prev.map((item) => (item.id === b.id ? { ...item, status: newStatus } : item))
                              );
                              addToast(`Updated #${b.ref} to ${newStatus}`, 'success');
                            }}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold border focus:outline-none ${
                              b.status === 'Confirmed'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : b.status === 'Pending'
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-slate-100 text-slate-800 border-slate-300'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW 3: SAFARI FLEET */}
          {currentView === 'fleet' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 tracking-tight">4x4 Modified Fleet</h1>
                  <span className="text-xs text-slate-400">Manage safari vehicles, assigned drivers, and maintenance</span>
                </div>
                <button
                  onClick={openAddJeepModal}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-primary hover:bg-[#1b3b26] text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Jeep</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {fleet.map((v) => {
                  const plateDisplay = v.vehicle_number || v.plate;
                  const driverDisplay = v.driver_name || v.driver;
                  const typeDisplay = v.jeep_type || v.model;
                  const isAvailable = v.status === 'Available' || v.status === 'Active';
                  const isMaintenance = v.status === 'Maintenance';

                  return (
                    <div key={v.id} className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                            {plateDisplay}
                          </span>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            isAvailable
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : isMaintenance
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {v.status}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">{typeDisplay}</h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Driver: <strong className="text-slate-800">{driverDisplay}</strong>
                        </p>
                        {v.driver_phone && (
                          <p className="text-xs text-slate-500 mt-0.5">
                            Phone: <a href={`tel:${v.driver_phone}`} className="text-secondary hover:underline font-mono">{v.driver_phone}</a>
                          </p>
                        )}
                        <p className="text-xs text-slate-500 mt-0.5">
                          Capacity: <strong className="text-slate-700">{v.passenger_capacity || v.seats || 6} Guests</strong>
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 font-semibold">Quick Status:</span>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => handleQuickStatusToggle(v, 'Available')}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                isAvailable ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                              }`}
                            >
                              Available
                            </button>
                            <button
                              onClick={() => handleQuickStatusToggle(v, 'Maintenance')}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                isMaintenance ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                              }`}
                            >
                              Maintenance
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => openEditJeepModal(v)}
                          className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit Vehicle / Driver Details</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}


          {/* VIEW 4: PACKAGES */}
          {currentView === 'packages' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Safari Packages & Tariffs</h1>
                  <span className="text-xs text-slate-400">Live booking rates shown on customer portal</span>
                </div>
                <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
                  {packages.length} Active Packages
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {packagesLoading && (
                  <div className="md:col-span-3 py-12 text-center text-sm text-slate-400">
                    Loading current package prices...
                  </div>
                )}
                {packages.map((pkg) => {
                  const currentPrice = Number(pkg.base_price || pkg.price || 0);

                  return (
                    <div key={pkg.id} className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">{pkg.gate || 'Palatupana'}</span>
                          <span className="text-[11px] font-mono font-semibold text-slate-400">{pkg.time_slot || 'Standard'}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm mt-1">{pkg.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">Duration: {pkg.duration_hours ? `${pkg.duration_hours} Hours` : pkg.duration}</p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-slate-400 font-semibold">Base Tariff:</span>
                          <span className="text-lg font-black text-slate-900">
                            LKR {currentPrice.toLocaleString()}
                          </span>
                        </div>

                        {/* Owner Price Edit Trigger Button */}
                        <button
                          onClick={() => openEditPriceModal(pkg)}
                          className="w-full flex items-center justify-center gap-1.5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5 text-secondary" />
                          <span>Change Price</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VIEW 5: INQUIRIES */}
          {currentView === 'inquiries' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Customer Inquiries</h1>
                <span className="text-xs text-slate-500 font-semibold">{inquiries.length} Inquiries Received</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-6">Date</th>
                      <th className="py-3.5 px-6">Guest Name</th>
                      <th className="py-3.5 px-6">Email Address</th>
                      <th className="py-3.5 px-6">Phone</th>
                      <th className="py-3.5 px-6">Subject & Message</th>
                      <th className="py-3.5 px-6">Status</th>
                      <th className="py-3.5 px-6 text-right">Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {inquiries.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-10 text-slate-400">
                          No inquiries received yet.
                        </td>
                      </tr>
                    ) : (
                      inquiries.map((iq) => (
                        <tr key={iq.id} className={`hover:bg-slate-50/60 transition-colors ${iq.is_resolved ? 'bg-slate-50/40 opacity-70' : ''}`}>
                          <td className="py-4 px-6 font-mono text-slate-500 text-[11px] whitespace-nowrap">
                            {iq.created_at ? new Date(iq.created_at).toLocaleDateString() : iq.date || 'Recent'}
                          </td>
                          <td className="py-4 px-6 font-semibold text-slate-900 whitespace-nowrap">
                            {iq.name}
                          </td>
                          <td className="py-4 px-6 text-slate-600">
                            <a href={`mailto:${iq.email}`} className="hover:underline">
                              {iq.email}
                            </a>
                          </td>
                          <td className="py-4 px-6 font-mono whitespace-nowrap">
                            {iq.phone}
                          </td>
                          <td className="py-4 px-6 max-w-xs">
                            <strong className="text-slate-800 block text-xs">{iq.subject}</strong>
                            {iq.message && (
                              <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5" title={iq.message}>
                                {iq.message}
                              </p>
                            )}
                          </td>
                          <td className="py-4 px-6 whitespace-nowrap">
                            <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${
                              iq.is_resolved
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}>
                              {iq.is_resolved ? 'Resolved' : 'Pending'}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              {/* WhatsApp Reply Button */}
                              <button
                                onClick={() => handleWhatsAppReply(iq)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors text-[11px] font-semibold border border-emerald-200"
                                title="Reply via WhatsApp"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </button>

                              {/* Toggle Handled/Resolved */}
                              <button
                                onClick={() => handleToggleResolve(iq.id)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors border ${
                                  iq.is_resolved
                                    ? 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-200'
                                    : 'bg-primary text-white hover:bg-[#1b3b26] border-transparent'
                                }`}
                                title={iq.is_resolved ? 'Mark as Unresolved' : 'Mark as Handled'}
                              >
                                <CheckCheck className="w-3.5 h-3.5" />
                                <span>{iq.is_resolved ? 'Undo' : 'Resolve'}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW 6: USERS / STAFF */}
          {currentView === 'users' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Staff & Certified Naturalists</h1>
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3.5 px-6">Staff Member</th>
                      <th className="py-3.5 px-6">Email</th>
                      <th className="py-3.5 px-6">Phone (Duty Contact)</th>
                      <th className="py-3.5 px-6">Designation / Role</th>
                      <th className="py-3.5 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {trackers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/60">
                        <td className="py-4 px-6 font-semibold text-slate-900">{u.name}</td>
                        <td className="py-4 px-6 text-slate-600">{u.email}</td>
                        <td className="py-4 px-6 font-mono">{u.phone}</td>
                        <td className="py-4 px-6 font-semibold text-slate-800">{u.role}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded-md font-bold text-[11px] ${
                            u.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ADD / EDIT FLEET MODAL */}
      {fleetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 font-poppins">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setFleetModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-lg font-bold text-slate-900 mb-1">
              {editingJeep ? 'Edit Safari Jeep' : 'Add New Safari Jeep'}
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Update fleet vehicle registry and driver contact information.
            </p>

            <form onSubmit={handleFleetFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Vehicle Number / Plate
                </label>
                <input
                  type="text"
                  required
                  placeholder="SP-NC-4021"
                  value={fleetForm.vehicle_number}
                  onChange={(e) => setFleetForm({ ...fleetForm, vehicle_number: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-secondary font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Jeep Type / Model
                </label>
                <input
                  type="text"
                  required
                  placeholder="Luxury_Modified_4x4"
                  value={fleetForm.jeep_type}
                  onChange={(e) => setFleetForm({ ...fleetForm, jeep_type: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Assigned Driver / Tracker Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Kasun Perera"
                  value={fleetForm.driver_name}
                  onChange={(e) => setFleetForm({ ...fleetForm, driver_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Driver Contact Phone
                </label>
                <input
                  type="text"
                  required
                  placeholder="+94771234567"
                  value={fleetForm.driver_phone}
                  onChange={(e) => setFleetForm({ ...fleetForm, driver_phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-secondary font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Operational Status
                </label>
                <select
                  value={fleetForm.status}
                  onChange={(e) => setFleetForm({ ...fleetForm, status: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-secondary font-semibold text-slate-700"
                >
                  <option value="Available">Available</option>
                  <option value="On_Safari">On Safari</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setFleetModalOpen(false)}
                  className="flex-1 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-primary hover:bg-[#1b3b26] text-white rounded-xl font-bold shadow-md transition-all"
                >
                  {editingJeep ? 'Save Changes' : 'Add Vehicle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHANGE PRICE MODAL */}
      {priceModalOpen && editingPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 font-poppins">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setPriceModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2 text-secondary">
              <Tag className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Tariff Adjustment</span>
            </div>

            <h2 className="text-lg font-bold text-slate-900 mb-1">
              Update Safari Price
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              {editingPackage.name}
            </p>

            <form onSubmit={handlePriceUpdateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  New Base Price (LKR)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="500"
                    min="1000"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-secondary font-mono"
                  />
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">
                    LKR
                  </span>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPriceModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-primary hover:bg-[#1b3b26] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Update Tariff</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
