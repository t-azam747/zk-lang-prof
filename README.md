# ZKLang - Privacy-Preserving Fluency Verification

**ZKLang** is a privacy-focused smart contract built on the **Midnight Network** that allows users to verify their language fluency certifications without exposing sensitive personal data.

Using Zero-Knowledge (ZK) proofs, users can demonstrate they meet a required fluency level while keeping their exact test scores, testing institution, and certificate ID private.

## 🚀 What it does

ZKLang enables a trustless verification system where:
1.  **Users prove** they possess a certified test result.
2.  **Users prove** their fluency level meets or exceeds a required threshold (e.g., Level 7 on a 1-10 scale).
3.  **Privacy is preserved**: The verifier (and the public ledger) only sees a valid "Proof of Fluency" without ever accessing the underlying certificate data.

This approach prevents data leaks and allows selective disclosure of credentials.

## ✨ Features

-   **Zero-Knowledge Fluency Proofs**: Verify `level >= required_level` without revealing the exact score.
-   **Data Privacy**: Keeps the testing institution and certificate ID completely off-chain and private.
-   **Midnight Network Integration**: Leverages the Midnight blockchain for secure, private smart contract execution.
-   **Tamper-Proof Verification**: ensure that only valid, certified results are accepted.

## 📜 Deployed Smart Contract

The ZKLang smart contract is deployed on the Midnight Testnet.

-   **Contract Address**: `ae834b7cb18bc4fa122d1e0e12e25a10b1867194913a7bb0567e2433a5a578a7`
-   **Source File**: `counter-contract/src/zklang.compact`

## 🛠️ Project Structure

This repository typically includes:

-   `counter-contract/`: Contains the `zklang.compact` smart contract source code and build scripts.
-   `counter-cli/`: A Command Line Interface for interacting with the deployed contract (deploying, proving, verifying).

## 📦 Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18+)
-   [Midnight Compact Tools](https://docs.midnight.network/)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/zklang-project.git
    cd zklang-project
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Compile the contract:
    ```bash
    npm run compile:zklang
    ```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the Apache 2.0 License - see the [LICENSE](LICENSE) file for details.
