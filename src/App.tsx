import React from 'react';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Projects from './components/Projects';
import LinkedInPosts from './components/LinkedInPosts';
import ProfilePDF from './components/ProfilePDF';
import Contact from './components/Contact';
import BeyondWork from './components/BeyondWork';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cloud-50 selection:bg-blue-500/30 selection:text-blue-900 relative overflow-hidden">
      {/* Background ambient light effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/40 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-sky-200/40 blur-[120px]"></div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20 space-y-24 md:space-y-28 relative z-10">
        <Hero />
        <CaseStudies />
        <Experience />
        <Expertise />
        <Projects />
        <LinkedInPosts />
        <ProfilePDF />
        <Contact />
        <BeyondWork />
      </main>
      <Footer />
    </div>
  );
}

export default App;
