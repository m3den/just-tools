import { useMemo, useState } from 'react';
import { Button } from '@/ui/button';
import { CopyButton } from '@/ui/copy-button';
import { Textarea } from '@/ui/textarea';
import { ToolActions, ToolError, ToolField, ToolPanel } from '@/ui/tool-panel';

type Mode = 'encode' | 'decode';

function encodeBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function decodeBase64(value: string) {
  const binary = atob(value.replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export default function Base64Tool() {
  const [mode, setMode] = useState<Mode>('encode');
  const [input, setInput] = useState('');

  const result = useMemo(() => {
    if (!input) return { output: '', error: null as string | null };

    try {
      return {
        output: mode === 'encode' ? encodeBase64(input) : decodeBase64(input),
        error: null,
      };
    } catch {
      return {
        output: '',
        error:
          mode === 'decode'
            ? 'That does not look like valid Base64.'
            : 'This text could not be encoded.',
      };
    }
  }, [input, mode]);

  return (
    <ToolPanel>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-border p-0.5">
          <Button
            type="button"
            variant={mode === 'encode' ? 'secondary' : 'ghost'}
            size="sm"
            aria-pressed={mode === 'encode'}
            onClick={() => setMode('encode')}
          >
            Encode
          </Button>
          <Button
            type="button"
            variant={mode === 'decode' ? 'secondary' : 'ghost'}
            size="sm"
            aria-pressed={mode === 'decode'}
            onClick={() => setMode('decode')}
          >
            Decode
          </Button>
        </div>
        <span className="text-xs text-muted-foreground">UTF-8 support included</span>
      </div>

      <ToolField label={mode === 'encode' ? 'Plain text' : 'Base64'} htmlFor="base64-input">
        <Textarea
          id="base64-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={mode === 'encode' ? 'Hello, world!' : 'SGVsbG8sIHdvcmxkIQ=='}
          spellCheck={false}
          className="min-h-40"
        />
      </ToolField>

      {result.error && <ToolError>{result.error}</ToolError>}

      <ToolField label="Output" htmlFor="base64-output">
        <Textarea
          id="base64-output"
          value={result.output}
          readOnly
          placeholder={mode === 'encode' ? 'Base64 appears here.' : 'Decoded text appears here.'}
          spellCheck={false}
          className="min-h-40 bg-muted/40"
        />
      </ToolField>

      <ToolActions>
        <CopyButton value={result.output} />
        <Button type="button" variant="ghost" onClick={() => setInput('')} disabled={!input}>
          Clear
        </Button>
      </ToolActions>
    </ToolPanel>
  );
}
