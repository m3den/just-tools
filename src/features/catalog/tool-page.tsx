import { ArrowLeft } from 'lucide-react';
import { Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ToolErrorBoundary } from '@/app/tool-error-boundary';
import { NotFoundPage } from '@/app/not-found-page';
import { getToolBySlug } from '@/tools/registry';
import { TAG_BY_ID } from '@/tools/tags';
import { Badge } from '@/ui/badge';
import { Button } from '@/ui/button';
import { Skeleton } from '@/ui/skeleton';

export function ToolPage() {
  const { slug } = useParams();
  const tool = getToolBySlug(slug);

  if (!tool || tool.kind === 'external') {
    return <NotFoundPage />;
  }

  const Icon = tool.icon;
  const Component = tool.component;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-6">
          <Link to="/">
            <ArrowLeft className="size-4" />
            All tools
          </Link>
        </Button>

        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-balance text-3xl font-semibold tracking-tight">{tool.title}</h1>
            <p className="mt-2 text-pretty text-muted-foreground">{tool.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tool.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {TAG_BY_ID[tag].label}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Suspense fallback={<ToolSkeleton />}>
        <ToolErrorBoundary key={tool.slug}>
          <Component />
        </ToolErrorBoundary>
      </Suspense>
    </div>
  );
}

function ToolSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-32 w-full" />
      <div className="flex gap-2">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-24" />
      </div>
    </div>
  );
}
