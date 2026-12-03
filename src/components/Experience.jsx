import React from 'react';

export default function Experience({ data }) {
  return (
    <section id="experience" className="py-24 px-6 bg-white relative">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-black tracking-tighter text-black mb-16 text-center">{data.heading}</h2>
        <div className="space-y-12">
          {data.items.map((exp, idx) => (
            <div key={idx} className="relative pl-12">
              <div className="absolute left-0 top-0 w-2 h-2 rounded-full bg-black"></div>
              <div className="absolute left-0 top-2 w-0.5 h-full bg-black/20"></div>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-black mb-1">{exp.role}</h3>
                  <p className="text-black font-medium mb-2">{exp.company}</p>
                  <p className="text-sm text-black/60 uppercase tracking-wider font-semibold">{exp.period}</p>
                </div>
              </div>
              <p className="text-gray-800 leading-relaxed mt-4">{exp.summary}</p>
              {exp.bullets?.length > 0 && (
                <ul className="list-disc list-inside text-gray-800 mt-4 space-y-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
