import { diffLines } from 'diff';
import { useMemo, useState } from 'react';
import { Button } from '@/ui/button';
import { Textarea } from '@/ui/textarea';
import { ToolActions, ToolField, ToolPanel } from '@/ui/tool-panel';

const LEFT_EXAMPLE = `The quick brown fox
jumps over the lazy dog.
This line stays.`;

const RIGHT_EXAMPLE = `The quick brown fox
leaps over the lazy dog.
This line stays.
This line is new.`;

function countLines(value: string) {
  return value.replace(/\n$/, '').split('\n').length;
}

export default function DiffTool() {
  const [left, setLeft] = useState(LEFT_EXAMPLE);
  const [right, setRight] = useState(RIGHT_EXAMPLE);
  const changes = useMemo(() => diffLines(left, right), [left, right]);

  const stats = useMemo(
    () =>
      changes.reduce(
        (total, change) => {
          if (change.added) total.added += countLines(change.value);
          if (change.removed) total.removed += countLines(change.value);
          return total;
        },
        { added: 0, removed: 0 },
      ),
    [changes],
  );

  function clear() {
    setLeft('');
    setRight('');
  }

  function swap() {
    setLeft(right);
    setRight(left);
  }

  return (
    <ToolPanel>
      <div className="grid gap-4 md:grid-cols-2">
        <ToolField label="Original" htmlFor="diff-left">
          <Textarea
            id="diff-left"
            value={left}
            onChange={(event) => setLeft(event.target.value)}
            spellCheck={false}
            className="min-h-48"
          />
        </ToolField>
        <ToolField label="Changed" htmlFor="diff-right">
          <Textarea
            id="diff-right"
            value={right}
            onChange={(event) => setRight(event.target.value)}
            spellCheck={false}
            className="min-h-48"
          />
        </ToolField>
      </div>

      <ToolActions>
        <Button type="button" variant="outline" onClick={swap}>
          Swap sides
        </Button>
        <Button type="button" variant="ghost" onClick={clear}>
          Clear
        </Button>
        <span className="ml-auto text-xs text-muted-foreground">
          <span className="text-emerald-600 dark:text-emerald-400">+{stats.added}</span>{' '}
          <span className="text-red-600 dark:text-red-400">−{stats.removed}</span>
        </span>
      </ToolActions>

      <div className="overflow-hidden rounded-lg border border-border bg-card font-mono text-sm">
        {changes.map((change, index) => {
          const prefix = change.added ? '+' : change.removed ? '-' : ' ';
          const tone = change.added
            ? 'border-emerald-500/60 bg-emerald-500/10'
            : change.removed
              ? 'border-red-500/60 bg-red-500/10'
              : 'border-transparent';

          return (
            <div key={index} className={`border-l-2 px-3 py-1.5 ${tone}`}>
              {change.value
                .replace(/\n$/, '')
                .split('\n')
                .map((line, lineIndex) => (
                  <div key={lineIndex} className="flex gap-2">
                    <span className="select-none text-muted-foreground" aria-hidden="true">
                      {prefix}
                    </span>
                    <span className="whitespace-pre-wrap break-all">{line || ' '}</span>
                  </div>
                ))}
            </div>
          );
        })}
      </div>
    </ToolPanel>
  );
}
