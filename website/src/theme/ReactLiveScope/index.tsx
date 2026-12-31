// @theme-original, not @theme: inside the swizzle of a component, @theme resolves
// to the swizzle itself and the module initialises before it exists.
import React from 'react';
import OriginalReactLiveScope from '@theme-original/ReactLiveScope';
import * as cardano from '@site/src/utils/cardano';

/**
 * Adds the Cardano value helpers to the react-live scope.
 *
 * Live code blocks cannot contain imports — the editor only sees names the
 * scope provides — so the shared helpers are handed to every playground here.
 * The beginner guides then call `adaToLovelace`, `assetUnit`, `inspectAddress`
 * and friends directly, instead of each block carrying its own copy of the
 * arithmetic. See src/utils/cardano.ts for the helper source.
 */
const baseScope = OriginalReactLiveScope as Record<string, unknown>;

const ReactLiveScope: Record<string, unknown> = {
  ...baseScope,
  React,
  ...cardano,
};

export default ReactLiveScope;
