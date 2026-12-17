import type { ExternalTool, InternalTool, Tool } from './types';

// Every internal tool owns `<slug>/tool.ts`; every external site owns `external/<slug>.ts`.
// Glob discovery keeps new entries out of this file so parallel PRs never edit the same lines.
const internalModules = import.meta.glob<{ default: InternalTool }>('./*/tool.ts', { eager: true });
const externalModules = import.meta.glob<{ default: ExternalTool }>('./external/*.ts', {
  eager: true,
});

function byTitle(a: Tool, b: Tool): number {
  return a.title.localeCompare(b.title);
}

const internalTools: InternalTool[] = Object.values(internalModules)
  .map((module) => module.default)
  .sort(byTitle);

const externalTools: ExternalTool[] = Object.values(externalModules)
  .map((module) => module.default)
  .sort(byTitle);

export const tools: Tool[] = [...internalTools, ...externalTools];

export { internalTools };

export function getToolBySlug(slug: string | undefined): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}
