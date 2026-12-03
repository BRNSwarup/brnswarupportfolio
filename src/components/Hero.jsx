import React, { useState, useEffect } from 'react';

function TypingRole({ roles, typingSpeed = 80, deletingSpeed = 45, pauseMs = 1500 }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentRole.slice(0, prev.length - 1)
              : currentRole.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, roles, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
    </span>
  );
}

export default function Hero({ heroSlotRef, data }) {
  return (
    <section id="home" className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-8 md:p-10">
      {/* Subtle Giant Watermark Layer */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0">
        <span className="font-heading font-black text-[18vw] leading-[0.8] tracking-[-0.05em] uppercase text-black opacity-[0.03] text-center">
          {data.watermark}
        </span>
      </div>

      {/* Big Background Text Layer - Behind 3D Object (Desktop) */}
      <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none select-none z-10 px-4">
        <h1 className="font-heading font-black text-[7vw] leading-[0.85] tracking-[-0.04em] uppercase text-black text-center -translate-y-16">
          {data.title}
        </h1>
      </div>

      {/* Centered 3D Spline Slot - In Front of BRNSWARUP on Desktop */}
      <div className="relative z-20 flex items-center justify-center pointer-events-none select-none -mt-70 pl-18 sm:-mt-60 md:mt-0 md:ml-10">
        <div
          className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[380px] md:h-[380px] rounded-full -z-10 translate-y-12 sm:translate-y-16"
          style={{ background: 'radial-gradient(circle, rgba(0,0,0,0.14) 0%, transparent 70%)' }}
        />
        <div
          ref={heroSlotRef}
          className="w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] md:w-[540px] md:h-[540px] pointer-events-none select-none"
        />
      </div>

      {/* Foreground Side Text & Bubble Resume Button */}
      <div className="absolute inset-0 z-30 max-w-[1400px] mx-auto px-6 sm:px-8 flex flex-col justify-end pb-35 sm:pb-14 md:pb-40 pointer-events-none md:ml-10">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 w-full md:max-w-md pointer-events-auto text-center md:text-left mx-auto md:mx-0">
          {/* Mobile Title - Below 3D Object, Above Subtitle */}
          <h1 className="md:hidden font-heading font-black text-[7vw] sm:text-5xl leading-[0.9] tracking-[-0.04em] uppercase text-black mb-2">
            {data.title}
          </h1>

          <h3 className="font-heading font-extrabold text-base sm:text-xl md:text-2xl tracking-tight uppercase mb-4 text-black text-bubble min-h-[1.75rem] sm:min-h-[2rem]">
            <TypingRole roles={data.roles} />
          </h3>

          <div className="flex gap-3 justify-center md:justify-start items-center">
            <a
              href={data.resumeHref}
              className="relative overflow-hidden inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-[0_10px_25px_rgba(0,0,0,0.22),inset_0_2px_4px_rgba(255,255,255,0.25)] hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              {data.resumeText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
