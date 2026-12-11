import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { ThemeToggle } from '@/features/theme/theme-toggle';
import { Button } from '@/ui/button';
import { GitHubIcon } from '@/ui/github-icon';
import { Kbd } from '@/ui/kbd';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/ui/tooltip';

function shortcutLabel() {
  return /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K';
}

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-md font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-accent font-mono text-xs text-accent-foreground">
            JT
          </span>
          <span>{site.name}</span>
        </Link>

        <div className="ml-auto flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenSearch}
            className="gap-2 text-muted-foreground"
            title="Search (Ctrl/Cmd K or /)"
            aria-keyshortcuts="Control+K Meta+K /"
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <Kbd className="hidden sm:inline-flex">{shortcutLabel()}</Kbd>
          </Button>

          <ThemeToggle />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild variant="ghost" size="icon" aria-label="View source on GitHub">
                <a href={site.githubUrl} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon className="size-4" />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Source on GitHub</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
