import React from 'react';
import { DemoZkLangProvider } from './DemoZkLangProvider';
import { DemoFluencyVerifier } from './DemoFluencyVerifier';

/**
 * Standalone page — renders the ZKLang Fluency Verifier
 * with simulated providers. No wallet or Midnight network needed.
 */
export const DemoPage: React.FC = () => {
  return (
    <DemoZkLangProvider>
      <DemoFluencyVerifier />
    </DemoZkLangProvider>
  );
};
