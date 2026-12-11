import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TAG_BY_ID } from '@/tools/tags';
import type { Tool } from '@/tools/types';
import { Badge } from '@/ui/badge';

const cardClassName =
  'group flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/50 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors group-hover:border-accent/40">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {tool.kind === 'external' && (
          <Badge variant="outline" className="gap-1">
            <ExternalLink className="size-3" aria-hidden="true" />
            External
          </Badge>
        )}
      </div>

      <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">{tool.title}</h3>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">{tool.description}</p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {tool.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {TAG_BY_ID[tag].label}
          </Badge>
        ))}
      </div>
    </>
  );

  if (tool.kind === 'external') {
    return (
      <a href={tool.url} target="_blank" rel="noopener noreferrer" className={cardClassName}>
        {content}
      </a>
    );
  }

  return (
    <Link to={`/tools/${tool.slug}`} className={cardClassName}>
      {content}
    </Link>
  );
}
