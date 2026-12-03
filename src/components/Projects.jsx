import React from 'react';
import CardSpread from './CardSpread';

export default function Projects({ data }) {
  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center py-14 sm:py-16 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl w-full mx-auto flex flex-col items-center">
        <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-black mb-8 sm:mb-10 text-center">{data.heading}</h2>
        <div className="w-full flex justify-center items-center">
          <CardSpread projects={data.items} cardWidth={245} cardHeight={360} />
        </div>
      </div>
    </section>
  );
}
