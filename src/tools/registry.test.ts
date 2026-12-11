import { describe, expect, it } from 'vitest';
import { internalTools, tools } from './registry';
import { TAG_IDS } from './tags';

describe('tool registry', () => {
  it('keeps slugs unique', () => {
    const slugs = tools.map((tool) => tool.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('uses only tags from the controlled vocabulary', () => {
    for (const tool of tools) {
      for (const tag of tool.tags) {
        expect(TAG_IDS).toContain(tag);
      }
    }
  });

  it('ships with eight internal tools', () => {
    expect(internalTools).toHaveLength(8);
  });

  it('gives every internal tool a lazy component', () => {
    for (const tool of internalTools) {
      expect(tool.component).toBeDefined();
    }
  });

  it('requires secure external URLs', () => {
    const externalTools = tools.filter((tool) => tool.kind === 'external');

    for (const tool of externalTools) {
      expect(tool.url.startsWith('https://')).toBe(true);
    }
  });
});
