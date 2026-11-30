import { Camera } from 'lucide-react';
import { allPhotos } from '../assets/images';

export default function PhotoCredits() {
  return (
    <div className="bg-[#f8fafc] text-primary flex flex-col min-h-screen font-poppins">
      <section className="py-16 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-secondary text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
            <Camera className="w-3.5 h-3.5" />
            Photography
          </span>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold tracking-tight">Photo Credits</h1>
          <p className="mt-4 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Photographs on this site come from Wikimedia Commons, used under Creative Commons licenses, and from Unsplash,
            used under the Unsplash License. Images have been resized and, where noted, cropped.
          </p>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allPhotos.map(({ src, credit, alt = credit.title }) => (
            <li key={credit.source} className="bg-card-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex">
              <img src={src} alt={alt} loading="lazy" className="w-28 h-auto object-cover shrink-0" />
              <div className="p-4 text-xs text-slate-600 leading-relaxed min-w-0">
                <a
                  href={credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary hover:text-secondary break-words"
                >
                  {credit.title}
                </a>
                <p className="mt-1">by {credit.author}</p>
                <a
                  href={credit.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 font-semibold text-secondary hover:text-primary"
                >
                  {credit.license}
                </a>
                {credit.note && <span className="text-slate-400"> · {credit.note}</span>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
