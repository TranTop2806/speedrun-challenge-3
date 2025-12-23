# Challenge 3: Dice Game - Randomness Exploit

This project is a solution for Challenge 3 of SpeedRunEthereum. It demonstrates a critical vulnerability in generating randomness on-chain using `blockhash` and how to exploit it using a malicious contract.

## Links
- **Live Demo:** [https://nextjs-clprxhxvt-tranvananhthu280604-gmailcoms-projects.vercel.app](https://nextjs-clprxhxvt-tranvananhthu280604-gmailcoms-projects.vercel.app)
- **RiggedRoll Contract (Sepolia):** [0x5E8109E963Ad9330Fcf1032E193BC4DD698766ED](https://sepolia.etherscan.io/address/0x5E8109E963Ad9330Fcf1032E193BC4DD698766ED#code)
- **DiceGame Contract (Sepolia):** [0x376bBaD72f1956Bb62cb4C2CD172ca368F0eb3d3](https://sepolia.etherscan.io/address/0x376bBaD72f1956Bb62cb4C2CD172ca368F0eb3d3#code)

## Vulnerability Explained

The `DiceGame` contract uses `blockhash(block.number - 1)` to generate a "random" number.
**The Flaw:** Smart contracts execute within the same transaction context (same block).
1.  **Prediction:** The `RiggedRoll` (attacker) contract calculates the random number using the exact same logic as `DiceGame` *before* sending the transaction.
2.  **Execution:**
    - If the calculation shows a **WIN** (roll <= 2), it calls `rollTheDice()` to claim the prize.
    - If the calculation shows a **LOSS**, it reverts the transaction immediately.
3.  **Result:** The attacker never loses ETH, they only pay gas fees for failed attempts.

## Smart Contracts
1.  **DiceGame.sol:** The "Victim". Holds the prize pool and uses weak randomness.
2.  **RiggedRoll.sol:** The "Attacker". Predicts the outcome and only bets when guaranteed to win.

---

## How to Run Locally

Prerequisites: [Node.js](https://nodejs.org/) (>= v18.17) and [Yarn](https://yarnpkg.com/).

### 1. Clone & Install
```bash
git clone [https://github.com/TranTop2806/speedrun-challenge-3.git](https://github.com/TranTop2806/speedrun-challenge-3.git)
cd speedrun-challenge-3
yarn install
```
### 2. Start the Local Chain
Open Terminal 1:

```Bash
yarn chain
```
### 3. Deploy Contracts
Open Terminal 2. This deploys both the Victim and Attacker contracts:

```Bash
yarn deploy
```
### 4. Start the Frontend
Open Terminal 3:

```Bash
yarn start
```
Visit http://localhost:3000 to see the game.

### How to Test the Exploit (Hacking the Game)
Follow these steps to drain the DiceGame contract locally:

#### Step 1: Analyze the Setup
On the frontend, observe two contracts:

DiceGame: Initial Balance ~0.05 ETH (The prize pool).

RiggedRoll: Initial Balance 0 ETH.

#### Step 2: Fund the Attacker
To place a bet, the RiggedRoll contract needs some ETH.

Use the faucet (top right) to get local ETH.

Send 0.05 ETH from your wallet to the RiggedRoll Address (You can copy the address from the UI or Debug tab).

Result: RiggedRoll balance should update to 0.05 ETH.

#### Step 3: The Attack (Manual)
Go to the RiggedRoll tab/component on the UI.

Click the "Rigged Roll" button.

Observation:

If the current block is a "Losing Block": The transaction might fail/revert, or nothing happens (your ETH is safe).

If the current block is a "Winning Block": The transaction succeeds.

Result: You will see the DiceGame balance decrease and RiggedRoll balance increase.

#### Step 4: Automate the Attack (Optional)
If you want to drain the contract automatically:

In Terminal 2, run the provided script (if available in your repo) or keep clicking the button on the frontend until the DiceGame is empty.

Winning Condition: The DiceGame balance reaches 0.

### Contract Verification
To verify the contracts on Sepolia:

```Bash
yarn verify --network sepolia
```
📄 License
MIT