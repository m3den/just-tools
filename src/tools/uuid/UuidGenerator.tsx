import { useState } from 'react';
import { Button } from '@/ui/button';
import { CopyButton } from '@/ui/copy-button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { ToolActions, ToolField, ToolPanel } from '@/ui/tool-panel';

function fallbackUuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16);
    const value = character === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

function createUuid() {
  return typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : fallbackUuid();
}

function createUuids(count: number) {
  return Array.from({ length: count }, createUuid);
}

export default function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uuids, setUuids] = useState<string[]>(() => createUuids(5));

  function regenerate() {
    const safeCount = Math.min(50, Math.max(1, Math.floor(Number(count) || 1)));
    setCount(safeCount);
    setUuids(createUuids(safeCount));
  }

  return (
    <ToolPanel>
      <ToolField label="How many UUIDs?" htmlFor="uuid-count" hint="1–50">
        <Input
          id="uuid-count"
          type="number"
          min={1}
          max={50}
          value={count}
          onChange={(event) => setCount(Number(event.target.value))}
          className="w-32"
        />
      </ToolField>

      <ToolActions>
        <Button type="button" onClick={regenerate}>
          Generate
        </Button>
        <CopyButton value={uuids.join('\n')} />
      </ToolActions>

      <ToolField label="UUID v4 values" htmlFor="uuid-output">
        <Textarea
          id="uuid-output"
          value={uuids.join('\n')}
          readOnly
          spellCheck={false}
          className="min-h-48 bg-muted/40"
        />
      </ToolField>
    </ToolPanel>
  );
}
