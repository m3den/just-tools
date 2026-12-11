import { useMemo, useState } from 'react';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { Textarea } from '@/ui/textarea';
import { ToolError, ToolField, ToolPanel } from '@/ui/tool-panel';

const FLAGS = [
  { id: 'g', label: 'g' },
  { id: 'i', label: 'i' },
  { id: 'm', label: 'm' },
  { id: 's', label: 's' },
  { id: 'u', label: 'u' },
] as const;

interface MatchResult {
  index: number;
  value: string;
  groups: string[];
}

function runRegex(pattern: string, flags: string, text: string) {
  if (!pattern) return { matches: [] as MatchResult[], error: null as string | null };

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (error) {
    return {
      matches: [] as MatchResult[],
      error: error instanceof Error ? error.message : 'Invalid regular expression.',
    };
  }

  const matches: MatchResult[] = [];

  if (regex.global) {
    for (const match of text.matchAll(regex)) {
      matches.push({
        index: match.index ?? 0,
        value: match[0],
        groups: match.slice(1).map((group) => group ?? ''),
      });
    }
  } else {
    const match = regex.exec(text);
    if (match) {
      matches.push({
        index: match.index,
        value: match[0],
        groups: match.slice(1).map((group) => group ?? ''),
      });
    }
  }

  return { matches, error: null };
}

export default function RegexTester() {
  const [pattern, setPattern] = useState('\\b\\w+\\b');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('Paste text here and inspect the matches.');

  const { matches, error } = useMemo(() => runRegex(pattern, flags, text), [flags, pattern, text]);

  function toggleFlag(flag: string) {
    setFlags((current) =>
      current.includes(flag) ? current.replace(flag, '') : `${current}${flag}`,
    );
  }

  return (
    <ToolPanel>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <ToolField label="Pattern" htmlFor="regex-pattern">
          <Input
            id="regex-pattern"
            value={pattern}
            onChange={(event) => setPattern(event.target.value)}
            spellCheck={false}
            className="font-mono"
          />
        </ToolField>

        <ToolField label="Flags">
          <div className="flex gap-1">
            {FLAGS.map((flag) => {
              const active = flags.includes(flag.id);
              return (
                <Button
                  key={flag.id}
                  type="button"
                  size="sm"
                  variant={active ? 'secondary' : 'outline'}
                  aria-pressed={active}
                  onClick={() => toggleFlag(flag.id)}
                  className="font-mono"
                >
                  {flag.label}
                </Button>
              );
            })}
          </div>
        </ToolField>
      </div>

      <ToolField label="Test string" htmlFor="regex-text">
        <Textarea
          id="regex-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          spellCheck={false}
          className="min-h-40"
        />
      </ToolField>

      {error ? (
        <ToolError>{error}</ToolError>
      ) : (
        <div className="rounded-lg border border-border bg-muted/30 p-4">
          <div className="text-sm font-medium text-foreground">
            {matches.length} {matches.length === 1 ? 'match' : 'matches'}
          </div>

          {matches.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">No matches in this text.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {matches.map((match, index) => (
                <li
                  key={`${match.index}-${index}`}
                  className="rounded-md border border-border bg-card p-3 font-mono text-sm"
                >
                  <div className="text-xs text-muted-foreground">
                    Match {index + 1} at index {match.index}
                  </div>
                  <div className="mt-1 break-all text-foreground">
                    {match.value || '(empty match)'}
                  </div>
                  {match.groups.length > 0 && (
                    <div className="mt-2 break-all text-xs text-muted-foreground">
                      Groups:{' '}
                      {match.groups
                        .map((group, groupIndex) => `$${groupIndex + 1}=${group || '∅'}`)
                        .join(' · ')}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </ToolPanel>
  );
}
