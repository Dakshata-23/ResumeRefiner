'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { rewriteExperienceAction } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { LoadingIcon } from './loading-icon';
import { Briefcase, Sparkles } from 'lucide-react';
import { AIResultCard } from './ai-result-card';

const formSchema = z.object({
  jobRole: z.string().min(2, { message: 'Job role must be at least 2 characters.' }),
  experience: z.string().min(50, { message: 'Experience must be at least 50 characters.' }),
});

type ExperienceRewriterProps = {
  resumeText: string;
};

export function ExperienceRewriter({ resumeText }: ExperienceRewriterProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [rewrittenExperience, setRewrittenExperience] = useState('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobRole: '',
      experience: resumeText || '',
    },
  });

  useEffect(() => {
    form.setValue('experience', resumeText);
  }, [resumeText, form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRewrittenExperience('');
    try {
      const result = await rewriteExperienceAction(values);
      setRewrittenExperience(result.rewrittenExperience);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to rewrite experience. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-primary" />
          Experience Rewriter
        </CardTitle>
        <CardDescription>
          Rewrite your experience with action verbs and measurable impact to align with your target job.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="jobRole"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Job Role</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Product Manager" {...field} />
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
                  <FormLabel>Experience Section</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste a specific job experience from your resume..."
                      className="min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? <LoadingIcon /> : 'Rewrite Experience'}
            </Button>
          </form>
        </Form>
        {rewrittenExperience && (
          <AIResultCard
            title="Rewritten Experience"
            description="Here is the improved version of your experience section."
            result={rewrittenExperience}
            icon={<Sparkles className="h-5 w-5 text-primary" />}
          />
        )}
      </CardContent>
    </Card>
  );
}
