import { useEffect, useRef, useState } from 'react';
import { Hand, RotateCcw, Zap } from 'lucide-react';
import { TISSUE_LIST, TISSUES, TissueId } from '../data/tissues';

interface InteractiveMicroscopeProps {
  selectedTissue: TissueId;
  onSelectTissue: (id: TissueId) => void;
}

export function InteractiveMicroscope({
  selectedTissue,
  onSelectTissue,
}: InteractiveMicroscopeProps) {
  const tissue = TISSUES[selectedTissue];

  // Friendly message shown when clicking any part of the drawing
  const [clickedNote, setClickedNote] = useState<string>(
    'Натискай прямо на клітини на малюнку або на кнопки нижче!'
  );

  // 1. Epithelial: scratch & heal
  const [scratch, setScratch] = useState<number>(0);

  // 2. Connective: simple stretch slider
  const [stretch, setStretch] = useState<number>(15);

  // 3. Muscle: flex animation & count
  const [flexing, setFlexing] = useState<boolean>(false);
  const [flexCount, setFlexCount] = useState<number>(0);

  // 4. Nervous: flying spark progress (null or 0..100)
  const [spark, setSpark] = useState<number | null>(null);
  const [sparkCount, setSparkCount] = useState<number>(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const hints: Record<TissueId, string> = {
      epithelial: 'Натисни на клітину, ядро або кнопку «Подряпати шкіру», щоб побачити, як швидко вона заживає.',
      connective: 'Потягни повзунок, щоб розтягнути колагенові волокна, або натисни на клітину всередині.',
      muscle: 'Натисни на рожеві волокна або на кнопку «Скоротити м’яз», щоб побачити рух.',
      nervous: 'Натисни на зірчастий нейрон або на кнопку «Послати сигнал», щоб запустити імпульс!',
    };
    setClickedNote(hints[selectedTissue]);
  }, [selectedTissue]);

  // Auto heal epithelial scratch smoothly
  useEffect(() => {
    if (scratch <= 0) return;
    const timer = window.setInterval(() => {
      setScratch((prev) => Math.max(0, prev - 6));
    }, 180);
    return () => window.clearInterval(timer);
  }, [scratch]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleFlexMuscle = () => {
    setFlexing(true);
    setFlexCount((c) => c + 1);
    setClickedNote('М’язові волокна стиснулися і стали коротшими — саме так працюють наші м’язи!');
    window.setTimeout(() => setFlexing(false), 320);
  };

  const handleSendSignal = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setSparkCount((c) => c + 1);
    setClickedNote('Електричний сигнал полетів від тіла нейрона по довгому аксону до наступної клітини!');
    const start = performance.now();
    const duration = 750;

    const animate = (now: number) => {
      const progress = Math.min(100, ((now - start) / duration) * 100);
      setSpark(progress);
      if (progress < 100) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        window.setTimeout(() => setSpark(null), 260);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
  };

  return (
    <section
      id="interactive"
      aria-labelledby="interactive-heading"
      className="max-w-4xl mx-auto px-5 py-12 border-t border-slate-200"
    >
      <div className="mb-6">
        <p className="text-xs text-slate-500 mb-1">Інтерактивна схема</p>
        <h2
          id="interactive-heading"
          className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
        >
          Подивись і потикай клітини
        </h2>
        <p className="text-sm text-slate-600 mt-1.5">
          Обирай будь-яку тканину та натискай прямо на малюнок, щоб побачити, як вона працює.
        </p>
      </div>

      {/* Simple Tissue Switcher Buttons */}
      <div
        role="tablist"
        aria-label="Вибір тканини для інтерактиву"
        className="flex flex-wrap gap-2 mb-5"
      >
        {TISSUE_LIST.map((item) => {
          const active = item.id === selectedTissue;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectTissue(item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'text-white border-transparent'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
              style={active ? { backgroundColor: item.accentHex } : undefined}
            >
              {item.shortName}
            </button>
          );
        })}
      </div>

      {/* Interactive Drawing Box */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="rounded-lg border border-slate-200 bg-[#FCF9FB] overflow-hidden select-none">
          <svg
            viewBox="0 0 600 300"
            className="w-full h-[260px] sm:h-[300px]"
            role="img"
            aria-label={`Інтерактивний малюнок: ${tissue.name}`}
          >
            {/* 1. EPITHELIAL */}
            {selectedTissue === 'epithelial' && (
              <g>
                {/* Basement membrane */}
                <rect
                  x="20"
                  y="236"
                  width="560"
                  height="22"
                  rx="6"
                  fill="#D66B92"
                  className="cursor-pointer"
                  onClick={() =>
                    setClickedNote('Це базальна мембрана — підкладка, на якій тримається весь шар епітелію.')
                  }
                />
                <text x="300" y="251" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
                  Базальна мембрана (основа)
                </text>

                {/* Tightly packed brick-like cells */}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const x = 35 + i * 89;
                  const isHurt = (i === 2 || i === 3) && scratch > 10;
                  const height = isHurt ? Math.max(36, 150 * (1 - scratch / 115)) : 150;
                  const y = 236 - height;

                  return (
                    <g key={i}>
                      <rect
                        x={x}
                        y={y}
                        width="82"
                        height={height}
                        rx="10"
                        fill="#FAD4E2"
                        stroke="#C2416E"
                        strokeWidth="2.5"
                        strokeDasharray={isHurt ? '5 4' : undefined}
                        className="cursor-pointer transition-all duration-150"
                        onClick={() =>
                          setClickedNote(
                            isHurt
                              ? 'Клітини діляться, щоб швидко затягнути подряпину!'
                              : 'Клітина епітелію: вони стоять щільно, як цеглинки, щоб не пропустити мікроби.'
                          )
                        }
                      />
                      {!isHurt && (
                        <ellipse
                          cx={x + 41}
                          cy={y + 84}
                          rx="16"
                          ry="22"
                          fill="#5B46A8"
                          className="cursor-pointer"
                          onClick={() =>
                            setClickedNote('Це ядро клітини. Воно керує її роботою та поділом.')
                          }
                        />
                      )}
                    </g>
                  );
                })}

                {scratch > 0 && (
                  <text
                    x="300"
                    y="44"
                    textAnchor="middle"
                    fill="#9D174D"
                    fontSize="14"
                    fontWeight="700"
                  >
                    Шкіра заживає: {100 - scratch}%
                  </text>
                )}
              </g>
            )}

            {/* 2. CONNECTIVE */}
            {selectedTissue === 'connective' && (
              <g>
                {/* Wavy collagen fibers */}
                {[70, 145, 220].map((cy, idx) => {
                  const wave = Math.max(2, 26 * (1 - stretch / 100));
                  const dir = idx % 2 === 0 ? 1 : -1;
                  return (
                    <path
                      key={idx}
                      d={`M 24 ${cy} Q 150 ${cy - wave * dir} 300 ${cy} T 576 ${cy}`}
                      fill="none"
                      stroke="#5EEAD4"
                      strokeWidth="18"
                      strokeLinecap="round"
                      className="cursor-pointer transition-all duration-150"
                      onClick={() =>
                        setClickedNote('Це міцні колагенові волокна — вони не дають зв’язкам і шкірі порватися.')
                      }
                    />
                  );
                })}

                {/* Elastic thin threads */}
                <path
                  d={`M 45 45 Q 300 ${160 - stretch * 0.4} 550 250`}
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  className="cursor-pointer"
                  onClick={() =>
                    setClickedNote('Еластичні волокна працюють як гумка: розтягуються і повертаються назад.')
                  }
                />

                {/* Scattered cells (fibroblasts) */}
                {[
                  { x: 165, y: 112 },
                  { x: 420, y: 182 },
                  { x: 255, y: 245 },
                ].map((cell, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${cell.x + stretch * 0.2}, ${cell.y})`}
                    className="cursor-pointer transition-transform duration-150"
                    onClick={() =>
                      setClickedNote('Клітина сполучної тканини (фібробласт) — вона створює міжклітинну речовину.')
                    }
                  >
                    <ellipse cx="0" cy="0" rx="34" ry="14" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
                    <ellipse cx="0" cy="0" rx="11" ry="6" fill="#115E59" />
                  </g>
                ))}
              </g>
            )}

            {/* 3. MUSCLE */}
            {selectedTissue === 'muscle' && (
              <g>
                {[74, 150, 226].map((y, idx) => {
                  const scaleX = flexing ? 0.82 : 1;
                  const h = flexing ? 54 : 46;
                  return (
                    <g
                      key={idx}
                      transform={`translate(300, ${y}) scale(${scaleX}, 1) translate(-300, ${-y})`}
                      className="cursor-pointer transition-transform duration-200"
                      onClick={handleFlexMuscle}
                    >
                      <rect
                        x="36"
                        y={y - h / 2}
                        width="528"
                        height={h}
                        rx="16"
                        fill="#FDE6C4"
                        stroke="#C26D1F"
                        strokeWidth="2.5"
                      />
                      {/* Cross-striations */}
                      {Array.from({ length: 17 }).map((_, s) => (
                        <line
                          key={s}
                          x1={66 + s * 29}
                          y1={y - h / 2 + 4}
                          x2={66 + s * 29}
                          y2={y + h / 2 - 4}
                          stroke="#D97706"
                          strokeWidth="3.5"
                          opacity="0.45"
                        />
                      ))}
                      {/* Nuclei along the edges */}
                      <ellipse cx="145" cy={y - h / 2 + 8} rx="16" ry="5" fill="#7C2D12" />
                      <ellipse cx="420" cy={y + h / 2 - 8} rx="16" ry="5" fill="#7C2D12" />
                    </g>
                  );
                })}
              </g>
            )}

            {/* 4. NERVOUS */}
            {selectedTissue === 'nervous' && (
              <g>
                {/* Dendrites */}
                <g
                  stroke="#3B5BDB"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  className="cursor-pointer"
                  onClick={() => {
                    setClickedNote('Дендрити — це короткі «гілочки», якими нейрон приймає сигнали.');
                    handleSendSignal();
                  }}
                >
                  <path d="M 110 125 L 55 75 M 82 100 L 95 65" />
                  <path d="M 96 150 L 38 145 M 65 148 L 48 178" />
                  <path d="M 110 175 L 58 228 M 84 202 L 106 238" />
                </g>

                {/* Long Axon */}
                <line x1="168" y1="150" x2="495" y2="150" stroke="#3B5BDB" strokeWidth="6" />

                {/* Protective sheaths on axon */}
                {[196, 274, 352, 430].map((mx, idx) => (
                  <rect
                    key={idx}
                    x={mx}
                    y="135"
                    width="58"
                    height="30"
                    rx="14"
                    fill="#DBE4FF"
                    stroke="#3B5BDB"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() =>
                      setClickedNote('Мієлінова оболонка захищає аксон і допомагає сигналу летіти ще швидше!')
                    }
                  />
                ))}

                {/* Neuron Body (Soma) */}
                <g
                  className="cursor-pointer"
                  onClick={handleSendSignal}
                >
                  <circle cx="136" cy="150" r="36" fill="#DBE4FF" stroke="#3B5BDB" strokeWidth="3" />
                  <circle cx="136" cy="150" r="14" fill="#3B5BDB" />
                </g>

                {/* Ending (Synapse) */}
                <g
                  stroke="#3B5BDB"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="cursor-pointer"
                  onClick={() =>
                    setClickedNote('Синапс — місце, де нейрон передає сигнал далі до іншої клітини або м’яза.')
                  }
                >
                  <line x1="495" y1="150" x2="540" y2="122" />
                  <line x1="495" y1="150" x2="546" y2="150" />
                  <line x1="495" y1="150" x2="540" y2="178" />
                  <circle cx="545" cy="122" r="6" fill="#3B5BDB" />
                  <circle cx="550" cy="150" r="6" fill="#3B5BDB" />
                  <circle cx="545" cy="178" r="6" fill="#3B5BDB" />
                </g>

                {/* Travelling electric spark */}
                {spark !== null && (
                  <g transform={`translate(${136 + (spark / 100) * 408}, 150)`}>
                    <circle r="18" fill="#FACC15" opacity="0.35" />
                    <circle r="9" fill="#F59E0B" />
                    <circle r="4" fill="#FFFFFF" />
                  </g>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Friendly Explanation + Action Controls */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-sm text-slate-700">
            <Hand className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{clickedNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {selectedTissue === 'epithelial' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setScratch(100);
                    setClickedNote('Ой, подряпина! Дивись, як швидко сусідні клітини відновлюють шар шкіри.');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#C2416E] rounded-lg hover:opacity-95 cursor-pointer whitespace-nowrap"
                >
                  Подряпати шкіру
                </button>
                {scratch > 0 && (
                  <button
                    type="button"
                    onClick={() => setScratch(0)}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Зажити</span>
                  </button>
                )}
              </>
            )}

            {selectedTissue === 'connective' && (
              <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                <span className="whitespace-nowrap">Розтягнути зв’язку:</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={stretch}
                  onChange={(e) => setStretch(Number(e.target.value))}
                  className="w-28 accent-[#0D9488] cursor-pointer"
                />
                <span className="tabular-nums w-8 text-right">{stretch}%</span>
              </label>
            )}

            {selectedTissue === 'muscle' && (
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 tabular-nums">
                  Скорочень: {flexCount}
                </span>
                <button
                  type="button"
                  onClick={handleFlexMuscle}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#C26D1F] rounded-lg hover:opacity-95 cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Скоротити м’яз</span>
                </button>
              </div>
            )}

            {selectedTissue === 'nervous' && (
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 tabular-nums">
                  Сигналів: {sparkCount}
                </span>
                <button
                  type="button"
                  onClick={handleSendSignal}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#3B5BDB] rounded-lg hover:opacity-95 cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Послати сигнал</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
