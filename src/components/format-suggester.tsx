import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutTemplate } from 'lucide-react';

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

export function FormatSuggester() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutTemplate className="h-5 w-5 text-primary" />
          Format Suggestions
        </CardTitle>
        <CardDescription>
          Here are some updated, clean, and modern formats that enhance readability and look professional. No tables, graphs, or fancy fonts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {formats.map((format) => (
            <div key={format.name} className="group cursor-pointer">
              <div className="overflow-hidden rounded-lg border border-border group-hover:border-primary transition-colors">
                <Image
                  src={format.image}
                  alt={format.name}
                  width={400}
                  height={565}
                  className="w-full h-auto object-cover transition-transform group-hover:scale-105"
                  data-ai-hint={format.hint}
                />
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
