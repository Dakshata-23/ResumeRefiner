'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutTemplate } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { formatResumeAction } from '@/lib/actions';
import { LoadingIcon } from './loading-icon';
import { cn } from '@/lib/utils';

const formats = [
  {
    name: 'Modern Single-Column',
    description: 'A clean, chronological format perfect for professionals in any industry.',
    image: 'https://placehold.co/400x565.png',
    hint: 'professional resume'
  },
  {
    name: 'Creative Two-Column',
    description: 'Ideal for designers and marketers to showcase skills and experience side-by-side.',
    image: 'https://placehold.co/400x565.png',
    hint: 'creative cv'
  },
  {
    name: 'Minimalist Academic',
    description: 'A straightforward, text-focused layout suitable for academic and research roles.',
    image: 'https://placehold.co/400x565.png',
    hint: 'simple cv'
  },
];

type FormatSuggesterProps = {
  resumeText: string;
  onFormatComplete: (formattedText: string) => void;
};

export function FormatSuggester({ resumeText, onFormatComplete }: FormatSuggesterProps) {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFormatClick = async (formatName: string) => {
    if (!resumeText) {
      toast({
        variant: 'destructive',
        title: 'Resume is empty.',
        description: 'Please paste your resume in the editor first.',
      });
      return;
    }
    setIsLoading(formatName);
    try {
      const result = await formatResumeAction({ resumeText, formatName });
      onFormatComplete(result.formattedResume);
      toast({
        title: 'Resume Formatted!',
        description: `Your resume has been rewritten in the ${formatName} style.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to format resume. Please try again.',
      });
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutTemplate className="h-5 w-5 text-primary" />
          Format Suggestions
        </CardTitle>
        <CardDescription>
          Click a format to rewrite your resume. These clean, modern formats enhance readability and look professional.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {formats.map((format) => (
            <div key={format.name} className="group cursor-pointer" onClick={() => handleFormatClick(format.name)}>
              <div className={cn(
                  "relative overflow-hidden rounded-lg border border-border group-hover:border-primary transition-colors",
                  isLoading === format.name && "border-primary"
                )}>
                <Image
                  src={format.image}
                  alt={format.name}
                  width={400}
                  height={565}
                  className={cn(
                    "w-full h-auto object-cover transition-transform group-hover:scale-105",
                    isLoading === format.name && "opacity-50"
                  )}
                  data-ai-hint={format.hint}
                />
                {isLoading === format.name && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                    <LoadingIcon className="h-8 w-8 text-primary" />
                  </div>
                )}
              </div>
              <h3 className="font-semibold text-sm mt-2">{format.name}</h3>
              <p className="text-xs text-muted-foreground">{format.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
