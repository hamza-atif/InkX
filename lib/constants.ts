import type { ContentTypeOption, ToneOption, WordCount } from '@/types';

export const CONTENT_TYPES: ContentTypeOption[] = [
  {
    value: 'blog',
    label: 'Blog Article',
    description: 'Long-form content for blogs',
    icon: '📝',
  },
  {
    value: 'email',
    label: 'Email Draft',
    description: 'Professional email content',
    icon: '✉️',
  },
  {
    value: 'caption',
    label: 'Social Media Caption',
    description: 'Engaging social posts',
    icon: '📱',
  },
  {
    value: 'product',
    label: 'Product Description',
    description: 'Compelling product copy',
    icon: '🛍️',
  },
  {
    value: 'marketing',
    label: 'Marketing Copy',
    description: 'Persuasive marketing text',
    icon: '📢',
  },
  {
    value: 'youtube',
    label: 'YouTube Title & Description',
    description: 'Video titles and descriptions',
    icon: '🎥',
  },
  {
    value: 'freeform',
    label: 'Freeform Text',
    description: 'Custom text generation',
    icon: '✨',
  },
];

export const TONE_OPTIONS: ToneOption[] = [
  {
    value: 'formal',
    label: 'Formal',
    description: 'Professional and structured',
  },
  {
    value: 'creative',
    label: 'Creative',
    description: 'Imaginative and unique',
  },
  {
    value: 'friendly',
    label: 'Friendly',
    description: 'Warm and approachable',
  },
  {
    value: 'neutral',
    label: 'Neutral',
    description: 'Balanced and informative',
  },
  {
    value: 'marketing',
    label: 'Marketing',
    description: 'Persuasive and action-driven',
  },
];

export const WORD_COUNTS: WordCount[] = [50, 100, 200, 300, 500, 1000];

export const APP_NAME = 'InkX';
export const APP_DESCRIPTION = 'AI-Powered Content Generator';
export const STORAGE_KEY_HISTORY = 'inkx_history';
export const STORAGE_KEY_THEME = 'inkx_theme';

