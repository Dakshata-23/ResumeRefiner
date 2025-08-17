'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ClipboardPaste, FileText, LayoutTemplate, PenSquare, Quote, SearchX, Briefcase } from 'lucide-react';
import { SummaryGenerator } from './summary-generator';
import { ExperienceRewriter } from './experience-rewriter';
import { FlawIdentifier } from './flaw-identifier';
import { RewriteAssistant } from './rewrite-assistant';
import { FormatSuggester } from './format-suggester';
import { PdfUploader } from './pdf-uploader';

export default function ResumeRefinerClient() {
  const [resumeText, setResumeText] = useState('');

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="space-y-8 lg:sticky lg:top-24">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ClipboardPaste className="h-5 w-5 text-primary" />
                <CardTitle>Your Resume</CardTitle>
              </div>
              <PdfUploader onTextExtracted={setResumeText} />
            </div>
            <CardDescription>
              Paste your full resume text below or upload a PDF. Our AI tools will analyze it and provide suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume here or click 'Upload PDF' above..."
              className="min-h-[500px] text-sm font-mono bg-white dark:bg-card"
              aria-label="Resume Text Input"
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-8">
        <Tabs defaultValue="summary" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-5">
            <TabsTrigger value="summary"><Quote className="h-4 w-4 mr-1" />Summary</TabsTrigger>
            <TabsTrigger value="experience"><Briefcase className="h-4 w-4 mr-1"/>Experience</TabsTrigger>
            <TabsTrigger value="flaws"><SearchX className="h-4 w-4 mr-1"/>Flaws</TabsTrigger>
            <TabsTrigger value="rewrite"><PenSquare className="h-4 w-4 mr-1"/>Rewrite</TabsTrigger>
            <TabsTrigger value="format"><LayoutTemplate className="h-4 w-4 mr-1"/>Format</TabsTrigger>
          </TabsList>
          <TabsContent value="summary">
            <SummaryGenerator resumeText={resumeText} />
          </TabsContent>
          <TabsContent value="experience">
            <ExperienceRewriter resumeText={resumeText} />
          </TabsContent>
          <TabsContent value="flaws">
            <FlawIdentifier resumeText={resumeText} />
          </TabsContent>
          <TabsContent value="rewrite">
            <RewriteAssistant resumeText={resumeText} />
          </TabsContent>
          <TabsContent value="format">
            <FormatSuggester resumeText={resumeText} onFormatComplete={setResumeText} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
