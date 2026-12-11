import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { CommandPalette } from './command-palette';

describe('CommandPalette', () => {
  it('filters the catalog as the user types', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CommandPalette open onOpenChange={() => undefined} />
      </MemoryRouter>,
    );

    const input = screen.getByRole('combobox', { name: /search tools/i });
    await user.type(input, 'json');

    expect(await screen.findByText('JSON Formatter')).toBeInTheDocument();
    expect(screen.queryByText('Timestamp Converter')).not.toBeInTheDocument();
  });
});
