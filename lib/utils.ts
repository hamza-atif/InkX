import type { ContentType, ToneType } from '@/types';

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return 'Today';
  } else if (days === 1) {
    return 'Yesterday';
  } else if (days < 7) {
    return `${days} days ago`;
  } else {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
}

export function getContentTypeLabel(contentType: ContentType): string {
  const labels: Record<ContentType, string> = {
    blog: 'Blog Article',
    email: 'Email Draft',
    caption: 'Social Media Caption',
    product: 'Product Description',
    marketing: 'Marketing Copy',
    youtube: 'YouTube Title & Description',
    freeform: 'Freeform Text',
  };
  return labels[contentType];
}

export function getToneLabel(tone: ToneType): string {
  const labels: Record<ToneType, string> = {
    formal: 'Formal',
    creative: 'Creative',
    friendly: 'Friendly',
    neutral: 'Neutral',
    marketing: 'Marketing',
  };
  return labels[tone];
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

