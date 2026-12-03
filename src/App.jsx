import React, { useRef, useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import {
  defaultContent,
  loadPortfolioContent,
  fetchPortfolioContent,
  persistPortfolioContent,
  resetPortfolioContent,
} from './data/defaultContent';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function App() {
  const heroSlotRef = useRef(null);
  const aboutSlotRef = useRef(null);
  const splineWrapRef = useRef(null);
  const splineAppRef = useRef(null);
  const splinePausedRef = useRef(false);
  const [content, setContent] = useState(() => loadPortfolioContent());
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetchPortfolioContent().then((remote) => {
      if (active && remote) {
        setContent(remote);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSaveContent = async (updated) => {
    setContent(updated);
    return persistPortfolioContent(updated);
  };

  const handleResetContent = async () => {
    setContent(defaultContent);
    return resetPortfolioContent();
  };

  useEffect(() => {
    let rafId = null;
    let metrics = null;

    const measure = () => {
      const heroEl = heroSlotRef.current;
      const aboutEl = aboutSlotRef.current;
      const wrapEl = splineWrapRef.current;
      if (!heroEl || !aboutEl || !wrapEl) return;

      const scrollY = window.scrollY;
      const heroRect = heroEl.getBoundingClientRect();
      const aboutRect = aboutEl.getBoundingClientRect();

      wrapEl.style.width = `${heroRect.width}px`;
      wrapEl.style.height = `${heroRect.height}px`;

      const aboutDocTop = aboutRect.top + scrollY;
      const targetScroll = Math.max(
        1,
        aboutDocTop - (window.innerHeight * 0.5 - aboutRect.height * 0.5)
      );

      metrics = {
        heroLeft: heroRect.left,
        heroDocTop: heroRect.top + scrollY,
        aboutLeft: aboutRect.left,
        aboutDocTop,
        aboutHeight: aboutRect.height,
        targetScroll,
        targetScale: heroRect.width > 0 ? aboutRect.width / heroRect.width : 1,
      };
    };

    const updatePosition = () => {
      rafId = null;
      const wrapEl = splineWrapRef.current;
      if (!wrapEl || !metrics) return;

      const scrollY = window.scrollY;
      const raw = Math.min(1, Math.max(0, scrollY / metrics.targetScroll));
      const t = raw * raw * (3 - 2 * raw);

      const heroViewportY = metrics.heroDocTop - scrollY;
      const aboutViewportY = metrics.aboutDocTop - scrollY;

      const x = metrics.heroLeft + (metrics.aboutLeft - metrics.heroLeft) * t;
      const y = heroViewportY + (aboutViewportY - heroViewportY) * t;
      const scale = 1 + (metrics.targetScale - 1) * t;

      const isOffscreen = aboutViewportY + metrics.aboutHeight < -40;
      wrapEl.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      wrapEl.style.opacity = '1';
      wrapEl.style.visibility = isOffscreen ? 'hidden' : 'visible';

      if (splineAppRef.current) {
        if (isOffscreen && !splinePausedRef.current) {
          splinePausedRef.current = true;
          splineAppRef.current.stop?.();
        } else if (!isOffscreen && splinePausedRef.current) {
          splinePausedRef.current = false;
          splineAppRef.current.play?.();
        }
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const onResize = () => {
      measure();
      updatePosition();
    };

    measure();
    updatePosition();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="bg-white text-black min-h-screen selection:bg-black selection:text-white font-sans overflow-x-hidden">
      {/* Scroll-Animated 3D Spline Object (Hero -> About) */}
      <div
        ref={splineWrapRef}
        className="fixed top-0 left-0 z-20 pointer-events-none select-none overflow-hidden will-change-transform origin-top-left"
        style={{ opacity: 0, width: '400px', height: '400px' }}
      >
        <Spline
          scene={content.hero.splineScene}
          className="w-full h-full pointer-events-none"
          onLoad={(spline) => {
            splineAppRef.current = spline;
            if (spline?._controls) {
              spline._controls.enabled = false;
            }
          }}
        />
      </div>

      <Navbar navLinks={navLinks} brand={content.hero.brand} email={content.contact.email} />
      <Hero heroSlotRef={heroSlotRef} data={content.hero} />
      <About aboutSlotRef={aboutSlotRef} data={content.about} />
      <Skills data={content.skills} />
      <Projects data={content.projects} />
      <Experience data={content.experience} />
      <Contact data={content.contact} />
      <Footer
        navLinks={navLinks}
        data={content.footer}
        contact={content.contact}
        resumeHref={content.hero.resumeHref}
        resumeText={content.hero.resumeText}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        content={content}
        onSave={handleSaveContent}
        onReset={handleResetContent}
      />
    </div>
  );
}
