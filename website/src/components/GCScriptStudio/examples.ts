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
} satisfies Record<string, GCScriptExample>;

export type GCScriptExampleId = keyof typeof examples;
