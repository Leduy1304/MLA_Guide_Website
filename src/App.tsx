import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HeroesTab } from './components/HeroesTab';
import { ByMechanicTab } from './components/ByMechanicTab';
import { MetaTeamsTab } from './components/MetaTeamsTab';
import { TeamBuilderTab } from './components/TeamBuilderTab';
import { MyHeroesTab } from './components/MyHeroesTab';
import { ArtifactsPetsTab } from './components/ArtifactsPetsTab';
import { CompareTab } from './components/CompareTab';
import { CalculatorTab } from './components/CalculatorTab';
import { HeroDetailModal } from './components/HeroDetailModal';
import { GlossaryModal } from './components/GlossaryModal';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { activeTab, toastMessage } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 mx-auto w-full max-w-[1380px] px-4 py-5">
        {activeTab === 'heroes' && <HeroesTab />}
        {activeTab === 'mechanics' && <ByMechanicTab />}
        {activeTab === 'meta' && <MetaTeamsTab />}
        {activeTab === 'builder' && <TeamBuilderTab />}
        {activeTab === 'my_heroes' && <MyHeroesTab />}
        {activeTab === 'artifacts' && <ArtifactsPetsTab />}
        {activeTab === 'compare' && <CompareTab />}
        {activeTab === 'calculator' && <CalculatorTab />}
      </main>

      <Footer />

      <HeroDetailModal />
      <GlossaryModal />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold mla-btn-gold shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
