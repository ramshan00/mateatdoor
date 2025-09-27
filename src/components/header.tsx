'use client';

import Link from 'next/link';
import { Menu, Search, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: Users },
  { href: '/add-user', label: 'Add Profile', icon: Search },
];

export function Header() {
  const pathname = usePathname();

  const NavLink = ({ href, label, icon: Icon, isMobile }: { href: string; label:string; icon: React.ElementType, isMobile?: boolean }) => {
    const isActive = pathname === href;
    return (
      <Link href={href}>
        <Button
          variant={isActive ? 'secondary' : 'ghost'}
          className={cn(
            'justify-start w-full text-base',
            isActive ? 'text-primary' : 'text-foreground/80',
            isMobile ? 'text-lg' : ''
          )}
        >
          <Icon className="mr-2 h-5 w-5" /> {label}
        </Button>
      </Link>
    );
  };
  
  return (
    <header className="sticky top-0 z-50 w-full glassmorphic">
      <div className="container flex h-20 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-2xl text-gradient-primary">
            NextDoorMate
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] glassmorphic">
              <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                <span className="font-bold text-xl text-gradient-primary">
                  NextDoorMate
                </span>
              </Link>
              <nav className="flex flex-col gap-2">
                 {navLinks.map((link) => (
                  <NavLink key={link.href} {...link} isMobile />
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
