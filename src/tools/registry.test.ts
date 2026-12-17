import { describe, expect, it } from 'vitest';
import { internalTools, tools } from './registry';
import { TAG_IDS } from './tags';

const internalModules = import.meta.glob<{ default: { slug: string } }>('./*/tool.ts', {
  eager: true,
});
const externalModules = import.meta.glob<{ default: { slug: string } }>('./external/*.ts', {
  eager: true,
});

function fileStem(path: string): string {
  return path.replace(/^\.\//, '').replace(/\/.*$/, '');
}

function fileName(path: string): string {
  return path.replace(/^\.\/external\//, '').replace(/\.ts$/, '');
}

describe('tool registry', () => {
  it('keeps slugs unique', () => {
    const slugs = tools.map((tool) => tool.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('matches every internal tool slug to its directory', () => {
    for (const [path, module] of Object.entries(internalModules)) {
      expect(module.default.slug, path).toBe(fileStem(path));
    }
  });

  it('matches every external tool slug to its file name', () => {
    for (const [path, module] of Object.entries(externalModules)) {
      expect(module.default.slug, path).toBe(fileName(path));
    }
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

  it('requires secure and unique external URLs', () => {
    const externalTools = tools.filter((tool) => tool.kind === 'external');
    const urls = externalTools.map((tool) => tool.url);

    for (const url of urls) {
      expect(url.startsWith('https://')).toBe(true);
    }

    expect(new Set(urls).size).toBe(urls.length);
  });
});
