
'use client'
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ChatRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/preconsultation');
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-theme(spacing.24))] p-4 md:p-6">
      <div className="text-center">
        <p className="text-muted-foreground">Redirecting to the new Preconsultation page...</p>
      </div>
    </div>
  );
}
