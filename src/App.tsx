import { useCallback, useEffect, useRef, useState } from 'react';
import { ComparisonFaqCta } from './components/ComparisonFaqCta';
import { ControllersBand } from './components/ControllersBand';
import { FeaturesSection } from './components/FeaturesSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractiveLab, type LabTabId } from './components/InteractiveLab';
import { OutputsSection } from './components/OutputsSection';
import { PlatformsSection } from './components/PlatformsSection';
import { PresetsSection } from './components/PresetsSection';
import type { ControlId, ShiftLayerIndex } from './data/openwasdData';
import { useLatestRelease } from './data/releases';

export function App() {
  const release = useLatestRelease();
  const [labTab, setLabTab] = useState<LabTabId>('mapper');
  const [activeLayer, setActiveLayer] = useState<ShiftLayerIndex>(0);
  const [selectedControl, setSelectedControl] = useState<ControlId>('Assistant');

  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(label);
      }
    },
    [showToast],
  );

  const handleJumpToLab = useCallback((target: ControlId) => {
    if (target === 'RightStick') {
      setLabTab('curves');
    } else {
      setLabTab('mapper');
      setActiveLayer(0);
      setSelectedControl(target);
    }
    const labEl = document.getElementById('lab');
    labEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <Header versionTag={release.tagName} />
      <main id="top">
        <Hero onJumpToLab={handleJumpToLab} />
        <ControllersBand />
        <OutputsSection />
        <InteractiveLab
          activeTab={labTab}
          onTabChange={setLabTab}
          activeLayer={activeLayer}
          onLayerChange={setActiveLayer}
          selectedControl={selectedControl}
          onSelectControl={setSelectedControl}
        />
        <FeaturesSection />
        <PresetsSection onCopy={handleCopy} />
        <PlatformsSection onCopy={handleCopy} release={release} />
        <ComparisonFaqCta release={release} />
      </main>
      <div
        className={`copy-toast${toastVisible ? ' is-visible' : ''}`}
        id="copy-toast"
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}

export default App;
