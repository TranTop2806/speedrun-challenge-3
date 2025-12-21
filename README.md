# 🚩 Challenge 3: Dice Game

This project is a solution for Challenge 3 of SpeedRunEthereum. It demonstrates a randomness vulnerability in smart contracts and how to exploit it using an attacking contract.

## 🔗 Links
- **Live Demo:** https://nextjs-clprxhxvt-tranvananhthu280604-gmailcoms-projects.vercel.app
- **RiggedRoll Contract (Sepolia):** https://sepolia.etherscan.io/address/0x5E8109E963Ad9330Fcf1032E193BC4DD698766ED#code
- **DiceGame Contract (Sepolia):** https://sepolia.etherscan.io/address/0x376bBaD72f1956Bb62cb4C2CD172ca368F0eb3d3#code

## 🛠 Vulnerability Explained
The `DiceGame` contract uses `blockhash(block.number - 1)` to generate randomness. 
Since smart contracts execute within the same transaction context:
1.  The `RiggedRoll` contract calculates the randomness **exactly** like the `DiceGame`.
2.  If the result is a loss (> 5), the transaction reverts (saving the bet money).
3.  If the result is a win (<= 5), the contract calls `rollTheDice()` and wins the prize.

## 💻 Smart Contracts
1.  **DiceGame.sol:** The victim contract. Uses blockhash for randomness.
2.  **RiggedRoll.sol:** The attacker contract. Predicts the outcome and only bets when winning is guaranteed.

## 🏃‍♂️ How to Run Locally

Prerequisites: Node.js (>= v18.17), Yarn, Git.

```bash
# 1. Clone & Install
git clone [https://github.com/USERNAME/speedrun-challenge-3.git](https://github.com/USERNAME/speedrun-challenge-3.git)
cd speedrun-challenge-3
yarn install

# 2. Start Chain
yarn chain

# 3. Deploy
yarn deploy

# 4. Start Frontend
yarn start
```