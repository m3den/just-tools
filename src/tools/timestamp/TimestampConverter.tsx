import { useState } from 'react';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { ToolActions, ToolError, ToolField, ToolPanel } from '@/ui/tool-panel';

function formatLocal(date: Date) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'full',
    timeStyle: 'long',
  }).format(date);
}

export default function TimestampConverter() {
  const initial = new Date();
  const [timestamp, setTimestamp] = useState(String(Math.floor(initial.getTime() / 1000)));
  const [iso, setIso] = useState(initial.toISOString());
  const [date, setDate] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  function fromTimestamp() {
    const raw = timestamp.trim();
    if (!/^-?\d+$/.test(raw)) {
      setError('Enter a whole number of seconds or milliseconds.');
      return;
    }

    const value = Number(raw);
    const milliseconds = Math.abs(value) >= 1e12 ? value : value * 1000;
    const next = new Date(milliseconds);

    if (Number.isNaN(next.getTime())) {
      setError('That timestamp is outside the supported date range.');
      return;
    }

    setDate(next);
    setIso(next.toISOString());
    setError(null);
  }

  function fromIso() {
    const next = new Date(iso);
    if (Number.isNaN(next.getTime())) {
      setError('Enter a valid ISO 8601 date or another parseable date string.');
      return;
    }

    setDate(next);
    setTimestamp(String(Math.floor(next.getTime() / 1000)));
    setError(null);
  }

  function handleNow() {
    const next = new Date();
    setDate(next);
    setTimestamp(String(Math.floor(next.getTime() / 1000)));
    setIso(next.toISOString());
    setError(null);
  }

  return (
    <ToolPanel>
      <div className="grid gap-5 md:grid-cols-2">
        <ToolField label="Unix timestamp" htmlFor="unix-input" hint="seconds or milliseconds">
          <Input
            id="unix-input"
            value={timestamp}
            onChange={(event) => setTimestamp(event.target.value)}
            inputMode="numeric"
            spellCheck={false}
            className="font-mono"
          />
          <Button type="button" variant="outline" onClick={fromTimestamp}>
            Convert to date
          </Button>
        </ToolField>

        <ToolField label="ISO 8601 / date string" htmlFor="iso-input">
          <Input
            id="iso-input"
            value={iso}
            onChange={(event) => setIso(event.target.value)}
            spellCheck={false}
            className="font-mono"
          />
          <Button type="button" variant="outline" onClick={fromIso}>
            Convert to timestamp
          </Button>
        </ToolField>
      </div>

      <ToolActions>
        <Button type="button" variant="secondary" onClick={handleNow}>
          Use current time
        </Button>
      </ToolActions>

      {error && <ToolError>{error}</ToolError>}

      <div className="grid gap-4 rounded-lg border border-border bg-muted/30 p-4 sm:grid-cols-2">
        <Result label="Unix seconds" value={String(Math.floor(date.getTime() / 1000))} />
        <Result label="Unix milliseconds" value={String(date.getTime())} />
        <Result label="ISO 8601 (UTC)" value={date.toISOString()} />
        <Result label="Local time" value={formatLocal(date)} />
      </div>
    </ToolPanel>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="mt-1 break-all font-mono text-sm text-foreground">{value}</div>
    </div>
  );
}
