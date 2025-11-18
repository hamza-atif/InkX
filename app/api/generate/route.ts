import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';
import type { GenerateRequest, ContentType, ToneType } from '@/types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

function buildPrompt(
  contentType: ContentType,
  prompt: string,
  tone: ToneType,
  wordCount: number
): string {
  const toneInstructions: Record<ToneType, string> = {
    formal: 'Use a professional, structured, and formal tone.',
    creative: 'Use an imaginative, unique, and creative tone.',
    friendly: 'Use a warm, approachable, and friendly tone.',
    neutral: 'Use a balanced, informative, and neutral tone.',
    marketing: 'Use a persuasive, action-driven, and marketing-focused tone.',
  };

  const contentInstructions: Record<ContentType, string> = {
    blog: 'Write a comprehensive blog article with an engaging introduction, well-structured body paragraphs, and a compelling conclusion.',
    email: 'Write a professional email with a clear subject line, proper greeting, concise body, and appropriate closing.',
    caption: 'Write an engaging social media caption that captures attention and encourages engagement. Include relevant hashtags if appropriate.',
    product: 'Write a compelling product description that highlights features, benefits, and value propositions.',
    marketing: 'Write persuasive marketing copy that drives action and converts readers into customers.',
    youtube: 'Write an attention-grabbing YouTube title (under 70 characters) and a detailed description that includes keywords and value proposition.',
    freeform: 'Write high-quality content based on the provided topic.',
  };

  return `You are an expert content writer. ${contentInstructions[contentType]}

Topic/Subject: ${prompt}

Tone: ${toneInstructions[tone]}

Target Word Count: Approximately ${wordCount} words.

Requirements:
- Write original, engaging, and high-quality content
- Match the specified tone throughout
- Aim for the target word count (can vary by 10-20%)
- Use proper formatting and structure
- Make it ready to publish or use immediately

Generate the content now:`;
}

async function generateWithRetry(prompt: string, maxRetries = 2): Promise<string> {
  // Use models that are verified to work (from API test)
  // Prioritize flash models for best free tier quotas and speed
  const models = [
    'gemini-2.5-flash',          // Tested working! ✅
    'gemini-2.0-flash-exp',      // Fast experimental
    'gemini-2.0-flash',          // Stable flash
    'gemini-flash-latest'        // Latest stable
  ];
  let lastError: Error | null = null;
  
  for (let i = 0; i < maxRetries; i++) {
    for (const modelName of models) {
      try {
        console.log(`Attempting generation with ${modelName} (attempt ${i + 1})...`);
        const model = genAI.getGenerativeModel({ 
          model: modelName,
          generationConfig: {
            maxOutputTokens: 2048,
            temperature: 0.7,
          }
        });
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const content = response.text();
        
        if (content && content.trim().length > 0) {
          console.log(`Successfully generated content with ${modelName}`);
          return content;
        }
      } catch (error) {
        lastError = error as Error;
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        console.error(`Attempt ${i + 1} with ${modelName} failed:`, errorMsg);
        
        // If it's a quota or auth error, don't retry
        if (errorMsg.includes('API_KEY_INVALID') || errorMsg.includes('quota') || errorMsg.includes('PERMISSION_DENIED')) {
          throw new Error(`API Error: ${errorMsg}. Please check your Gemini API key and quota.`);
        }
        
        // Continue to next model
        continue;
      }
    }
    
    // Wait before retry (only if we have more retries)
    if (i < maxRetries - 1) {
      console.log('Waiting 2 seconds before retry...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  // Provide more helpful error message
  const errorDetail = lastError ? `: ${lastError.message}` : '';
  throw new Error(`Unable to generate content at this time${errorDetail}. The Gemini API may be experiencing high traffic. Please try again in a moment.`);
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { contentType, prompt, tone, wordCount } = body;

    // Validation
    if (!prompt || prompt.trim().length < 3) {
      return NextResponse.json(
        { error: 'Please provide a valid prompt (minimum 3 characters)' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured. Please add GEMINI_API_KEY to your .env.local file.' },
        { status: 500 }
      );
    }

    // Generate content using Gemini with retry logic
    const fullPrompt = buildPrompt(contentType, prompt, tone, wordCount);
    const content = await generateWithRetry(fullPrompt);

    return NextResponse.json({ content });
  } catch (error: unknown) {
    console.error('Error generating content:', error);

    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';

    return NextResponse.json(
      { error: `${errorMessage}` },
      { status: 500 }
    );
  }
}

