import React from 'react';

export default function WhatsAppButton() {
  const phoneNumber = "94771234567";
  const defaultMessage = encodeURIComponent("Hello Lassa Yala Safari! I would like to inquire about booking a safari game drive.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${defaultMessage}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact Lassa Yala Safari on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-current"
        aria-hidden="true"
      >
        <path d="M16.04 3A12.93 12.93 0 0 0 5.1 22.82L3.2 29l6.34-1.85A12.98 12.98 0 1 0 16.04 3Zm0 23.76a10.75 10.75 0 0 1-5.48-1.5l-.39-.23-3.76 1.1 1.12-3.66-.25-.4a10.77 10.77 0 1 1 8.76 4.69Zm5.9-8.07c-.32-.16-1.91-.94-2.21-1.05-.3-.1-.51-.16-.73.16-.21.33-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.33-.16-1.37-.5-2.61-1.61a9.78 9.78 0 0 1-1.81-2.25c-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.17-.73-1.76-1-2.41-.26-.64-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.4-.3.33-1.13 1.11-1.13 2.7s1.16 3.13 1.32 3.35c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.91-.78 2.18-1.54.27-.75.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37Z" />
      </svg>
    </a>
  );
}


