import { TriangleAlert } from 'lucide-react';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/ui/button';
import { StatePanel } from '@/ui/state-panel';

interface ToolErrorBoundaryProps {
  children: ReactNode;
}

interface ToolErrorBoundaryState {
  hasError: boolean;
}

export class ToolErrorBoundary extends Component<ToolErrorBoundaryProps, ToolErrorBoundaryState> {
  state: ToolErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Tool failed to load', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <StatePanel
          icon={TriangleAlert}
          title="This tool failed to load"
          description="The code chunk could not be loaded. Check your connection and try again."
        >
          <Button type="button" variant="outline" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </StatePanel>
      );
    }

    return this.props.children;
  }
}
