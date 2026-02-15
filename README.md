# ZKLang Fluency Verifier

A privacy-preserving language proficiency verification dApp built on the **Midnight Network**. Users can prove they meet a required fluency level using **zero-knowledge proofs** — without revealing their exact score, testing institution, or certificate ID.

## Dashboard Images

### 1. Connect Wallet & Join Contract
Enter a deployed contract address to join the ZKLang verification circuit.

![Connect Wallet & Join Contract](dashboard-images/01-screenshot.png)

### 2. Prove Fluency
Enter your private fluency level and submit a zero-knowledge proof.

![Prove Fluency](dashboard-images/02-screenshot.png)

### 3. Verification Dashboard
After proof submission, a real-time dashboard displays your verification results, proof receipt, privacy guarantees, and a step-by-step timeline.

![Verification Dashboard](dashboard-images/03-screenshot.png)

## Architecture

```
midnight-starter-template/
├── zk-lang-prof-contract/    # Compact smart contract (ZK circuits)
├── frontend-vite-react/      # React frontend (Vite + TypeScript)
├── counter-cli/               # CLI tool for contract deployment
└── agents/                    # Agent configs
```

### Smart Contract (`zk-lang-prof-contract/`)

Written in [Compact](https://docs.midnight.network/develop/tutorial/compact-language-basics/), Midnight's ZK circuit language.

**Public Ledger State:**
- `verifiedCount` — how many users have successfully verified fluency
- `requiredLevel` — minimum fluency level required (1–100 scale)

**Circuit:**
- `proveFluency(level)` — proves the user's fluency level meets the threshold and increments `verifiedCount`, all without revealing the private input

### Frontend (`frontend-vite-react/`)

Built with React 19, Vite, TypeScript, and TailwindCSS 4.

```
src/
├── components/ZkLang/         # FluencyVerifier UI component
├── modules/midnight/
│   ├── wallet-widget/         # Midnight wallet connector (dApp Connector API)
│   ├── zklang-sdk/            # ZKLang contract integration layer
│   │   ├── api/               # Contract types & join/prove functions
│   │   ├── contexts/          # ZkLangProvider (React context)
│   │   └── hooks/             # useZkLang hook
│   └── voting-sdk/            # Shared provider hooks
├── pages/                     # Route pages (home, counter, wallet-ui)
├── routes/                    # TanStack Router config
└── layouts/                   # App layout wrappers
```

**Key Modules:**

| Module | Purpose |
|---|---|
| `ZkLangProvider` | Constructs all Midnight providers (wallet, proof, indexer, ZK config) and exposes `joinContract()` / `proveFluency()` via React context |
| `FluencyVerifier` | Main UI — wallet connection, contract joining, ZK proof submission |
| `api/index.ts` | `joinZkLangContract()` and `proveFluency()` — low-level contract interaction |
| `common-types.ts` | TypeScript types for contract state, providers, and derived state |

## Prerequisites

- **Node.js** ≥ 18
- **Midnight Lace Wallet** browser extension (or compatible dApp connector)
- A deployed ZKLang contract address (see [Deployment](#deployment))

## Setup

```bash
# Install dependencies (from repo root)
npm install

# Copy ZK circuit keys to the frontend public folder
cd frontend-vite-react
npm run copy-contract-keys
```

### Environment Variables

Create `frontend-vite-react/.env`:

```env
VITE_CONTRACT_ADDRESS="<deployed-contract-address-hex>"
```

## Development

```bash
cd frontend-vite-react
npm run dev
```

Opens at `http://localhost:5173`. The app will:
1. Prompt wallet connection via the Midnight dApp Connector
2. Allow joining a deployed ZKLang contract by address
3. Accept a private fluency level input
4. Generate and submit a zero-knowledge proof on-chain

## Deployment

### Deploy the Smart Contract

```bash
cd zk-lang-prof-contract
npx ts-node src/deploy.ts
```

This compiles the Compact contract, deploys it to the Midnight testnet, and outputs the contract address.

### Build the Frontend

```bash
cd frontend-vite-react
npm run build    # Copies ZK keys + builds for production
npm run preview  # Preview production build locally
```

## How It Works

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Wallet as Midnight Wallet
    participant Prover as Proof Server
    participant Chain as Midnight Network

    User->>Frontend: Enter fluency level (private)
    Frontend->>Prover: Generate ZK proof
    Prover-->>Frontend: Unbound transaction with proof
    Frontend->>Wallet: Balance & sign transaction
    Wallet-->>Frontend: Finalized transaction
    Frontend->>Chain: Submit transaction
    Chain-->>Frontend: verifiedCount incremented
```

The user's fluency level **never leaves their device** as plaintext. The ZK proof proves the level meets the threshold without revealing the actual value.

## Tech Stack

| Layer | Technology |
|---|---|
| Smart Contract | Compact (Midnight ZK language) |
| Frontend | React 19 + Vite + TypeScript |
| Styling | TailwindCSS 4 |
| Routing | TanStack Router |
| Wallet Integration | `@midnight-ntwrk/dapp-connector-api` |
| Contract SDK | `@midnight-ntwrk/midnight-js-contracts` |
| Proving | `@midnight-ntwrk/midnight-js-http-client-proof-provider` |
| State Management | React Context + `levelPrivateStateProvider` |

## License

Apache-2.0
