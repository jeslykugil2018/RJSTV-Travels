"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import Logo from '@/components/icons/logo';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#fleet', label: 'Our Fleet' },
  { href: '#tours', label: 'Tours' },
  { href: '#booking', label: 'Booking' },
  { href: '#contact', label: 'Contact Us' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinkItems = () =>
    navLinks.map((link) => (
      <a
        key={link.href}
        href={link.href}
        onClick={() => setIsMobileMenuOpen(false)}
        className="block px-4 py-2 text-lg font-medium text-primary transition-colors hover:text-accent md:text-base md:text-primary-foreground md:hover:text-white/80"
      >
        {link.label}
      </a>
    ));

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-primary/95 shadow-md backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-accent" />
          <span className="font-headline text-2xl font-bold text-primary-foreground">
            RJSTV Travels
          </span>
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-2">
          <NavLinkItems />
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden bg-accent text-accent-foreground hover:bg-accent/90 md:inline-flex"
          >
            <a href="#booking">Book Now</a>
          </Button>
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-primary-foreground" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full bg-background">
                <SheetHeader>
                  <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Logo className="h-8 w-8 text-accent" />
                    <span className="font-headline text-2xl font-bold text-primary">
                      RJSTV Travels
                    </span>
                  </Link>
                </SheetHeader>
                <nav className="mt-8 flex flex-col gap-4">
                  <NavLinkItems />
                  <Button
                    asChild
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <a href="#booking">Book Now</a>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
