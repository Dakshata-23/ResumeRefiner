'use client';

import { useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { LoadingIcon } from './loading-icon';
import { Upload } from 'lucide-react';

// Set worker source for pdf.js
pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

type PdfUploaderProps = {
  onTextExtracted: (text: string) => void;
};

export function PdfUploader({ onTextExtracted }: PdfUploaderProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast({
        variant: 'destructive',
        title: 'Invalid file type',
        description: 'Please upload a PDF file.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        fullText += pageText + '\n\n';
      }
      onTextExtracted(fullText.trim());
      toast({
        title: 'Success!',
        description: 'Your resume has been extracted from the PDF.',
      });
    } catch (error) {
      console.error('Failed to parse PDF:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to extract text from the PDF. Please try again.',
      });
    } finally {
      setIsLoading(false);
      // Reset file input
      if(fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="application/pdf"
        disabled={isLoading}
      />
      <Button onClick={handleClick} disabled={isLoading} variant="outline" size="sm">
        {isLoading ? <LoadingIcon className="mr-2" /> : <Upload className="mr-2 h-4 w-4" />}
        Upload PDF
      </Button>
    </div>
  );
}
