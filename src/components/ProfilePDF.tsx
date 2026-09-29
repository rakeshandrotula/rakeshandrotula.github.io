import React from 'react';

export default function ProfilePDF() {
  return (
    <section className="py-12">
      <h2 className="text-3xl font-semibold text-cloud-900 mb-8">Executive Profile</h2>
      <div className="glass-panel w-full aspect-[3/4] md:aspect-video rounded-2xl overflow-hidden shadow-xl border border-cloud-200">
        <iframe
          src="/Rakesh Androtula_Excutive Profile.pdf"
          className="w-full h-full border-none"
          title="Executive Profile PDF"
        />
      </div>
    </section>
  );
}
