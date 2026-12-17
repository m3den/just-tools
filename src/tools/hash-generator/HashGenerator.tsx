import { useState } from 'react';
import { Button } from '@/ui/button';
import { CopyButton } from '@/ui/copy-button';
import { Select } from '@/ui/select';
import { Textarea } from '@/ui/textarea';
import { ToolActions, ToolError, ToolField, ToolPanel } from '@/ui/tool-panel';

type Algorithm = 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512';

const ALGORITHMS: Algorithm[] = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];

function toHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export default function HashGenerator() {
  const [text, setText] = useState('');
  const [algorithm, setAlgorithm] = useState<Algorithm>('SHA-256');
  const [hash, setHash] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function generate() {
    if (!text) {
      setHash('');
      setError(null);
      return;
    }

    try {
      setBusy(true);
      setError(null);
      const digest = await crypto.subtle.digest(algorithm, new TextEncoder().encode(text));
      setHash(toHex(digest));
    } catch {
      setError('Hashing is not available in this browser context.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <ToolPanel>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <ToolField label="Text to hash" htmlFor="hash-input">
          <Textarea
            id="hash-input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Type or paste text…"
            spellCheck={false}
            className="min-h-40"
          />
        </ToolField>
        <ToolField label="Algorithm" htmlFor="hash-algorithm">
          <Select
            id="hash-algorithm"
            value={algorithm}
            onChange={(event) => setAlgorithm(event.target.value as Algorithm)}
            className="sm:w-36"
          >
            {ALGORITHMS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </Select>
        </ToolField>
      </div>

      <ToolActions>
        <Button type="button" onClick={() => void generate()} disabled={busy}>
          {busy ? 'Hashing…' : 'Generate hash'}
        </Button>
        <CopyButton value={hash} />
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setText('');
            setHash('');
            setError(null);
          }}
          disabled={!text && !hash}
        >
          Clear
        </Button>
      </ToolActions>

      {error && <ToolError>{error}</ToolError>}

      <ToolField label="Hex digest" htmlFor="hash-output">
        <Textarea
          id="hash-output"
          value={hash}
          readOnly
          placeholder="The hex digest appears here."
          spellCheck={false}
          className="min-h-24 bg-muted/40"
        />
      </ToolField>
    </ToolPanel>
  );
}
