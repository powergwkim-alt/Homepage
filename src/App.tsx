/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ChurchNavbar } from './components/ChurchNavbar';
import { ChurchHero } from './components/ChurchHero';
import { PastorAndAboutSection } from './components/PastorAndAboutSection';
import { VisionAndMinistrySection } from './components/VisionAndMinistrySection';
import { WorshipAndNewsSection } from './components/WorshipAndNewsSection';
import { LocationAndWelcomeSection } from './components/LocationAndWelcomeSection';
import { ChurchFooter } from './components/ChurchFooter';
import { NewFamilyModal } from './components/NewFamilyModal';
import { ChecklistDrawerModal } from './components/ChecklistDrawerModal';
import {
  CHURCH_MEDIA,
  INITIAL_CHECKLIST,
  type PreparationCheckItem,
} from './data/churchData';

export default function App() {
  const [newFamilyOpen, setNewFamilyOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);

  const [checklist, setChecklist] = useState<PreparationCheckItem[]>(INITIAL_CHECKLIST);
  const [churchAddress, setChurchAddress] = useState(
    '강원특별자치도 춘천시 근화길 85(효자동)'
  );
  const [churchPhone, setChurchPhone] = useState('033-257-3512');

  const [mediaOverrides, setMediaOverrides] = useState<{
    exterior: string;
    sanctuary: string;
    pastor: string;
  }>(() => {
    const defaults = {
      exterior: CHURCH_MEDIA.exterior,
      sanctuary: CHURCH_MEDIA.sanctuary,
      pastor: CHURCH_MEDIA.pastor,
    };
    try {
      const saved = localStorage.getItem('chuncheon_church_media_overrides');
      if (saved) {
        return { ...defaults, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read errors
    }
    return defaults;
  });

  const handleToggleChecklist = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleUploadPhoto = (slot: 'exterior' | 'sanctuary' | 'pastor', url: string) => {
    setMediaOverrides((prev) => {
      const next = { ...prev, [slot]: url };
      try {
        localStorage.setItem('chuncheon_church_media_overrides', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
    setChecklist((prev) =>
      prev.map((item) => (item.photoSlot === slot ? { ...item, done: true } : item))
    );
  };

  const completedCount = checklist.filter((item) => item.done).length;

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#1C2623]">
      <ChurchNavbar onOpenNewFamily={() => setNewFamilyOpen(true)} />

      <main>
        <ChurchHero
          exteriorImage={mediaOverrides.exterior}
          onVisitClick={() => setNewFamilyOpen(true)}
          onWorshipClick={() => {
            document.querySelector('#worship')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <PastorAndAboutSection
          pastorImage={mediaOverrides.pastor}
          onOpenNewFamily={() => setNewFamilyOpen(true)}
        />

        <VisionAndMinistrySection exteriorImage={mediaOverrides.exterior} />

        <WorshipAndNewsSection
          sanctuaryImage={mediaOverrides.sanctuary}
        />

        <LocationAndWelcomeSection
          churchAddress={churchAddress}
          churchPhone={churchPhone}
          onOpenNewFamily={() => setNewFamilyOpen(true)}
          onOpenChecklist={() => setChecklistOpen(true)}
        />
      </main>

      <ChurchFooter
        churchAddress={churchAddress}
        churchPhone={churchPhone}
        completedCount={completedCount}
        totalCount={checklist.length}
        onOpenNewFamily={() => setNewFamilyOpen(true)}
        onOpenChecklist={() => setChecklistOpen(true)}
      />

      <AnimatePresence>
        {newFamilyOpen && (
          <NewFamilyModal key="new-family-modal" onClose={() => setNewFamilyOpen(false)} />
        )}

        {checklistOpen && (
          <ChecklistDrawerModal
            key="checklist-modal"
            checklist={checklist}
            churchAddress={churchAddress}
            churchPhone={churchPhone}
            onToggleItem={handleToggleChecklist}
            onUploadPhoto={handleUploadPhoto}
            onUpdateAddress={setChurchAddress}
            onUpdatePhone={setChurchPhone}
            onClose={() => setChecklistOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
