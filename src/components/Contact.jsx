import React from 'react';

const contactLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/BRNSwarup',
    external: true,
    bg: 'radial-gradient(circle at 35% 28%, #52525b 0%, #27272a 48%, #09090b 100%)',
    shadow: '0 18px 30px -8px rgba(0,0,0,0.45), inset 0 -10px 16px rgba(0,0,0,0.65), inset 0 4px 8px rgba(255,255,255,0.45), inset 4px 0 10px rgba(0,0,0,0.35), inset -4px 0 10px rgba(0,0,0,0.35)',
    svg: (
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/b-r-n-swarup',
    external: true,
    bg: 'radial-gradient(circle at 35% 28%, #38bdf8 0%, #0a66c2 48%, #00356b 100%)',
    shadow: '0 18px 30px -8px rgba(10,102,194,0.48), inset 0 -10px 16px rgba(0,28,64,0.55), inset 0 4px 8px rgba(255,255,255,0.55), inset 4px 0 10px rgba(0,30,70,0.3), inset -4px 0 10px rgba(0,30,70,0.3)',
    svg: (
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/917075157392?text=Hello%20I%20visited%20your%20portfolio!',
    external: true,
    bg: 'radial-gradient(circle at 35% 28%, #6ee7b7 0%, #25D366 48%, #0b6b4c 100%)',
    shadow: '0 18px 30px -8px rgba(37,211,102,0.48), inset 0 -10px 16px rgba(6,68,46,0.55), inset 0 4px 8px rgba(255,255,255,0.55), inset 4px 0 10px rgba(6,68,46,0.28), inset -4px 0 10px rgba(6,68,46,0.28)',
    svg: (
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m5.75 14.01c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
    ),
  },
  {
    name: 'Email',
    href: 'mailto:bswarup2222@gmail.com',
    external: false,
    bg: 'radial-gradient(circle at 35% 28%, #ff6b6b 0%, #e11d1d 48%, #8f0a0a 100%)',
    shadow: '0 18px 30px -8px rgba(225,29,29,0.5), inset 0 -10px 16px rgba(105,5,5,0.6), inset 0 4px 8px rgba(255,255,255,0.55), inset 4px 0 10px rgba(105,5,5,0.3), inset -4px 0 10px rgba(105,5,5,0.3)',
    svg: (
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
    ),
  },
];

export default function Contact({ data }) {
  const contactLinks = [
    {
      name: 'GitHub',
      href: data.github,
      external: true,
      bg: 'radial-gradient(circle at 35% 28%, #52525b 0%, #27272a 48%, #09090b 100%)',
      shadow: '0 18px 30px -8px rgba(0,0,0,0.45), inset 0 -10px 16px rgba(0,0,0,0.65), inset 0 4px 8px rgba(255,255,255,0.45), inset 4px 0 10px rgba(0,0,0,0.35), inset -4px 0 10px rgba(0,0,0,0.35)',
      svg: (
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      ),
    },
    {
      name: 'LinkedIn',
      href: data.linkedin,
      external: true,
      bg: 'radial-gradient(circle at 35% 28%, #38bdf8 0%, #0a66c2 48%, #00356b 100%)',
      shadow: '0 18px 30px -8px rgba(10,102,194,0.48), inset 0 -10px 16px rgba(0,28,64,0.55), inset 0 4px 8px rgba(255,255,255,0.55), inset 4px 0 10px rgba(0,30,70,0.3), inset -4px 0 10px rgba(0,30,70,0.3)',
      svg: (
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      ),
    },
    {
      name: 'WhatsApp',
      href: data.whatsapp,
      external: true,
      bg: 'radial-gradient(circle at 35% 28%, #6ee7b7 0%, #25D366 48%, #0b6b4c 100%)',
      shadow: '0 18px 30px -8px rgba(37,211,102,0.48), inset 0 -10px 16px rgba(6,68,46,0.55), inset 0 4px 8px rgba(255,255,255,0.55), inset 4px 0 10px rgba(6,68,46,0.28), inset -4px 0 10px rgba(6,68,46,0.28)',
      svg: (
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m5.75 14.01c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
      ),
    },
    {
      name: 'Email',
      href: `mailto:${data.email}`,
      external: false,
      bg: 'radial-gradient(circle at 35% 28%, #ff6b6b 0%, #e11d1d 48%, #8f0a0a 100%)',
      shadow: '0 18px 30px -8px rgba(225,29,29,0.5), inset 0 -10px 16px rgba(105,5,5,0.6), inset 0 4px 8px rgba(255,255,255,0.55), inset 4px 0 10px rgba(105,5,5,0.3), inset -4px 0 10px rgba(105,5,5,0.3)',
      svg: (
        <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
      ),
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-white relative">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-5xl font-black tracking-tighter text-black mb-8">{data.heading}</h2>
        <p className="text-xl text-gray-800 mb-10 leading-relaxed">{data.subtitle}</p>
        <div className="space-y-6">
          {/* Connect With Me - 3D Glossy Squircle Icons */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {contactLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-label={item.name}
                className="group flex flex-col items-center gap-2.5"
              >
                <div
                  className="relative w-18 h-18 sm:w-18 sm:h-18 rounded-[20px] sm:rounded-[24px] flex items-center justify-center overflow-hidden group-hover:-translate-y-2 group-hover:scale-105 group-active:translate-y-0.5 group-active:scale-95 transition-all duration-300"
                  style={{ background: item.bg, boxShadow: item.shadow }}
                >
                  {/* Top curved specular rim reflection */}
                  <div className="absolute top-[5px] left-[14%] right-[14%] h-5 rounded-t-[24px] border-t-[3px] border-white/85 opacity-90 pointer-events-none" />
                  {/* Soft studio gloss */}
                  <div className="absolute inset-x-1 top-1 h-1/2 rounded-t-[24px] bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none" />
                  {/* Raised 3D white glyph */}
                  <svg
                    className="relative z-10 w-10 h-10 sm:w-9 sm:h-9 text-white drop-shadow-[0_4px_6px_rgba(0,0,0,0.38)]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    {item.svg}
                  </svg>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-black/80">
                  {item.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
