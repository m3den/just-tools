import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { CatalogPage } from './catalog-page';

describe('CatalogPage', () => {
  it('filters the catalog by a tag in the URL', () => {
    render(
      <MemoryRouter initialEntries={['/?tag=json']}>
        <CatalogPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('JSON Formatter')).toBeInTheDocument();
    expect(screen.queryByText('Timestamp Converter')).not.toBeInTheDocument();
  });
});
