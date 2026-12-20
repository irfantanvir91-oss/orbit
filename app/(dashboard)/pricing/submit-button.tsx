'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useFormStatus } from 'react-dom';

export function SubmitButton({ highlighted = false }: { highlighted?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      variant={highlighted ? 'default' : 'outline'}
      className={
        highlighted
          ? 'w-full rounded-full bg-amber-400 text-[#0b2b38] font-bold hover:bg-amber-300'
          : 'w-full rounded-full border-teal-700 text-teal-800 hover:bg-teal-50'
      }
    >
      {pending ? (
        <>
          <Loader2 className="animate-spin mr-2 h-4 w-4" />
          Loading...
        </>
      ) : (
        <>
          Get started
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}
