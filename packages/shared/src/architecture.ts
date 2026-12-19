export type LayerDomain = 'app' | 'crate' | 'package';

export interface WorkspaceLayer {
  readonly path: string;
  readonly name: string;
  readonly domain: LayerDomain;
  readonly stack: string;
  readonly role: string;
}

export const WORKSPACE_LAYERS: readonly WorkspaceLayer[] = [
  {
    path: 'apps/web',
    name: 'Web Client',
    domain: 'app',
    stack: 'Next.js · React · TypeScript · Tailwind CSS',
    role: 'Interfejs przeglądarkowy w App Routerze, docelowo korzystający z modułu WASM.',
  },
  {
    path: 'apps/api',
    name: 'HTTP API',
    domain: 'app',
    stack: 'Rust · Axum · Tokio',
    role: 'Minimalny serwer HTTP z konfiguracją środowiskową i endpointem GET /health.',
  },
  {
    path: 'crates/vextro-core',
    name: 'vextro-core',
    domain: 'crate',
    stack: 'Rust',
    role: 'Wspólne typy domenowe i niezmienniki współdzielone w obrębie workspace.',
  },
  {
    path: 'crates/vextro-protocol',
    name: 'vextro-protocol',
    domain: 'crate',
    stack: 'Rust',
    role: 'Zarezerwowana granica dla przyszłego formatu ramek i protokołu wymiany.',
  },
  {
    path: 'crates/vextro-crypto',
    name: 'vextro-crypto',
    domain: 'crate',
    stack: 'Rust',
    role: 'Jedyne docelowe źródło logiki kryptograficznej E2EE dla wszystkich platform.',
  },
  {
    path: 'crates/vextro-crypto-wasm',
    name: 'vextro-crypto-wasm',
    domain: 'crate',
    stack: 'Rust · WebAssembly',
    role: 'Cienka warstwa wiązań WebAssembly udostępniająca vextro-crypto przeglądarce.',
  },
  {
    path: 'packages/ui',
    name: '@vextro/ui',
    domain: 'package',
    stack: 'React · TypeScript',
    role: 'Punkt startowy dla przyszłych współdzielonych prymitywów interfejsu.',
  },
  {
    path: 'packages/shared',
    name: '@vextro/shared',
    domain: 'package',
    stack: 'TypeScript',
    role: 'Współdzielone typy kontraktów, walidatory i definicje struktur danych.',
  },
] as const;
