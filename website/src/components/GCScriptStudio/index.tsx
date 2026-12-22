import React, { useEffect, useState } from 'react';
import { examples, type GCScriptExampleId } from './examples';
import styles from './styles.module.css';

/** Hosted GCScript Studio, MIT licensed: https://github.com/GameChangerFinance/gcscript-studio */
const STUDIO_EDIT_URL = 'https://gamechangerfinance.github.io/gcscript-studio/api/2/edit/';
const GCSCRIPT_DOCS_URL = 'https://gamechangerfinance.github.io/gamechanger.wallet/';

export interface GCScriptStudioProps {
  /** Key of the example in ./examples.ts */
  example: GCScriptExampleId;
  /** Editor height in pixels */
  height?: number;
}

/**
 * Studio edit links carry the project in the URL: "1-" followed by the
 * base64url-encoded gzip of a Studio file envelope. Encoding happens in the
 * browser with CompressionStream, so the page needs no build step or package.
 */
async function encodeExample(id: GCScriptExampleId): Promise<string> {
  const { path, source } = examples[id];
  const envelope = JSON.stringify({
    format: 'gcscript-studio-file',
    version: 1,
    path,
    file: { text: source, encoding: 'utf8' },
  });
  const stream = new Blob([envelope]).stream().pipeThrough(new CompressionStream('gzip'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  const base64url = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `1-${base64url}`;
}

function studioLink(encoded: string, embedded: boolean): string {
  const url = new URL(encoded, STUDIO_EDIT_URL);
  if (embedded) url.searchParams.set('embed', 'true');
  url.searchParams.set('view', 'code');
  return url.href;
}

/**
 * Embeds an editable, runnable GCScript example. Readers can edit it, run it in
 * their wallet on preprod, and generate a dApp from it, with nothing to install.
 */
export default function GCScriptStudio({ example, height = 560 }: GCScriptStudioProps): React.ReactNode {
  const [encoded, setEncoded] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    encodeExample(example)
      .then((value) => active && setEncoded(value))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [example]);

  return (
    <figure className={styles.root}>
      {encoded ? (
        <iframe
          className={styles.frame}
          src={studioLink(encoded, true)}
          title={`GCScript Studio: editable example ${examples[example].path}`}
          height={height}
          loading="lazy"
          allow="fullscreen; clipboard-write"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms allow-modals"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className={styles.placeholder} style={{ height }}>
          {failed
            ? 'This browser cannot open the embedded editor. Use the link below instead.'
            : 'Loading GCScript Studio…'}
        </div>
      )}
      <figcaption className={styles.caption}>
        {encoded && (
          <a href={studioLink(encoded, false)} target="_blank" rel="noopener noreferrer">
            Open in a new tab
          </a>
        )}
        {encoded && ' · '}
        <a href={GCSCRIPT_DOCS_URL} target="_blank" rel="noopener noreferrer">
          GCScript documentation
        </a>
      </figcaption>
    </figure>
  );
}
