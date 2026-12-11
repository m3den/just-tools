import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '@/features/theme/theme-provider';
import { TooltipProvider } from '@/ui/tooltip';
import { App } from './app';

describe('App', () => {
  it('renders the catalog shell', () => {
    render(
      <ThemeProvider>
        <TooltipProvider>
          <App />
        </TooltipProvider>
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: /small tools/i })).toBeInTheDocument();
    expect(screen.getByText('JSON Formatter')).toBeInTheDocument();
  });
});
