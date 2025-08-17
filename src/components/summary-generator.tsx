'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateSummaryAction } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { LoadingIcon } from './loading-icon';
import { Quote, Sparkles } from 'lucide-react';
import { AIResultCard } from './ai-result-card';

const formSchema = z.object({
  role: z.string().min(2, { message: 'Role must be at least 2 characters.' }),
  experience: z.string().min(50, { message: 'Experience must be at least 50 characters.' }),
});

type SummaryGeneratorProps = {
  resumeText: string;
};

export function SummaryGenerator({ resumeText }: SummaryGeneratorProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: '',
      experience: resumeText || '',
    },
  });

  useEffect(() => {
    form.setValue('experience', resumeText);
  }, [resumeText, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSummary('');
    try {
      const result = await generateSummaryAction(values);
      setSummary(result.summary);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to generate summary. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Quote className="h-5 w-5 text-primary" />
          Professional Summary
        </CardTitle>
        <CardDescription>
          Generate a compelling, 3-line professional summary that highlights your strengths and positions you for recruiters.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Desired Role</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Senior Software Engineer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Experience</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Your experience section from your resume..."
                      className="min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? <LoadingIcon /> : 'Generate Summary'}
            </Button>
          </form>
        </Form>
        {summary && (
          <AIResultCard
            title="Generated Summary"
            description="Here is the AI-generated professional summary."
            result={summary}
            icon={<Sparkles className="h-5 w-5 text-primary" />}
          />
        )}
      </CardContent>
    </Card>
  );
}
