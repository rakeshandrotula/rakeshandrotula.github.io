import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import Experience from './components/Experience';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import LinkedInPosts from './components/LinkedInPosts';
import ProfilePDF from './components/ProfilePDF';
import Contact from './components/Contact';
import BeyondWork from './components/BeyondWork';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ivory-50 text-ink-700 flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 space-y-24 md:space-y-28">
          <CaseStudies />
          <Experience />
          <Expertise />
          <Projects />
          <LinkedInPosts />
          <ProfilePDF />
          <Contact />
          <BeyondWork />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
