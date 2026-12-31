/**
 * Cardano value helpers shared by the runnable examples in the beginner guides.
 *
 * Every `jsx live` block in `docs/how-to-guide/beginner/numbers-and-identifiers.md`
 * and `docs/tutorials/cip-30-wallet-connect-mesh.md` draws these names from
 * `ReactLiveScope` (src/theme/ReactLiveScope/index.tsx) instead of repeating the
 * same arithmetic in each block. Change a rule here and every example follows.
 *
 * No imports beyond the browser/Node globals: `TextEncoder` is available in both.
 */

/** One ADA is 1,000,000 lovelace; the ledger has no smaller unit. */
export const LOVELACE_PER_ADA = 1_000_000;

/**
 * Convert ADA (may have decimals) to the integer lovelace the ledger expects.
 * Rounds to the nearest lovelace, as a wallet does.
 */
export const adaToLovelace = (ada: number): number =>
  Math.round(ada * LOVELACE_PER_ADA);

/** Format lovelace as ADA for display only; never do arithmetic on this. */
export const lovelaceToAda = (lovelace: number): number => lovelace / LOVELACE_PER_ADA;

/**
 * Asset names are bytes, not text: encode UTF-8 as lowercase hex.
 * An empty name encodes to an empty string, which is legal.
 */
export const utf8ToHex = (text: string): string =>
  Array.from(new TextEncoder().encode(text), (byte) => byte.toString(16).padStart(2, '0')).join('');

/**
 * A native asset's `unit` is its policy ID followed by the asset name in hex,
 * with no separator. ADA is the special case `"lovelace"`.
 */
export const assetUnit = (policyId: string, assetName: string): string =>
  policyId + utf8ToHex(assetName);

/** A policy ID is a 28-byte minting script hash: exactly 56 hex characters. */
export const isValidPolicyId = (policyId: string): boolean =>
  /^[0-9a-fA-F]{56}$/.test(policyId);

export type AddressNetwork = 'testnet' | 'mainnet' | 'unknown';

export interface AddressInfo {
  /** Bech32 human-readable prefix: `addr_test`, `addr`, `stake`, … Empty when absent. */
  prefix: string;
  network: AddressNetwork;
  /** Address kind and payment credential, read from the header byte. */
  kind: string;
  /** Byron addresses are base58 and carry no bech32 prefix. */
  isByron: boolean;
}

/** Bech32 data alphabet. It deliberately has no `1`, so the first `1` is the separator. */
const BECH32_ALPHABET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';

/** Header-byte type (top 4 bits of the first data character) to a readable label. */
const ADDRESS_KINDS: Record<number, string> = {
  0: 'base address, key payment credential',
  1: 'base address, script payment credential',
  2: 'base address, key payment credential',
  3: 'base address, script payment credential',
  4: 'pointer address, key payment credential',
  5: 'pointer address, script payment credential',
  6: 'enterprise address, key payment credential',
  7: 'enterprise address, script payment credential',
  14: 'reward (stake) address, key credential',
  15: 'reward (stake) address, script credential',
};

/**
 * Read the network and credential kind from a Shelley (bech32) or Byron
 * address prefix and header byte. This does not verify the checksum: it is
 * prefix and string parsing only, and the page that uses it says so.
 */
export const inspectAddress = (address: string): AddressInfo => {
  const isByron = /^(DdzFF|Ae2|Ae2td)/.test(address);

  // The separator is the first "1"; the bech32 data alphabet has no "1" in it.
  const cut = address.indexOf('1');
  const prefix = cut > 0 ? address.slice(0, cut) : '';
  const data = cut > 0 ? address.slice(cut + 1) : '';
  const first = data.length > 0 ? BECH32_ALPHABET.indexOf(data[0]) : -1;
  const type = first >= 0 ? first >> 1 : -1;

  const network: AddressNetwork = prefix.endsWith('_test')
    ? 'testnet'
    : prefix.startsWith('addr') || prefix.startsWith('stake')
      ? 'mainnet'
      : 'unknown';

  return {
    prefix,
    network,
    kind: ADDRESS_KINDS[type] ?? 'not a Shelley address',
    isByron,
  };
};
