import React from 'react';

export default function Skills({ data }) {
  return (
    <section id="skills" className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-black tracking-tighter text-black mb-16 text-center">{data.heading}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {data.categories.map((category, i) => (
            <div key={i} className="bg-black/5 p-6 rounded-2xl border border-black/10">
              <h3 className="text-xl font-black text-black mb-4 uppercase tracking-wider">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, j) => (
                  <span key={j} className="px-3 py-1.5 text-xs font-medium rounded-full text-black bg-white border border-black">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="py-6 bg-white overflow-hidden my-12">
        <div className="overflow-hidden relative w-full group">
          <div className="animate-marquee-track items-center whitespace-nowrap">
            {[...data.technologies, ...data.technologies].map((tech, index) => (
              <div
                key={`tech-${index}`}
                className="flex flex-col items-center justify-center gap-2 px-6 py-4 mr-10 rounded-2xl transition-transform hover:scale-110 min-w-[110px] shrink-0"
              >
                {tech.icon && <img src={tech.icon} alt={tech.name} className="w-8 h-8 object-contain" />}
                <span className="text-black font-bold uppercase tracking-wider text-[11px] text-center">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
