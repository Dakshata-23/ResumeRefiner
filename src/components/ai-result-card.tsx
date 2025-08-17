'use client'

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type AIResultCardProps = {
  title: string;
  description: string;
  result: string;
  icon: React.ReactNode;
};

export function AIResultCard({ title, description, result, icon }: AIResultCardProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setHasCopied(true);
    toast({
      title: 'Copied to clipboard!',
      description: 'You can now paste the text anywhere.',
    });
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative p-4 bg-muted/50 rounded-lg border min-h-[100px]">
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 h-7 w-7"
            onClick={handleCopy}
            aria-label="Copy to clipboard"
          >
            {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
          <p className="text-sm whitespace-pre-wrap">{result}</p>
        </div>
      </CardContent>
    </Card>
  );
}
