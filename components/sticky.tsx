"use client";

import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function StickyIcons() {
  return (
    <div className="fixed right-4 bottom-5 flex flex-col gap-1 z-50">
      {/* WhatsApp */}
      <a
        href="https://wa.me/2507892069"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
      >
        <FaWhatsapp size={20} />
      </a>

      {/* Gmail */}
      <a
        href="mailto:needhelp@company.com"
        className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
      >
        <MdEmail size={20} />
      </a>
    </div>
  );
}
