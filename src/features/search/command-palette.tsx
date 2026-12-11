import { ArrowDown, ArrowUp, CornerDownLeft, ExternalLink, Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { createSearchIndex, searchTools } from '@/lib/search';
import { TAG_BY_ID } from '@/tools/tags';
import { tools } from '@/tools/registry';
import type { Tool } from '@/tools/types';
import { Badge } from '@/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/ui/dialog';
import { Kbd } from '@/ui/kbd';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchIndex = useMemo(() => createSearchIndex(tools), []);
  const results = useMemo(() => searchTools(searchIndex, tools, query), [searchIndex, query]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.getElementById(`palette-item-${selectedIndex}`)?.scrollIntoView({
      block: 'nearest',
    });
  }, [open, selectedIndex]);

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
    onOpenChange(nextOpen);
  }

  function openTool(tool: Tool) {
    handleOpenChange(false);

    if (tool.kind === 'external') {
      window.open(tool.url, '_blank', 'noopener,noreferrer');
      return;
    }

    navigate(`/tools/${tool.slug}`);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((index) => Math.min(index + 1, results.length - 1));
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((index) => Math.max(index - 1, 0));
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const selected = results[selectedIndex];
      if (selected) openTool(selected);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent hideClose className="top-[10vh] p-0">
        <DialogTitle className="sr-only">Search tools</DialogTitle>
        <DialogDescription className="sr-only">
          Search the catalog by name, tags, or description.
        </DialogDescription>

        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search tools by name, tag, or description…"
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            role="combobox"
            aria-label="Search tools"
            aria-controls="palette-results"
            aria-expanded="true"
            aria-activedescendant={results.length > 0 ? `palette-item-${selectedIndex}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
          />
          <Kbd className="hidden sm:inline-flex">Esc</Kbd>
        </div>

        <div
          id="palette-results"
          role="listbox"
          aria-label="Tools"
          className="max-h-[min(60vh,420px)] overflow-y-auto p-2"
        >
          {results.length === 0 ? (
            <div className="px-3 py-10 text-center text-sm text-muted-foreground">
              No matches for “{query}”
            </div>
          ) : (
            results.map((tool, index) => {
              const Icon = tool.icon;

              return (
                <div
                  key={tool.slug}
                  id={`palette-item-${index}`}
                  role="option"
                  aria-selected={index === selectedIndex}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => openTool(tool)}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-colors',
                    index === selectedIndex ? 'bg-muted' : 'hover:bg-muted/60',
                  )}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-background">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {tool.title}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {tool.description}
                    </span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-1 sm:flex">
                    {tool.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline">
                        {TAG_BY_ID[tag].label}
                      </Badge>
                    ))}
                    {tool.kind === 'external' && (
                      <ExternalLink
                        className="size-3.5 text-muted-foreground"
                        aria-label="External link"
                      />
                    )}
                  </span>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <ArrowUp className="size-3" aria-hidden="true" />
              <ArrowDown className="size-3" aria-hidden="true" />
              navigate
            </span>
            <span className="flex items-center gap-1">
              <CornerDownLeft className="size-3" aria-hidden="true" />
              open
            </span>
          </span>
          <span className="hidden sm:inline">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
