import type { LucideIcon } from 'lucide-react';
import {
  Combine,
  Scissors,
  Minimize2,
  FileText,
  Presentation,
  Sheet,
  FileType,
  FileImage,
  ImagePlus,
  Pencil,
  Hash,
  Droplets,
  RotateCw,
  LockOpen,
  Shield,
  PenLine,
  Wrench,
  LayoutList,
  ScanLine,
} from 'lucide-react';
import type { ToolId } from '@/lib/tools';

export const TOOL_ICONS: Record<ToolId, LucideIcon> = {
  merge: Combine,
  split: Scissors,
  compress: Minimize2,
  pdfToWord: FileText,
  pdfToPpt: Presentation,
  pdfToExcel: Sheet,
  wordToPdf: FileType,
  pptToPdf: Presentation,
  excelToPdf: Sheet,
  pdfToJpg: FileImage,
  jpgToPdf: ImagePlus,
  editPdf: Pencil,
  pageNumbers: Hash,
  watermark: Droplets,
  rotatePdf: RotateCw,
  unlockPdf: LockOpen,
  protect: Shield,
  signPdf: PenLine,
  repairPdf: Wrench,
  organizePdf: LayoutList,
  scanToPdf: ScanLine,
};

export function getToolIcon(id: ToolId): LucideIcon {
  return TOOL_ICONS[id];
}
