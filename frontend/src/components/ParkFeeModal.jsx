import React from 'react';
import { X, Info, ShieldAlert } from 'lucide-react';

export default function ParkFeeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm font-poppins">
      <div className="bg-card-white border border-slate-200 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-primary px-6 py-4 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-secondary" />
            <h3 className="font-playfair text-base font-bold">Yala Park Ticket Guidelines</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs text-slate-600">
          <p className="leading-relaxed">
            As mandated by the <strong className="text-primary">Department of Wildlife Conservation (DWC)</strong>, park entrance tickets are issued separately at the Palatupana or Katagamuwa counters on the day of the drive.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
            <h4 className="font-playfair text-xs font-bold text-primary uppercase tracking-wider">Estimated Government Tariffs</h4>
            <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
              <span>Foreign Adult (Per Person)</span>
              <strong className="text-primary font-mono">~$40 – $45 USD</strong>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
              <span>Foreign Child (6–12 Yrs)</span>
              <strong className="text-primary font-mono">~$20 – $25 USD</strong>
            </div>
            <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
              <span>Local Sri Lankan Adult</span>
              <strong className="text-primary font-mono">LKR 300</strong>
            </div>
            <div className="flex justify-between">
              <span>Vehicle Service & Entry Tax</span>
              <strong className="text-primary font-mono">LKR 1,500 – 2,500</strong>
            </div>
          </div>

          <div className="flex gap-2.5 p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900">
            <ShieldAlert className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              <strong>Logistics Note:</strong> Your safari jeep driver will wait in the early morning permit line on your behalf. You only pay the exact printed ticket value directly at the counter.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-primary hover:bg-slate-900 text-white text-xs font-bold px-5 py-2 rounded-xl transition-all"
          >
            Understood
          </button>
        </div>

      </div>
    </div>
  );
}