'use client';

import { useState } from 'react';
import { ArrowDownRight, Cpu, Globe, Layers, Shield } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { WORKSPACE_LAYERS, type LayerDomain } from '@vextro/shared';
import { Surface, cn } from '@vextro/ui';

type DomainFilter = 'all' | LayerDomain;

const DOMAIN_FILTERS: readonly { readonly id: DomainFilter; readonly label: string }[] = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'app', label: 'Aplikacje' },
  { id: 'crate', label: 'Crates Rust' },
  { id: 'package', label: 'Pakiety TS' },
];

const DOMAIN_LABELS: Record<LayerDomain, string> = {
  app: 'Aplikacja',
  crate: 'Rust crate',
  package: 'Pakiet TS',
};

const PILLARS = [
  {
    id: 'web',
    title: 'Interfejs webowy',
    path: 'apps/web',
    detail: 'Next.js App Router, React, TypeScript strict oraz Tailwind CSS.',
    accent: 'violet' as const,
    icon: Globe,
  },
  {
    id: 'api',
    title: 'Serwer HTTP',
    path: 'apps/api',
    detail: 'Rust, Axum i Tokio z konfiguracją środowiskową i endpointem /health.',
    accent: 'cyan' as const,
    icon: Cpu,
  },
  {
    id: 'crypto',
    title: 'Granica kryptografii',
    path: 'crates/vextro-crypto',
    detail: 'Wydzielone miejsce pod jeden rdzeń E2EE dla WASM i platform natywnych.',
    accent: 'violet' as const,
    icon: Shield,
  },
] as const;

export function VextroStartPage() {
  const [activeFilter, setActiveFilter] = useState<DomainFilter>('all');

  const visibleLayers =
    activeFilter === 'all'
      ? WORKSPACE_LAYERS
      : WORKSPACE_LAYERS.filter((layer) => layer.domain === activeFilter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#07070A] text-[#F4F4F7]">
        {/* Subtle restrained architectural ambient gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            backgroundImage:
              'radial-gradient(640px 360px at 14% 0%, rgba(139, 92, 246, 0.11), transparent 70%), radial-gradient(560px 320px at 88% 8%, rgba(34, 211, 238, 0.08), transparent 70%)',
          }}
        />

        {/* Top navigation bar — strict 3-zone contract */}
        <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#07070A]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-[0.14em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
            >
              VEXTRO
            </a>

            <nav
              aria-label="Nawigacja główna"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1B2]"
            >
              <a
                href="#fundament"
                className="transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
              >
                Fundament
              </a>
              <a
                href="#warstwy"
                className="transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
              >
                Warstwy
              </a>
              <a
                href="#granice"
                className="transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
              >
                Granice etapu
              </a>
            </nav>

            <a
              href="#warstwy"
              className="inline-flex items-center gap-2 rounded-lg border border-violet-400/35 bg-violet-500/15 px-4 py-2 text-xs font-medium text-violet-100 transition-colors duration-150 hover:border-violet-400/60 hover:bg-violet-500/25 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
            >
              <span>Przegląd struktury</span>
              <ArrowDownRight className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            </a>
          </div>
        </header>

        <main id="top" className="mx-auto max-w-6xl px-6">
          {/* Hero section */}
          <section
            id="fundament"
            className="grid grid-cols-1 items-stretch gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.04em] text-[#9E9EB3]">
                  <span>Etap 1</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span>Fundament monorepo</span>
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span>Next.js i Rust</span>
                </p>

                <h1
                  className="mt-5 font-display font-bold tracking-tight text-white [text-wrap:balance]"
                  style={{ fontSize: 'clamp(2.75rem, 5.2vw, 4.5rem)', lineHeight: 1.04 }}
                >
                  VEXTRO
                </h1>

                <div
                  aria-hidden="true"
                  className="mt-5 h-px w-28 bg-gradient-to-r from-violet-500 via-cyan-400/80 to-transparent"
                />

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B6B6C7] sm:text-lg">
                  Czysty fundament nowoczesnego komunikatora projektowanego od podstaw pod
                  szyfrowanie end-to-end, z jednym wspólnym rdzeniem kryptograficznym w Rust.
                </p>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#8E8EA4]">
                  Ta strona potwierdza poprawne uruchomienie warstwy webowej w strukturze
                  monorepo. Funkcje komunikacyjne, konta oraz kryptografia zostaną wprowadzone
                  w kolejnych etapach.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#warstwy"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F4F4F7] px-5 py-2.5 text-sm font-semibold text-[#07070A] transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                >
                  <span>Zobacz warstwy projektu</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#granice"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-[#A8A8BC] transition-colors duration-150 hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                >
                  Granice zakresu etapu
                </a>
              </div>
            </motion.div>

            {/* Right architectural blueprint anchor */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <Surface tone="graphite" className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <span className="font-display text-sm font-semibold text-white">
                      Architektura bazowa
                    </span>
                    <Layers className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  </div>

                  <div className="mt-5 space-y-5">
                    {PILLARS.map((pillar) => {
                      const Icon = pillar.icon;
                      const accentClass =
                        pillar.accent === 'violet'
                          ? 'text-violet-300'
                          : 'text-cyan-300';

                      return (
                        <div
                          key={pillar.id}
                          className="border-b border-white/[0.06] pb-5 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <h2 className="font-display text-sm font-semibold text-white">
                              {pillar.title}
                            </h2>
                            <span
                              className={cn(
                                'font-mono text-xs tabular-nums',
                                accentClass,
                              )}
                            >
                              {pillar.path}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#9C9CB0]">
                            {pillar.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-[#8D8DA3]">
                  <span>pnpm workspaces · Cargo workspace</span>
                  <span className="font-mono text-[#B7B7CA] tabular-nums">8 modułów</span>
                </div>
              </Surface>
            </motion.div>
          </section>

          {/* Monorepo layers directory */}
          <section
            id="warstwy"
            className="border-t border-white/[0.07] py-16 md:py-20"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Struktura monorepo
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9D9DB2] sm:text-base">
                  Każdy katalog odpowiada za pojedynczą warstwę systemu, bez duplikowania
                  logiki między aplikacją webową a bibliotekami Rust.
                </p>
              </div>

              {/* Interactive domain filter tabs */}
              <div
                role="tablist"
                aria-label="Filtruj warstwy monorepo"
                className="inline-flex items-center gap-1 self-start rounded-lg border border-white/[0.08] bg-[#101015] p-1"
              >
                {DOMAIN_FILTERS.map((item) => {
                  const isActive = activeFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(item.id)}
                      className={cn(
                        'min-h-9 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400',
                        isActive
                          ? 'bg-[#1C1C26] text-white'
                          : 'text-[#9696AC] hover:text-white',
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0D12]">
              <ul className="divide-y divide-white/[0.06]" data-testid="workspace-layer-list">
                {visibleLayers.map((layer) => (
                  <li
                    key={layer.path}
                    className="grid grid-cols-1 gap-2 px-5 py-4 transition-colors duration-150 hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:gap-6 md:px-6"
                  >
                    <div className="md:col-span-4">
                      <p className="font-mono text-sm font-medium text-white">
                        {layer.path}
                      </p>
                      <p className="mt-0.5 text-xs text-[#8C8CA3]">
                        <span>{DOMAIN_LABELS[layer.domain]}</span>
                        <span aria-hidden="true" className="mx-1.5 text-white/25">
                          ·
                        </span>
                        <span>{layer.stack}</span>
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-[#B2B2C4] md:col-span-8">
                      {layer.role}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Scope boundaries section */}
          <section
            id="granice"
            className="border-t border-white/[0.07] py-16 md:py-20"
          >
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  01. Zakres zrealizowany w Etapie 1
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9C9CB0]">
                  Ustanowiono działający szkielet monorepo z niezależnym środowiskiem
                  JavaScript/TypeScript oraz Cargo workspace. Aplikacja Next.js działa w
                  trybie strict, a serwer Axum udostępnia zweryfikowany endpoint{' '}
                  <span className="font-mono text-cyan-300">GET /health</span>.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  02. Świadomie odłożone na kolejne etapy
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9C9CB0]">
                  Algorytmy kryptograficzne E2EE, rejestracja i logowanie, baza danych,
                  połączenia WebSocket oraz obsługa czatów nie są częścią tego etapu.
                  Puste granice <span className="font-mono text-violet-300">vextro-crypto</span>{' '}
                  i <span className="font-mono text-violet-300">vextro-protocol</span>{' '}
                  chronią projekt przed przedwczesnym sprzężeniem warstw.
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-white/[0.07]">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-xs text-[#86869C] sm:flex-row sm:items-center sm:justify-between">
            <span className="font-display font-semibold tracking-[0.14em] text-[#D8D8E4]">
              VEXTRO
            </span>
            <span>Etap 1 · Fundament monorepo · Brak logiki komunikatora i kryptografii</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
