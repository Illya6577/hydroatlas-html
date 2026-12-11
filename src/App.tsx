import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { TISSUE_LIST, TISSUES, TissueId } from './data/tissues';
import { SlideImage } from './components/SlideImage';
import { InteractiveMicroscope } from './components/InteractiveMicroscope';

export default function App() {
  const [selectedTissue, setSelectedTissue] = useState<TissueId>('epithelial');

  const activeTissue = TISSUES[selectedTissue];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800">
      {/* Simple 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-5 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#tissues"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('tissues');
            }}
            className="font-display text-lg font-bold text-slate-900 whitespace-nowrap shrink-0"
          >
            Тканини людини
          </a>

          <nav
            aria-label="Розділи сайту"
            className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#tissues"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('tissues');
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              4 види тканин
            </a>
            <a
              href="#interactive"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('interactive');
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Потикати клітини
            </a>
          </nav>

          <button
            type="button"
            onClick={() => scrollTo('interactive')}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Інтерактив
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Intro + 4 Main Tissue Types */}
        <section
          id="tissues"
          aria-labelledby="main-heading"
          className="max-w-4xl mx-auto px-5 pt-10 pb-12"
        >
          <div className="mb-8">
            <p className="text-xs text-slate-500 mb-2">
              Проєкт з біології <span aria-hidden="true">·</span> 9 клас
            </p>
            <h1
              id="main-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-3"
            >
              Тканини в організмі людини
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Тканина — це група клітин, які схожі за будовою та виконують спільну роботу. У тілі людини є всього 4 основні види тканин. Натискай на картки, щоб дізнатися про кожну з них!
            </p>
          </div>

          {/* 4 Clickable Tissue Selector Tabs */}
          <div
            role="tablist"
            aria-label="Чотири види тканин"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6"
          >
            {TISSUE_LIST.map((item) => {
              const isSelected = item.id === selectedTissue;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTissue(item.id)}
                  className={`px-4 py-3 text-sm font-semibold rounded-xl border text-center transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'text-white border-transparent'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                  style={isSelected ? { backgroundColor: item.accentHex } : undefined}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>

          {/* Selected Tissue Simple Study Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                  <SlideImage
                    src={activeTissue.slideImage}
                    alt={`Під мікроскопом: ${activeTissue.name}`}
                    title={activeTissue.name}
                    accentHex={activeTissue.accentHex}
                    className="w-full aspect-[4/3]"
                  />
                  <p className="px-3 py-2 text-xs text-slate-500 bg-white border-t border-slate-100">
                    Так вона виглядає під мікроскопом
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {activeTissue.name}
                </h2>

                <div>
                  <h3 className="text-xs font-semibold text-slate-500 mb-1 font-sans">
                    Що вона робить
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeTissue.mainFunction}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-500 mb-1 font-sans">
                    Як влаштована
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeTissue.howItLooks}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-500 mb-1 font-sans">
                    Приклади в організмі
                  </h3>
                  <p className="text-sm text-slate-700">
                    {activeTissue.examples.join(' · ')}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500 max-w-md">
                    Цікавий факт: {activeTissue.interestingFact}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo('interactive')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    <span>Спробувати інтерактив</span>
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Cell Playground */}
        <InteractiveMicroscope
          selectedTissue={selectedTissue}
          onSelectTissue={setSelectedTissue}
        />
      </main>

      {/* Modest Student Project Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-4xl mx-auto px-5 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>Навчальний проєкт з біології · 9 клас · Тема: «Тканини організму людини»</p>
          <button
            type="button"
            onClick={() => scrollTo('tissues')}
            className="hover:text-slate-900 cursor-pointer whitespace-nowrap"
          >
            На початок сторінки
          </button>
        </div>
      </footer>
    </div>
  );
}
