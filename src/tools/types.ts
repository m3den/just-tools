import type { LucideIcon } from 'lucide-react';
import type { ComponentType, LazyExoticComponent } from 'react';
import type { TagId } from './tags';

interface ToolBase {
  slug: string;
  title: string;
  description: string;
  tags: TagId[];
  keywords?: string[];
  icon: LucideIcon;
}

export interface InternalTool extends ToolBase {
  kind: 'internal';
  component: LazyExoticComponent<ComponentType>;
}

export interface ExternalTool extends ToolBase {
  kind: 'external';
  url: string;
}

export type Tool = InternalTool | ExternalTool;
