import { LoaderCircle } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
      <LoaderCircle className="h-16 w-16 animate-spin text-primary glow" />
    </div>
  );
}
