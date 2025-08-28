"use client";
import Image from "next/image";

export default function MenuBook() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-yellow-900 via-amber-800 to-yellow-700 p-4 space-y-6">
   
      {/* Menu Images */}
      <div className="w-full max-w-2xl flex flex-col items-center space-y-4">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="w-full bg-black rounded-lg overflow-hidden shadow-md">
            <Image
              src={`/nrsmenu/nrsmenu-${String(i + 1).padStart(2, "0")}.png`}
              alt={`Menu Page ${i + 1}`}
              width={600}
              height={800}
              className="object-contain w-full h-auto"
            />
          </div>
        ))}
      </div>

   
    </div>
  );
}
