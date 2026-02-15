
import { MidnightMeshProvider } from "./modules/midnight/wallet-widget/contexts/wallet";
import { ZkLangProvider } from "./modules/midnight/zklang-sdk/contexts/ZkLangProvider";
import { FluencyVerifier } from "./components/ZkLang/FluencyVerifier";
import { DemoPage } from "./components/demo/DemoPage";
import "./index.css";

const logger = {
  info: console.log,
  error: console.error,
  debug: console.debug,
  trace: console.trace,
  warn: console.warn,
  fatal: console.error,
  silent: () => {},
  level: 'info',
} as any; // Simple logger shim

// Standalone mode: triggered by /demo path or ?demo query param
const isDemoMode =
  window.location.pathname === '/demo' ||
  window.location.pathname === '/demo/' ||
  new URLSearchParams(window.location.search).has('demo');

function App() {
  if (isDemoMode) {
    return <DemoPage />;
  }

  return (
    <MidnightMeshProvider logger={logger}>
      <ZkLangProvider>
        <FluencyVerifier />
      </ZkLangProvider>
    </MidnightMeshProvider>
  );
}

export default App;
