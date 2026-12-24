import React from 'react';
import data from '@/data.jsx';
import Writing from '@/components/Writing.jsx';

export default function WritingPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <section className="py-16 md:py-24">
        <Writing data={data} />
      </section>
    </main>
  );
}
