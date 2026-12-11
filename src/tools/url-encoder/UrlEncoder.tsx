import { useMemo, useState } from 'react';
import { Button } from '@/ui/button';
import { CopyButton } from '@/ui/copy-button';
import { Textarea } from '@/ui/textarea';
import { ToolActions, ToolError, ToolField, ToolPanel } from '@/ui/tool-panel';

type Mode = 'encode' | 'decode';

export default function UrlEncoder() {
  const [mode, setMode] = useState<Mode>('encode');
  const [input, setInput] = useState('');

  const result = useMemo(() => {
    if (!input) return { output: '', error: null as string | null };

    try {
      return {
        output: mode === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input),
        error: null,
      };
    } catch {
      return {
        output: '',
        error: 'That string contains an invalid percent-encoded sequence.',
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
        <span className="text-xs text-muted-foreground">Encodes a single URL component</span>
      </div>

      <ToolField
        label={mode === 'encode' ? 'Text or URL component' : 'Percent-encoded value'}
        htmlFor="url-input"
      >
        <Textarea
          id="url-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={
            mode === 'encode' ? 'hello world & friends' : 'hello%20world%20%26%20friends'
          }
          spellCheck={false}
          className="min-h-36"
        />
      </ToolField>

      {result.error && <ToolError>{result.error}</ToolError>}

      <ToolField label="Output" htmlFor="url-output">
        <Textarea
          id="url-output"
          value={result.output}
          readOnly
          placeholder="Converted value appears here."
          spellCheck={false}
          className="min-h-36 bg-muted/40"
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
