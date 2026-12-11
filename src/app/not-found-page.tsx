import { House, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/ui/button';
import { StatePanel } from '@/ui/state-panel';

export function NotFoundPage() {
  return (
    <StatePanel
      icon={SearchX}
      title="404 — page not found"
      description="That page does not exist, or the tool moved somewhere else."
      className="min-h-[50vh]"
    >
      <Button asChild variant="outline">
        <Link to="/">
          <House className="size-4" />
          Back to catalog
        </Link>
      </Button>
    </StatePanel>
  );
}
