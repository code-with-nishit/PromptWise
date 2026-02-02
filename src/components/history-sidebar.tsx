"use client";

import {useEffect, useState} from 'react';
import type {User} from 'firebase/auth';
import {getPromptHistoryStream} from '@/lib/firebase';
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
  user: User | null;
  authLoading: boolean;
  onSelect: (item: Prompt) => void;
};

export function HistorySidebar({user, authLoading, onSelect}: HistorySidebarProps) {
  const [history, setHistory] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(true);
      const unsubscribe = getPromptHistoryStream(user.uid, (newHistory) => {
        setHistory(newHistory);
        setLoading(false);
      });
      return () => unsubscribe();
    } else if (!authLoading) {
      setHistory([]);
      setLoading(false);
    }
  }, [user, authLoading]);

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
