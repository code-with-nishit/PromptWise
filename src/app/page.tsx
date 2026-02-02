"use client";

import {useCallback, useState} from 'react';
import {useRouter} from 'next/navigation';
import type {User} from 'firebase/auth';
import {addPromptToHistory} from '@/lib/prompts';
import {useUser, useFirebase} from '@/firebase';
import type {Prompt} from '@/types';
import {refineUserPrompt} from '@/ai/flows/refine-user-prompt';
import {showOutputQualityDifference} from '@/ai/flows/show-output-quality-difference';

import {SidebarProvider, Sidebar, SidebarInset, SidebarTrigger} from '@/components/ui/sidebar';
import {Button} from '@/components/ui/button';
import {useToast} from '@/hooks/use-toast';
import {AuthButton} from '@/components/auth-button';
import {HistorySidebar} from '@/components/history-sidebar';
import {PromptForm} from '@/components/prompt-form';
import {ComparisonView} from '@/components/comparison-view';
import {Logo} from '@/components/logo';

type PromptFormData = {
  rawPrompt: string;
  promptType: string;
  desiredOutputFormat?: string;
  tone?: string;
};

export default function Home() {
  const {user, isUserLoading: authLoading} = useUser();
  const {firestore} = useFirebase();
  const router = useRouter();
  const {toast} = useToast();

  const [originalPrompt, setOriginalPrompt] = useState('');
  const [optimizedPrompt, setOptimizedPrompt] = useState('');
  const [originalOutput, setOriginalOutput] = useState('');
  const [optimizedOutput, setOptimizedOutput] = useState('');

  const [isLoadingRefine, setIsLoadingRefine] = useState(false);
  const [isLoadingCompare, setIsLoadingCompare] = useState(false);
  const [historyKey, setHistoryKey] = useState(Date.now());

  const handleRefine = async (data: PromptFormData) => {
    if (!user) {
      toast({title: 'Authentication Error', description: 'Please sign in to refine prompts.', variant: 'destructive'});
      return;
    }
    if (!firestore) {
        toast({title: 'Database Error', description: 'Firestore is not available.', variant: 'destructive'});
        return;
    }

    setIsLoadingRefine(true);
    setOptimizedPrompt('');
    setOriginalOutput('');
    setOptimizedOutput('');

    try {
      const result = await refineUserPrompt(data);
      setOriginalPrompt(data.rawPrompt);
      setOptimizedPrompt(result.refinedPrompt);
      addPromptToHistory(firestore, user.uid, {
        originalPrompt: data.rawPrompt,
        optimizedPrompt: result.refinedPrompt,
        promptType: data.promptType,
      });
      setHistoryKey(Date.now()); // Trigger history refresh
      toast({
        title: 'Prompt Refined!',
        description: 'Your prompt has been successfully optimized.',
      });
    } catch (error) {
      console.error('Error refining prompt:', error);
      toast({title: 'Refinement Error', description: 'Could not refine the prompt. Please try again.', variant: 'destructive'});
    } finally {
      setIsLoadingRefine(false);
    }
  };

  const handleCompare = async () => {
    if (!originalPrompt || !optimizedPrompt) {
      toast({title: 'Comparison Error', description: 'No prompts to compare.', variant: 'destructive'});
      return;
    }
    setIsLoadingCompare(true);
    setOriginalOutput('');
    setOptimizedOutput('');

    try {
      const result = await showOutputQualityDifference({
        originalPrompt,
        optimizedPrompt,
      });
      setOriginalOutput(result.originalOutput);
      setOptimizedOutput(result.optimizedOutput);
      toast({
        title: 'Comparison Complete!',
        description: 'Outputs from both prompts have been generated.',
      });
    } catch (error) {
      console.error('Error comparing outputs:', error);
      toast({title: 'Comparison Error', description: 'Could not generate outputs. Please try again.', variant: 'destructive'});
    } finally {
      setIsLoadingCompare(false);
    }
  };

  const handleHistorySelect = useCallback((item: Prompt) => {
    setOriginalPrompt(item.originalPrompt);
    setOptimizedPrompt(item.optimizedPrompt);
    setOriginalOutput('');
    setOptimizedOutput('');
  }, []);

  return (
    <SidebarProvider>
      <div className="flex flex-col h-screen bg-background">
        <header className="flex items-center justify-between h-16 px-4 border-b shrink-0 md:px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden" />
            <Logo />
          </div>
          <AuthButton />
        </header>
        <div className="flex flex-1 min-h-0">
          <HistorySidebar
            onSelect={handleHistorySelect}
            key={historyKey}
          />
          <SidebarInset>
            <main className="flex-1 overflow-y-auto">
              <div className="max-w-4xl px-4 py-6 mx-auto md:px-6 md:py-12">
                <div className="flex flex-col gap-12">
                  <section className="space-y-4">
                    <div className="space-y-2">
                      <h1 className="text-3xl font-bold tracking-tighter font-headline sm:text-4xl md:text-5xl">
                        Refine Your AI Prompts
                      </h1>
                      <p className="text-lg text-muted-foreground md:text-xl/relaxed">
                        Transform vague ideas into powerful, high-quality prompts for any LLM.
                      </p>
                    </div>
                    <PromptForm onSubmit={handleRefine} isLoading={isLoadingRefine} />
                  </section>

                  {optimizedPrompt && (
                    <ComparisonView
                      originalPrompt={originalPrompt}
                      optimizedPrompt={optimizedPrompt}
                      originalOutput={originalOutput}
                      optimizedOutput={optimizedOutput}
                      onCompare={handleCompare}
                      isLoadingCompare={isLoadingCompare}
                    />
                  )}
                </div>
              </div>
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
