"use client";

import {useEffect, useState} from 'react';
import {useUser, useFirebase} from '@/firebase';
import {getPromptHistoryStream} from '@/lib/prompts';
import type {Prompt} from '@/types';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar';

type HistorySidebarProps = {
  onSelect: (item: Prompt) => void;
};

export function HistorySidebar({onSelect}: HistorySidebarProps) {
  const {user, isUserLoading: authLoading} = useUser();
  const {firestore} = useFirebase();
  const [history, setHistory] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && firestore) {
      setLoading(true);
      const unsubscribe = getPromptHistoryStream(firestore, user.uid, (newHistory) => {
        setHistory(newHistory);
        setLoading(false);
      });
      return () => unsubscribe();
    } else if (!authLoading) {
      setHistory([]);
      setLoading(false);
    }
  }, [user, authLoading, firestore]);

  return (
    <Sidebar>
      <SidebarHeader>
        <h2 className="text-lg font-semibold font-headline">History</h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {loading ? (
            Array.from({length: 5}).map((_, i) => <SidebarMenuSkeleton key={i} />)
          ) : history.length > 0 ? (
            history.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  onClick={() => onSelect(item)}
                  className="h-auto py-2"
                >
                  <span className="text-sm font-medium truncate">{item.originalPrompt}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))
          ) : (
            <div className="p-4 text-sm text-center text-muted-foreground">
              Your prompt history will appear here.
            </div>
          )}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
