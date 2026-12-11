import { describe, expect, it } from 'vitest';
import { tools } from '@/tools/registry';
import { createSearchIndex, searchTools } from './search';

const index = createSearchIndex(tools);

describe('searchTools', () => {
  it('finds a tool by its title', () => {
    const results = searchTools(index, tools, 'json');

    expect(results[0]?.slug).toBe('json-formatter');
  });

  it('finds a tool through a tag alias', () => {
    const results = searchTools(index, tools, 'time');

    expect(results.map((tool) => tool.slug)).toContain('timestamp-converter');
  });

  it('combines a text query with a tag filter', () => {
    const results = searchTools(index, tools, 'encode', 'encoding');

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((tool) => tool.tags.includes('encoding'))).toBe(true);
  });

  it('returns the full catalog in alphabetical order for an empty query', () => {
    const results = searchTools(index, tools, '');
    const titles = results.map((tool) => tool.title);

    expect(results).toHaveLength(tools.length);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
  });
});
