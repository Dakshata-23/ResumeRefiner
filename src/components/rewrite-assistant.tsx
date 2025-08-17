'use client';

import { useState } from 'react';
import jsPDF from 'jspdf';
import { rewriteResumeAction } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { LoadingIcon } from './loading-icon';
import { Download, PenSquare, Sparkles } from 'lucide-react';
import { AIResultCard } from './ai-result-card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type RewriteAssistantProps = {
  resumeText: string;
};

export function RewriteAssistant({ resumeText }: RewriteAssistantProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [rewrittenResume, setRewrittenResume] = useState('');
  const { toast } = useToast();

  async function handleRewrite() {
     if (!resumeText) {
        toast({
            variant: 'destructive',
            title: 'Resume is empty.',
            description: 'Please paste your resume in the editor first.',
        });
        return;
    }
    
    setIsLoading(true);
    setRewrittenResume('');
    try {
      const result = await rewriteResumeAction({ resumeText });
      setRewrittenResume(result.rewrittenResume);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to rewrite resume. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleDownloadPdf = () => {
    if (!rewrittenResume) return;
    try {
      const doc = new jsPDF();
      
      const margin = 10;
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const usableWidth = pageWidth - margin * 2;
      const usableHeight = pageHeight - margin * 2;

      doc.setFontSize(12);
      
      const lines = doc.splitTextToSize(rewrittenResume, usableWidth);
      
      let cursorY = margin;
      
      lines.forEach((line: string) => {
        if (cursorY > usableHeight) {
          doc.addPage();
          cursorY = margin;
        }
        doc.text(line, margin, cursorY);
        cursorY += doc.getTextDimensions(line).h * 1.2;
      });

      doc.save('rewritten-resume.pdf');
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to download PDF. Please try again.',
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PenSquare className="h-5 w-5 text-primary" />
          Rewrite Assistant
        </CardTitle>
        <CardDescription>
          Let a professional AI resume writer rewrite your entire resume to be more concise, results-driven, and powerful.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <Sparkles className="h-4 w-4" />
          <AlertTitle>One-Click Rewrite</AlertTitle>
          <AlertDescription>
            This tool will process your entire resume from the editor on the left.
          </AlertDescription>
        </Alert>
        <Button onClick={handleRewrite} disabled={isLoading || !resumeText} className="w-full">
          {isLoading ? <LoadingIcon /> : 'Rewrite My Resume'}
        </Button>
        {rewrittenResume && (
          <>
            <AIResultCard
              title="Rewritten Resume"
              description="This rewritten version is more concise, results-driven, and ATS-friendly."
              result={rewrittenResume}
              icon={<Sparkles className="h-5 w-5 text-primary" />}
            />
            <Button onClick={handleDownloadPdf} variant="outline" className="w-full mt-4">
              <Download className="mr-2 h-4 w-4" />
              Download as PDF
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
