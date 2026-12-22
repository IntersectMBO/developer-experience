/**
 * GCScript examples embedded by <GCScriptStudio>.
 *
 * Each entry is the exact JSONC source a reader sees in the editor. The
 * component encodes it into a GCScript Studio link in the browser, so this file
 * is the single source of truth: edit an example here and the embed follows.
 * Keep examples small and commented; they target the Cardano preprod testnet.
 */
export interface GCScriptExample {
  /** File name shown in the Studio project explorer */
  path: string;
  /** JSONC source opened in the editor */
  source: string;
}

export const examples = {
  'addresses': {
    path: 'addresses.gcscript',
    source: `// Addresses: inspect your own Cardano address
// Companion to the Intersect DevEx "Addresses" guide. Nothing is signed or sent.
// GCScript docs: https://gamechangerfinance.github.io/gamechanger.wallet/
// Addresses in the wallet: https://gamechangerfinance.github.io/gamechanger.wallet/docs/workspaces/addresses/
// Inline Scripting Language (ISL): https://gamechangerfinance.github.io/gamechanger.wallet/docs/gcscript/isl/
{
  "type": "script",
  "title": "Addresses: inspect your own Cardano address",
  "exportAs": "addressLab",
  "run": {
    // 1. Which network is the wallet on? (preprod for this guide)
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/getNetworkInfo.html
    "network": { "type": "getNetworkInfo" },
    // 2. The address your wallet is using right now
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/getCurrentAddress.html
    "address": { "type": "getCurrentAddress" },
    // 3. Decode it: network, payment part and staking part
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/macro.html
    "addressInfo": {
      "type": "macro",
      "run": "{getAddressInfo(get('cache.address'))}"
    }
  }
}
`,
  },
  'first-payment': {
    path: 'first-payment.gcscript',
    source: `// First payment: send tADA with no wallet-connect code
// Companion to the Intersect DevEx "Wallet connect and a first payment" tutorial.
// Pays 1 tADA to yourself. Put any preprod address in "receiver" to pay someone else.
// Then use Output to generate an HTML, React or Express dapp from this script.
// GCScript docs: https://gamechangerfinance.github.io/gamechanger.wallet/
// Transactions quick start: https://gamechangerfinance.github.io/gamechanger.wallet/docs/transactions/quick-start/
// Return modes: https://gamechangerfinance.github.io/gamechanger.wallet/docs/gcscript/syntax/#breaking-the-default-isomorphism
{
  "type": "script",
  "title": "First payment: send tADA with no wallet-connect code",
  "exportAs": "payment",
  "return": { "mode": "all" },
  "run": {
    // 1. Who gets paid: your own address for this demo
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/getCurrentAddress.html
    "receiver": { "type": "getCurrentAddress" },
    // 2. Build the payment
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/buildTx.html
    "build": {
      "type": "buildTx",
      "tx": {
        "outputs": [
          {
            "address": "{get('cache.receiver')}",
            "assets": [{ "policyId": "ada", "assetName": "ada", "quantity": "1000000" }]
          }
        ],
        "options": {
          // No change optimization: keeps the UTXO picture simple
          "changeOptimizer": "NO",
          // Seamless support for multisig wallets
          // Docs: https://gamechangerfinance.github.io/gamechanger.wallet/docs/workspaces/multisigs/
          "autoProvision": { "workspaceNativeScript": true },
          "autoOptionalSigners": { "nativeScript": true }
        }
      }
    },
    // 3. Sign it
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/signTxs.html
    "sign": {
      "type": "signTxs",
      "detailedPermissions": false,
      "txs": ["{get('cache.build.txHex')}"]
    },
    // 4. Submit it, without waiting for indexers
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/submitTxs.html
    "submit": {
      "type": "submitTxs",
      "mode": "noWait",
      "txs": "{get('cache.sign')}"
    },
    // 5. Shape the export your dapp will read
    // Docs: https://wallet.gamechanger.finance/doc/api/v2/macro.html
    "result": {
      "type": "macro",
      "run": {
        "txHash": "{get('cache.build.txHash')}",
        "explorer": "{join('',getArray('https://preprod.cardanoscan.io/transaction/',get('cache.build.txHash')))}",
        "paidTo": "{get('cache.receiver')}"
      }
    }
  }
}
`,
  },
} satisfies Record<string, GCScriptExample>;

export type GCScriptExampleId = keyof typeof examples;
