/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Hero } from "./components/Hero";
import { PhilosophyModal } from "./components/PhilosophyModal";
import { FACTIONS } from "./data/philosophyData";

export default function App() {
  const [selectedFaction, setSelectedFaction] = useState<
    "idealism" | "materialism" | null
  >(null);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Hero Section */}
      <Hero
        onSelectFaction={(faction) => setSelectedFaction(faction)}
        selectedFaction={selectedFaction}
      />

      {/* Philosophy Modal (Unified Flow) */}
      <AnimatePresence>
        {selectedFaction && (
          <PhilosophyModal
            faction={FACTIONS[selectedFaction]}
            onClose={() => setSelectedFaction(null)}
          />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-20 px-6 bg-white border-t border-zinc-100 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-8 mb-10 opacity-30">
            <div className="w-12 h-12 rounded-full border-2 border-zinc-900" />
            <div className="w-12 h-12 rounded-full border-2 border-zinc-900 bg-zinc-900" />
          </div>
          <p className="text-zinc-400 text-[10px] uppercase tracking-[0.5em] font-black">
            &copy; 2026 Chu De 11 &bull; Vat chat va y thuc &bull; Triet hoc Mac
            - Lenin
          </p>
        </div>
      </footer>
    </div>
  );
}
