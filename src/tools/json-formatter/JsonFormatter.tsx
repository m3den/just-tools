import { useState } from 'react';
import { Button } from '@/ui/button';
import { CopyButton } from '@/ui/copy-button';
import { Textarea } from '@/ui/textarea';
import { ToolActions, ToolError, ToolField, ToolPanel } from '@/ui/tool-panel';

const EXAMPLE = '{"name":"Just Tools","private":false,"tools":["json","base64"]}';

export default function JsonFormatter() {
  const [input, setInput] = useState(EXAMPLE);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  function transform(minify: boolean) {
    try {
      const parsed: unknown = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, minify ? 0 : 2));
      setError(null);
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? err.message : 'Invalid JSON');
    }
  }

  function clear() {
    setInput('');
    setOutput('');
    setError(null);
  }

  return (
    <ToolPanel>
      <ToolField label="JSON input" htmlFor="json-input" hint="Runs locally">
        <Textarea
          id="json-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder='{"hello":"world"}'
          spellCheck={false}
          className="min-h-48"
        />
      </ToolField>

      <ToolActions>
        <Button type="button" onClick={() => transform(false)}>
          Format
        </Button>
        <Button type="button" variant="outline" onClick={() => transform(true)}>
          Minify
        </Button>
        <Button type="button" variant="ghost" onClick={clear}>
          Clear
        </Button>
        {output && <CopyButton value={output} className="ml-auto" />}
      </ToolActions>

      {error && <ToolError>{error}</ToolError>}

      <ToolField label="Output" htmlFor="json-output">
        <Textarea
          id="json-output"
          value={output}
          readOnly
          placeholder="Formatted JSON appears here."
          spellCheck={false}
          className="min-h-48 bg-muted/40"
        />
      </ToolField>
    </ToolPanel>
  );
}
