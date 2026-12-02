import React, { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header.jsx';
import Hero from './Components/Hero.jsx';
import AboutSection from './Components/AboutSection.jsx';
import ServicesSection from './Components/ServicesSection.jsx';
import ProcessSection from './Components/ProcessSection.jsx';
import Skills from './Components/Skills.jsx';
import Projects from './Components/Projects.jsx';
import Education from './Components/Education.jsx';
import CTABand from './Components/CTABand.jsx';
import Contact from './Components/Contact.jsx';
import Footer from './Components/Footer.jsx';
import ScrollToTop from './Components/ScrollToTop.jsx';
import LoadingScreen from './Components/LoadingScreen.jsx';
import CustomCursor from './Components/CustomCursor.jsx';
import ThemePlayground from './Components/ThemePlayground.jsx';
import FloatingWhatsApp from './Components/FloatingWhatsApp.jsx';
import { ScrollProgressBar, SectionTransition, ConfettiBurst } from './Components/InteractiveEffects.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { projectsData } from './data/projectsData.js';
import './App.css';

const ProjectDetails = lazy(() => import('./Components/ProjectDetails.jsx'));
const NotFound = lazy(() => import('./Components/NotFound.jsx'));

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedNeed, setSelectedNeed] = useState('Website');
  const [burstKey, setBurstKey] = useState(0);
  const keyBufferRef = useRef('');
  const { activeTheme, showToast } = useTheme();

  const triggerEasterEgg = useCallback(() => {
    setBurstKey((k) => k + 1);
    showToast('M1 Unlocked! Med One Solutions magic ✨');
  }, [showToast]);

  // Keyboard Easter Egg: typing "M1" outside form fields
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;
      const ch = e.key.toUpperCase();
      if (ch.length === 1) {
        keyBufferRef.current = (keyBufferRef.current + ch).slice(-2);
        if (keyBufferRef.current === 'M1') {
          keyBufferRef.current = '';
          triggerEasterEgg();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerEasterEgg]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  }, []);

  return (
    <Router>
      <div
        className="min-h-screen w-full overflow-x-hidden transition-colors duration-300"
        style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}
      >
        {/* Top Accent Scroll Progress Bar */}
        <ScrollProgressBar />

        {/* Desktop Custom Cursor */}
        <CustomCursor />

        {/* Easter Egg Confetti / Geometric Burst */}
        <ConfettiBurst
          burstKey={burstKey}
          colors={[activeTheme.accent, activeTheme.accent2, activeTheme.text]}
        />

        {/* Fast Skippable M1 Draw-In Intro */}
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

        <ScrollToTop />

        <Header
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          scrollToSection={scrollToSection}
          onLogoEasterEgg={triggerEasterEgg}
        />

        <main>
          <Suspense fallback={<div className="min-h-screen" style={{ background: 'var(--bg-base)' }} />}>
            <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero
                    setActiveSection={setActiveSection}
                    scrollToSection={scrollToSection}
                    selectedNeed={selectedNeed}
                    onSelectNeed={setSelectedNeed}
                  />

                  <SectionTransition variant="wave" />
                  <AboutSection
                    setActiveSection={setActiveSection}
                    scrollToSection={scrollToSection}
                  />

                  <SectionTransition variant="angle" flip />
                  <ServicesSection
                    setActiveSection={setActiveSection}
                    scrollToSection={scrollToSection}
                    onSelectNeed={setSelectedNeed}
                  />

                  <SectionTransition variant="wave" />
                  <ProcessSection
                    setActiveSection={setActiveSection}
                    scrollToSection={scrollToSection}
                  />

                  <SectionTransition variant="band" flip />
                  <Skills
                    setActiveSection={setActiveSection}
                    scrollToSection={scrollToSection}
                  />

                  <SectionTransition variant="wave" />
                  <Projects
                    projects={projectsData}
                    setActiveSection={setActiveSection}
                    scrollToSection={scrollToSection}
                  />

                  <SectionTransition variant="angle" flip />
                  <Education
                    setActiveSection={setActiveSection}
                    scrollToSection={scrollToSection}
                  />

                  <CTABand scrollToSection={scrollToSection} />

                  <Contact
                    setActiveSection={setActiveSection}
                    selectedNeed={selectedNeed}
                    onSelectNeed={setSelectedNeed}
                  />
                </>
              }
            />

            <Route
              path="/projects"
              element={
                <Projects
                  projects={projectsData}
                  isStandalone={true}
                  setActiveSection={setActiveSection}
                  scrollToSection={scrollToSection}
                />
              }
            />

            <Route
              path="/projects/:id"
              element={<ProjectDetails projects={projectsData} />}
            />

            <Route
              path="/contact"
              element={
                <Contact
                  setActiveSection={setActiveSection}
                  isStandalone={true}
                  selectedNeed={selectedNeed}
                  onSelectNeed={setSelectedNeed}
                />
              }
            />

            <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />

        {/* Live 4-Theme Playground (Bottom-Left) */}
        <ThemePlayground />

        {/* Pulsing WhatsApp Floating CTA (Bottom-Right) */}
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}

export default App;
