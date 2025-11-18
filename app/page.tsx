'use client';

import { useState } from 'react';
import { STORAGE_KEY_HISTORY } from '@/lib/constants';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from '@/hooks/useToast';
import type { HistoryItem } from '@/types';
import Header from '@/components/Header';
import ContentGenerator from '@/components/ContentGenerator';
import HistoryPanel from '@/components/HistoryPanel';
import ToastContainer from '@/components/ui/ToastContainer';
import { copyToClipboard } from '@/lib/utils';

export default function Home() {
  const [history, setHistory, , isLoaded] = useLocalStorage<HistoryItem[]>(
    STORAGE_KEY_HISTORY,
    []
  );
  const { toasts, showToast, removeToast } = useToast();
  const [showHistory, setShowHistory] = useState(false);

  const handleGenerate = (item: HistoryItem) => {
    setHistory((prev) => [item, ...prev]);
    setShowHistory(true);
  };

  const handleDelete = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    showToast('Deleted from history', 'info');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      setHistory([]);
      showToast('History cleared', 'info');
    }
  };

  const handleCopy = async (content: string) => {
    const success = await copyToClipboard(content);
    if (success) {
      showToast('Copied to clipboard!', 'success');
    } else {
      showToast('Failed to copy to clipboard', 'error');
    }
  };

  if (!isLoaded) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ContentGenerator onGenerate={handleGenerate} onShowToast={showToast} />
          </div>
          
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <HistoryPanel
                history={history}
                onDelete={handleDelete}
                onClearAll={handleClearAll}
                onCopy={handleCopy}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-dark-200 dark:border-dark-700 mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-dark-600 dark:text-dark-400">
            Built with Next.js, TypeScript, and Gemini AI • {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

