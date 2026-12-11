import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '@/features/theme/theme-provider';
import { TooltipProvider } from '@/ui/tooltip';
import { App } from './app';

function renderApp() {
  render(
    <ThemeProvider>
      <TooltipProvider>
        <App />
      </TooltipProvider>
    </ThemeProvider>,
  );
}

describe('App', () => {
  it('renders the catalog shell', () => {
    renderApp();

    expect(screen.getByRole('heading', { name: /small tools/i })).toBeInTheDocument();
    expect(screen.getByText('JSON Formatter')).toBeInTheDocument();
  });

  it('opens the palette with Ctrl+K on a non-Latin keyboard layout', () => {
    renderApp();

    const event = new KeyboardEvent('keydown', {
      key: 'к',
      code: 'KeyK',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });

    act(() => {
      window.dispatchEvent(event);
    });

    expect(event.defaultPrevented).toBe(true);
    expect(screen.getByRole('combobox', { name: /search tools/i })).toBeInTheDocument();
  });

  it('opens the palette with / when the user is not typing', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.keyboard('/');

    expect(screen.getByRole('combobox', { name: /search tools/i })).toBeInTheDocument();
  });

  it('does not open the palette when / is typed into a field', async () => {
    const user = userEvent.setup();
    renderApp();

    const searchInput = screen.getByRole('textbox', { name: /search tools/i });
    await user.click(searchInput);
    await user.keyboard('/');

    expect(screen.queryByRole('combobox', { name: /search tools/i })).not.toBeInTheDocument();
    expect(searchInput).toHaveValue('/');
  });
});
