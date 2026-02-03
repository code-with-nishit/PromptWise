"use client";

import Image from 'next/image';
import {CircleUser, LogOut} from 'lucide-react';
import {useToast} from '@/hooks/use-toast';

import {useUser, useAuth as useFirebaseAuth} from '@/firebase';
import {signInWithGoogle, signOutUser} from '@/lib/auth';
import {Button} from '@/components/ui/button';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {Skeleton} from './ui/skeleton';

export function AuthButton() {
  const {user, isUserLoading: loading} = useUser();
  const auth = useFirebaseAuth();
  const {toast} = useToast();

  const handleSignIn = async () => {
    try {
      await signInWithGoogle(auth);
    } catch (error: any) {
      let description = "An unknown error occurred during sign-in.";
      if (error.code === 'auth/operation-not-allowed' || error.code === 'auth/unauthorized-domain') {
        description = "Google Sign-In is not enabled for this project. Please enable it in the Firebase console authentication settings.";
      } else if (error.code === 'auth/popup-closed-by-user') {
        description = "The sign-in window was closed. Please try again.";
      } else if (error.code) {
        description = `An unexpected error occurred: ${error.code}`;
      }
      toast({
        title: 'Sign-In Failed',
        description: description,
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return <Skeleton className="h-10 w-10 rounded-full sm:w-40 sm:rounded-md" />;
  }

  if (user && !user.isAnonymous) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
              <AvatarFallback>
                <CircleUser />
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{user.displayName || 'My Account'}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => signOutUser(auth)}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <div className="flex">
      <Button onClick={handleSignIn} className="hidden sm:flex">
        <Image src="/google-icon.svg" alt="Google" width={16} height={16} className="mr-2" />
        Sign in with Google
      </Button>
      <Button onClick={handleSignIn} size="icon" variant="ghost" className="flex sm:hidden">
        <Image src="/google-icon.svg" alt="Google" width={20} height={20} />
        <span className="sr-only">Sign in with Google</span>
      </Button>
    </div>
  );
}
