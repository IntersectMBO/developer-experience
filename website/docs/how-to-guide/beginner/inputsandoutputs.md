---
sidebar_label: "Inputs and Outputs"
sidebar_position: 1
---

import GCScriptStudio from '@site/src/components/GCScriptStudio';

# Inputs and Outputs

The fundamental concepts to understand the EUTxO (Extended Unspent Transaction Output) model of Cardano is inputs and outputs. Understanding it is key to developing on Cardano.

Let’s use a vending machine analogy to explain inputs and outputs in Cardano transactions.

## 1. **How Vending Machine works**

### a. Outputs as Items in the Vending Machine

- Think of outputs as items (e.g., snacks or drinks) in a vending machine. Each item has:

  - A value (e.g., $1 for a soda).

  - A label (e.g., "A1" for the soda’s location).

  - A condition (e.g., you need to insert $1 to get the soda).

### b. Inputs as Money Inserted

- Inputs are like the money you insert into the vending machine.

### c. Transaction as the Purchase Process

- A transaction is like the process of buying something from the vending machine:

  - You insert money (inputs).

  - You select the item you want (outputs).

  - The vending machine gives you the item and any change (new outputs).

## 2. How It Works in Cardano

Let’s map the vending machine analogy to Cardano transactions:

### a. Outputs (Items in the Vending Machine)

- Each output in Cardano is like an item in the vending machine:

  - Value: The amount of ADA or assets it holds.

  - Address: The condition for spending it (like the label on the vending machine).

  - Data Payload: Optional metadata (like the ingredients list on the snack).

### b. Inputs (Money Inserted)

- Inputs are references to existing outputs (items) that you want to spend. For example:

  - You reference a specific output (e.g., "I want to spend this 10 ADA output").

  - This is like picking a $10 bill from your wallet and inserting a $10 bill into the vending machine.

### c. Transaction (Purchase Process)

- A transaction is the process of:

  - Selecting which outputs (from your available bills) to spend (picking a $10 bill).

  - Creating new outputs (pick items or change).

  - Ensuring the total value of inputs equals the total value of outputs (plus fees).

## Try It in Your Browser

Build a real transaction and watch the vending machine at work. The example below is written in [GCScript](https://gamechangerfinance.github.io/gamechanger.wallet/), a JSON-based language that a browser wallet runs for you, on the **preprod testnet**. It pays 1 tADA to Alice and 1.5 tADA to Bob. Your wallet picks the inputs, the bills from your wallet, and adds one more output for your change.

<GCScriptStudio example="inputs-and-outputs" />

- **Run** opens [GameChanger Wallet](https://wallet.gamechanger.finance/), which shows the inputs, the outputs and the fee before you sign. The result includes a link to the transaction on a preprod explorer.
- The wallet may add a small extra output that supports community and infrastructure providers; see its [earn page](https://wallet.gamechanger.finance/earn).
- Alice and Bob are demo addresses: tADA sent to them does not come back.

**Need test ADA?** Open a burner wallet on [preprod](https://wallet.gamechanger.finance/?networkTag=preprod) in a regular browser window; with a zero balance, the wallet offers an in-wallet airdrop. The [Cardano testnet faucet](https://docs.cardano.org/cardano-testnet/tools/faucet/) works too.

## Take the Quiz!

Test your knowledge on Inputs and Outputs in Cardano transactions by taking this quiz. Click the link below to get started:

[Cardano Inputs and Outputs Quiz](https://docs.google.com/forms/d/1eCCFqbBCcA17-JDbdRKCytHjumx6ISyGOolpNqz-MCc/edit)
