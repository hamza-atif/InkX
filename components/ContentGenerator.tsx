'use client';

import { useState } from 'react';
import { Sparkles, Copy, Download } from 'lucide-react';
import { CONTENT_TYPES, TONE_OPTIONS, WORD_COUNTS } from '@/lib/constants';
import { copyToClipboard, generateId } from '@/lib/utils';
import type { ContentType, ToneType, WordCount, HistoryItem, GenerateResponse } from '@/types';
import Button from './ui/Button';
import Textarea from './ui/Textarea';
import Select from './ui/Select';
import Card from './ui/Card';
import Loading from './ui/Loading';

interface ContentGeneratorProps {
  onGenerate: (item: HistoryItem) => void;
  onShowToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function ContentGenerator({ onGenerate, onShowToast }: ContentGeneratorProps) {
  const [contentType, setContentType] = useState<ContentType>('blog');
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState<ToneType>('neutral');
  const [wordCount, setWordCount] = useState<WordCount>(200);
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (prompt.trim().length < 3) {
      onShowToast('Please enter a prompt (minimum 3 characters)', 'error');
      return;
    }

    setIsGenerating(true);
    setGeneratedContent('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contentType,
          prompt,
          tone,
          wordCount,
        }),
      });

      const data: GenerateResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate content');
      }

      setGeneratedContent(data.content);
      
      const historyItem: HistoryItem = {
        id: generateId(),
        contentType,
        prompt,
        tone,
        wordCount,
        content: data.content,
        timestamp: Date.now(),
      };
      
      onGenerate(historyItem);
      onShowToast('Content generated successfully!', 'success');
    } catch (error) {
      console.error('Error:', error);
      onShowToast(
        error instanceof Error ? error.message : 'Failed to generate content',
        'error'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(generatedContent);
    if (success) {
      onShowToast('Copied to clipboard!', 'success');
    } else {
      onShowToast('Failed to copy to clipboard', 'error');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inkx-${contentType}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast('Content downloaded!', 'success');
  };

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-100">
                Content Generator
              </h1>
              <p className="text-sm text-dark-600 dark:text-dark-400">
                AI-powered content creation with Gemini
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Content Type"
              value={contentType}
              onChange={(e) => setContentType(e.target.value as ContentType)}
              options={CONTENT_TYPES.map((ct) => ({
                value: ct.value,
                label: `${ct.icon} ${ct.label}`,
              }))}
            />

            <Select
              label="Tone"
              value={tone}
              onChange={(e) => setTone(e.target.value as ToneType)}
              options={TONE_OPTIONS.map((t) => ({
                value: t.value,
                label: t.label,
              }))}
            />
          </div>

          <Select
            label="Word Count"
            value={wordCount}
            onChange={(e) => setWordCount(Number(e.target.value) as WordCount)}
            options={WORD_COUNTS.map((wc) => ({
              value: wc,
              label: `${wc} words`,
            }))}
          />

          <Textarea
            label="Topic / Prompt"
            placeholder="Describe what you want to generate... (e.g., 'Benefits of remote work for software developers')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            disabled={isGenerating}
          />

          <Button
            variant="primary"
            size="lg"
            onClick={handleGenerate}
            disabled={isGenerating || prompt.trim().length < 3}
            isLoading={isGenerating}
            className="w-full"
          >
            {isGenerating ? 'Generating...' : 'Generate Content'}
          </Button>
        </div>
      </Card>

      {isGenerating && (
        <Card>
          <Loading />
          <p className="text-center text-dark-600 dark:text-dark-400 mt-4">
            Creating amazing content for you...
          </p>
        </Card>
      )}

      {generatedContent && !isGenerating && (
        <Card variant="elevated">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-dark-900 dark:text-dark-100">
              Generated Content
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
          <div className="prose dark:prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-dark-800 dark:text-dark-200 p-4 bg-dark-50 dark:bg-dark-900 rounded-lg border border-dark-200 dark:border-dark-700">
              {generatedContent}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

