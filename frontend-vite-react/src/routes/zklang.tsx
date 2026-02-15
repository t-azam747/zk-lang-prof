import { createFileRoute } from "@tanstack/react-router";
import { ZkLangProvider } from "@/modules/midnight/zklang-sdk/contexts/ZkLangProvider";
import { FluencyVerifier } from "@/components/ZkLang/FluencyVerifier";

export const Route = createFileRoute("/zklang")({
  component: ZkLangPage,
});

function ZkLangPage() {
  return (
    <ZkLangProvider>
      <FluencyVerifier />
    </ZkLangProvider>
  );
}
