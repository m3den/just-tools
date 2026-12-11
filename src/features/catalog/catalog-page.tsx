import { Search } from 'lucide-react';
import { useDeferredValue, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { createSearchIndex, searchTools } from '@/lib/search';
import { isTagId, TAGS } from '@/tools/tags';
import { tools } from '@/tools/registry';
import { Button } from '@/ui/button';
import { Input } from '@/ui/input';
import { StatePanel } from '@/ui/state-panel';
import { ToolCard } from './tool-card';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const rawTag = searchParams.get('tag');
  const activeTag = isTagId(rawTag) ? rawTag : null;
  const deferredQuery = useDeferredValue(query);
  const searchIndex = useMemo(() => createSearchIndex(tools), []);
  const results = useMemo(
    () => searchTools(searchIndex, tools, deferredQuery, activeTag),
    [activeTag, deferredQuery, searchIndex],
  );

  function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  const hasFilters = Boolean(query || activeTag);

  return (
    <div className="space-y-8">
      <section className="space-y-5">
        <div className="space-y-2">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Small tools. No noise.
          </h1>
          <p className="max-w-2xl text-pretty text-muted-foreground">
            A keyboard-first catalog of utilities that run entirely in your browser. Press{' '}
            <span className="font-mono text-xs text-foreground">Ctrl/Cmd K</span> and start typing.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(event) => updateParam('q', event.target.value)}
              placeholder="Search by name, tag, or description…"
              aria-label="Search tools"
              className="pl-9"
            />
          </div>
          <div className="text-sm text-muted-foreground sm:w-24 sm:text-right">
            {results.length} {results.length === 1 ? 'tool' : 'tools'}
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          <Button
            type="button"
            size="sm"
            variant={activeTag === null ? 'default' : 'outline'}
            onClick={() => updateParam('tag', null)}
          >
            All
          </Button>
          {TAGS.map((tag) => (
            <Button
              key={tag.id}
              type="button"
              size="sm"
              variant={activeTag === tag.id ? 'default' : 'outline'}
              onClick={() => updateParam('tag', activeTag === tag.id ? null : tag.id)}
            >
              {tag.label}
            </Button>
          ))}
        </div>
      </section>

      {results.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <StatePanel
          icon={Search}
          title="No tools found"
          description="Try a different search term or clear the active tag."
        >
          {hasFilters && (
            <Button type="button" variant="outline" onClick={() => setSearchParams({})}>
              Clear filters
            </Button>
          )}
        </StatePanel>
      )}
    </div>
  );
}
