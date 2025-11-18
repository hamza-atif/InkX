'use client';

import { Trash2, Copy, Clock } from 'lucide-react';
import { formatDate, getContentTypeLabel, getToneLabel, copyToClipboard } from '@/lib/utils';
import type { HistoryItem } from '@/types';
import Button from './ui/Button';
import Card from './ui/Card';

interface HistoryPanelProps {
  history: HistoryItem[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onCopy: (content: string) => void;
}

export default function HistoryPanel({
  history,
  onDelete,
  onClearAll,
  onCopy,
}: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <Card className="text-center py-12">
        <Clock className="w-16 h-16 mx-auto text-dark-300 dark:text-dark-600 mb-4" />
        <h3 className="text-lg font-semibold text-dark-700 dark:text-dark-300 mb-2">
          No History Yet
        </h3>
        <p className="text-dark-500 dark:text-dark-400">
          Your generated content will appear here
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100">
          Generation History
        </h2>
        <Button variant="outline" size="sm" onClick={onClearAll}>
          Clear All
        </Button>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
        {history.map((item) => (
          <Card key={item.id} variant="bordered" className="relative group">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200">
                    {getContentTypeLabel(item.contentType)}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-dark-100 text-dark-700 dark:bg-dark-700 dark:text-dark-300">
                    {getToneLabel(item.tone)}
                  </span>
                </div>
                <p className="text-sm font-semibold text-dark-900 dark:text-dark-100 mb-1 line-clamp-1">
                  {item.prompt}
                </p>
                <p className="text-sm text-dark-600 dark:text-dark-400 line-clamp-2 mb-2">
                  {item.content}
                </p>
                <p className="text-xs text-dark-500 dark:text-dark-500">
                  {formatDate(item.timestamp)} • {item.wordCount} words
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onCopy(item.content)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Copy content"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(item.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700"
                  aria-label="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

