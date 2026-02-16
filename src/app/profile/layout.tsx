"use client"

import ProfileSidebar from '@/app/profile/ProfileSidebar'
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RootState } from '@/redux/rootReducer';
import { useSelector } from 'react-redux';
import { useToast } from '@/hooks/use-toast';


export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (user === null) {
      toast({
            title: "Authentication Required",
            description: "Please log in to access your profile.",
            variant: "destructive",
          });
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="flex md:w-[80vw] w-[90vw] gap-5 m-3 mx-auto">
      <div className="hidden md:block">
        <ProfileSidebar />
      </div>
      <div className="flex-1 p-6 bg-white">{children}</div>
    </div>
  );
}