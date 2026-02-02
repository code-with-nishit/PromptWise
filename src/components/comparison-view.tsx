"use client";

import {Copy, Wand2} from 'lucide-react';
import {useToast} from '@/hooks/use-toast';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Separator} from './ui/separator';

type ComparisonViewProps = {
  originalPrompt: string;
  optimizedPrompt: string;
  originalOutput: string;
  optimizedOutput: string;
  onCompare: () => void;
  isLoadingCompare: boolean;
};

const PromptCard = ({title, description, content, onCopy, copyLabel}: {
  title: string,
  description: string,
  content: string,
  onCopy?: () => void,
  copyLabel?: string
}) => (
  <Card className="flex-1">
    <CardHeader>
      <div className="flex items-center justify-between">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        {onCopy && (
          <Button variant="ghost" size="icon" onClick={onCopy} aria-label={copyLabel}>
            <Copy className="h-4 w-4" />
          </Button>
        )}
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-sm whitespace-pre-wrap font-code">{content}</p>
    </CardContent>
  </Card>
);

export function ComparisonView({
  originalPrompt,
  optimizedPrompt,
  originalOutput,
  optimizedOutput,
  onCompare,
  isLoadingCompare,
}: ComparisonViewProps) {
  const {toast} = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(optimizedPrompt).then(
      () => {
        toast({title: 'Copied!', description: 'Optimized prompt copied to clipboard.'});
      },
      (err) => {
        console.error('Could not copy text: ', err);
        toast({
          title: 'Copy Failed',
          description: 'Could not copy to clipboard.',
          variant: 'destructive',
        });
      }
    );
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-6 md:flex-row">
        <PromptCard 
          title="Original Prompt" 
          description="The initial prompt you provided." 
          content={originalPrompt}
        />
        <PromptCard 
          title="Optimized Prompt" 
          description="A clearer, more effective version." 
          content={optimizedPrompt}
          onCopy={handleCopy}
          copyLabel="Copy optimized prompt"
        />
      </div>
      
      <div className="flex justify-center">
        <Button onClick={onCompare} disabled={isLoadingCompare}>
          <Wand2 className="mr-2" />
          {isLoadingCompare ? 'Generating Outputs...' : 'Run Both & Compare Outputs'}
        </Button>
      </div>

      {originalOutput && optimizedOutput && (
        <>
          <Separator/>
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold tracking-tighter font-headline sm:text-3xl">
              Output Comparison
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed">
              See the difference a well-crafted prompt makes.
            </p>
          </div>
          <div className="flex flex-col gap-6 md:flex-row">
             <PromptCard 
              title="Original Output" 
              description="Result from the original prompt." 
              content={originalOutput}
            />
            <PromptCard 
              title="Optimized Output" 
              description="Result from the optimized prompt." 
              content={optimizedOutput}
            />
          </div>
        </>
      )}
    </section>
  );
}
