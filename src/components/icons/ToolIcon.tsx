import { getToolIcon } from '@/lib/icons';
import type { ToolId } from '@/lib/tools';

type Props = {
  toolId: ToolId;
  size?: number;
  className?: string;
  strokeWidth?: number;
};

export function ToolIcon({ toolId, size = 24, className = '', strokeWidth = 1.75 }: Props) {
  const Icon = getToolIcon(toolId);
  return <Icon size={size} className={className} strokeWidth={strokeWidth} aria-hidden />;
}
