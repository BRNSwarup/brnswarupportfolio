import React from 'react';

export default function About({ aboutSlotRef, data }) {
  return (
    <section id="about" className="py-24 px-6 bg-white relative">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-8 order-2 md:order-1">
            <h2 className="text-4xl font-black tracking-tighter text-black mb-6">{data.heading}</h2>
            <p className="text-gray-800 leading-relaxed text-lg mb-6">{data.bio}</p>
            <div className="flex gap-3 justify-center md:justify-start items-center">
              <a
                href={data.ctaHref}
                className="relative overflow-hidden inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-[0_10px_25px_rgba(0,0,0,0.22),inset_0_2px_4px_rgba(255,255,255,0.25)] hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
              >
                {data.ctaText}
              </a>
            </div>
          </div>
          <div className="md:col-span-4 order-1 md:order-2">
            <div className="relative h-96 flex items-center justify-center">
              <div className="absolute inset-0"></div>
              <div
                ref={aboutSlotRef}
                className="absolute inset-0 m-auto w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
