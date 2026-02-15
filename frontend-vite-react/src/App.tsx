
import { MidnightMeshProvider } from "./modules/midnight/wallet-widget/contexts/wallet";
import { ZkLangProvider } from "./modules/midnight/zklang-sdk/contexts/ZkLangProvider";
import { FluencyVerifier } from "./components/ZkLang/FluencyVerifier";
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

function App() {
  return (
    <MidnightMeshProvider logger={logger}>
      <ZkLangProvider>
        <FluencyVerifier />
      </ZkLangProvider>
    </MidnightMeshProvider>
  );
}

export default App;
