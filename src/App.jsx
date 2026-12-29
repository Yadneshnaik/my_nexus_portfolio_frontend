
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import {
  Clock3,
  Maximize2,
  ChevronRight
} from 'lucide-react';

import BootScreen from './components/BootScreen';
import Sidebar from './components/Sidebar';
import Terminal from './components/Terminal';
import MusicPlayer from './components/MusicPlayer';

import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Work from './sections/Work';

const sections = {
  home: Home,
  about: About,
  skills: Skills,
  projects: Projects,
  experience: Experience,
  contact: Contact,
  work: Work
};

function getTime() {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [time, setTime] = useState(getTime());

  const navigate = useCallback((id) => {
    setActive(id);
    setMobileOpen(false);
  }, []);

  const Section = sections[active] || Home;

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTime());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app-shell">

      {/* Boot Screen */}
      <AnimatePresence>
        {!booted && (
          <BootScreen onComplete={() => setBooted(true)} />
        )}
      </AnimatePresence>

      {booted && (
        <>
          <div className="ambient ambient-a" />
          <div className="ambient ambient-b" />

          {/* Sidebar */}
          <Sidebar
            active={active}
            onNavigate={navigate}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
          />

          {/* Main Content */}
          <main className="main-shell">

            {/* Top Navigation */}
            <header className="topbar">

              <div className="breadcrumb">
                <span>NEXUS</span>
                <ChevronRight size={13} />
                <b>{active.toUpperCase()}</b>
              </div>

              <div className="topbar-right">

                <span className="top-status">
                  <i className="pulse-dot" />
                  ALL SYSTEMS NOMINAL
                </span>

                <span className="top-time">
                  <Clock3 size={14} />
                  {time} IST
                </span>

                {/* Background Music Component */}
                <MusicPlayer />

                {/* Fullscreen Button */}
                <button
                  onClick={() => {
                    if (!document.fullscreenElement) {
                      document.documentElement.requestFullscreen?.();
                    } else {
                      document.exitFullscreen?.();
                    }
                  }}
                  title="Toggle fullscreen"
                  aria-label="Toggle fullscreen"
                >
                  <Maximize2 size={15} />
                </button>

              </div>
            </header>

            {/* Page Content */}
            <div className="content-frame">

              <div className="content-meta">
                <span>PERSONAL OPERATING SYSTEM</span>
                <span>GOA, INDIA / UTC +05:30</span>
              </div>

              <AnimatePresence mode="wait">
                <Section
                  key={active}
                  onNavigate={navigate}
                />
              </AnimatePresence>

              {/* Footer */}
              <footer className="main-footer">
                <span>
                  © {new Date().getFullYear()} YADNESH NAIK / BUILT WITH CURIOSITY
                </span>

                <span>
                  DESIGNED TO EXPLORE <i className="pulse-dot" />
                </span>
              </footer>

            </div>
          </main>

          {/* Terminal */}
          <Terminal onNavigate={navigate} />

        </>
      )}
    </div>
  );
}
