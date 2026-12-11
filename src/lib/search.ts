import Fuse from 'fuse.js';
import { TAG_BY_ID, type TagId } from '@/tools/tags';
import type { Tool } from '@/tools/types';

type SearchDocument = Tool & {
  tagLabels: string[];
  tagAliases: string[];
};

export type ToolSearchIndex = Fuse<SearchDocument>;

function toSearchDocument(tool: Tool): SearchDocument {
  const tags = tool.tags.map((id) => TAG_BY_ID[id]);

  return {
    ...tool,
    tagLabels: tags.map((tag) => tag.label),
    tagAliases: tags.flatMap((tag) => [...tag.aliases]),
  };
}

export function createSearchIndex(tools: Tool[]): ToolSearchIndex {
  return new Fuse(tools.map(toSearchDocument), {
    keys: [
      { name: 'title', weight: 0.5 },
      { name: 'tagLabels', weight: 0.2 },
      { name: 'tagAliases', weight: 0.15 },
      { name: 'description', weight: 0.1 },
      { name: 'keywords', weight: 0.05 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 1,
  });
}

export function searchTools(
  index: ToolSearchIndex,
  tools: Tool[],
  query: string,
  tag: TagId | null = null,
): Tool[] {
  const normalizedQuery = query.trim();
  const result = normalizedQuery
    ? index.search(normalizedQuery).map((match) => match.item as Tool)
    : [...tools].sort((a, b) => a.title.localeCompare(b.title));

  return tag ? result.filter((tool) => tool.tags.includes(tag)) : result;
}
