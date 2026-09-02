import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { RefreshCw, Filter, ShieldCheck, AlertCircle } from 'lucide-react';

export default function OwnerERP() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/erp/bookings');
      setBookings(res.data.data);
    } catch {
      setBookings([
        {
          id: 1,
          booking_ref: 'YAL-2026-A8910',
          customer_name: 'David Miller',
          customer_phone: '+44 7911 123456',
          safari_date: '2026-09-05',
          guest_count: 4,
          total_amount: '25000.00',
          status: 'Confirmed',
          source: 'AI_Agent',
          package: { name: 'Yala Morning Leopard Hunt Safari' }
        },
        {
          id: 2,
          booking_ref: 'YAL-2026-B3411',
          customer_name: 'Nuwan Perera',
          customer_phone: '+94 77 987 1122',
          safari_date: '2026-09-08',
          guest_count: 6,
          total_amount: '45000.00',
          status: 'Pending',
          source: 'Web_Portal',
          package: { name: 'Yala Full-Day Deep Wilderness Safari' }
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`http://127.0.0.1:8000/api/erp/bookings/${id}`, { status: newStatus });
      fetchBookings();
    } catch {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
      );
    }
  };

  const filteredBookings = filter === 'ALL' 
    ? bookings 
    : bookings.filter((b) => b.status === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-xl font-black text-primary flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-secondary" />
            Operations & Fleet ERP Control Center
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage incoming guest bookings, track AI Agent allocations, and adjust statuses.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-card-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-600">
            <Filter className="w-3.5 h-3.5 mr-1 text-slate-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-transparent focus:outline-none font-bold text-primary"
            >
              <option value="ALL">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <button
            onClick={fetchBookings}
            className="flex items-center gap-1.5 bg-primary text-white px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-slate-900 transition-all shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="bg-card-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Ref Code</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Package</th>
                <th className="py-3.5 px-4">Safari Date</th>
                <th className="py-3.5 px-4">Guests</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Source</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-primary">{b.booking_ref}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-primary">{b.customer_name}</p>
                    <p className="text-[11px] text-slate-500">{b.customer_phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{b.package?.name || 'Safari Package'}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">{b.safari_date}</td>
                  <td className="py-3.5 px-4">{b.guest_count} Pax</td>
                  <td className="py-3.5 px-4 font-bold text-primary">
                    LKR {Number(b.total_amount).toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      b.source === 'AI_Agent'
                        ? 'bg-purple-50 text-purple-700 border border-purple-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {b.source}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      b.status === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : b.status === 'Pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <select
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs text-primary focus:outline-none focus:border-secondary font-semibold"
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
    </div>
  );
}