'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { identifyFlawsAction } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { LoadingIcon } from './loading-icon';
import { SearchX, Sparkles } from 'lucide-react';
import { AIResultCard } from './ai-result-card';

const formSchema = z.object({
  userPrompt: z.string().min(10, { message: 'Prompt must be at least 10 characters.' }),
});

type FlawIdentifierProps = {
  resumeText: string;
};

export function FlawIdentifier({ resumeText }: FlawIdentifierProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [flaws, setFlaws] = useState('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userPrompt: 'Point out any flaws, vague language, weak bullet points, or anything that could be improved to make it more impactful.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!resumeText) {
        toast({
            variant: 'destructive',
            title: 'Resume is empty.',
            description: 'Please paste your resume in the editor first.',
        });
        return;
    }
    
    setIsLoading(true);
    setFlaws('');
    try {
      const result = await identifyFlawsAction({ ...values, resumeText });
      setFlaws(result.flawIdentification);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to identify flaws. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SearchX className="h-5 w-5 text-primary" />
          Flaw Identifier
        </CardTitle>
        <CardDescription>
          Act as a hiring manager and review your resume critically. Tell the AI what to look for.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="userPrompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Instructions</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Check for passive voice and weak verbs..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading || !resumeText} className="w-full">
              {isLoading ? <LoadingIcon /> : 'Identify Flaws'}
            </Button>
          </form>
        </Form>
        {flaws && (
          <AIResultCard
            title="Resume Flaws Analysis"
            description="Here are the potential issues found in your resume based on your instructions."
            result={flaws}
            icon={<Sparkles className="h-5 w-5 text-primary" />}
          />
        )}
      </CardContent>
    </Card>
  );
}
