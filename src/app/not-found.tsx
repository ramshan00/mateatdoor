import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative isolate min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-background"></div>
        <div
          className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]"
          aria-hidden="true"
        >
          <div
            className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
      </div>
      <div className="mx-auto max-w-lg text-center">
        <p className="text-base font-semibold leading-8 text-primary">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl text-gradient-primary">
          Page not found
        </h1>
        <p className="mt-6 text-base leading-7 text-gray-300">
          Sorry, we couldn’t find the page you’re looking for. The requested URL might be a glitch in the matrix.
        </p>
        <div className="mt-10">
          <Button asChild className="button-glow">
            <Link href="/">
              <span aria-hidden="true">&larr;</span> Back to home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
