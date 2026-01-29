import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Logo from '@/components/icons/logo';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-4 py-16 md:grid-cols-4 md:px-6">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-accent" />
            <span className="font-headline text-2xl font-bold">
              RJSTV Travels
            </span>
          </Link>
          <p className="text-sm text-primary-foreground/80">
            Your trusted partner for car hire, tours, and rental services. We
            provide reliable, safe, and comfortable travel solutions 24/7.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-headline text-lg font-semibold">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#services"
                className="text-sm text-primary-foreground/80 transition-colors hover:text-white"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#fleet"
                className="text-sm text-primary-foreground/80 transition-colors hover:text-white"
              >
                Our Fleet
              </a>
            </li>
            <li>
              <a
                href="#tours"
                className="text-sm text-primary-foreground/80 transition-colors hover:text-white"
              >
                Tour Packages
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="text-sm text-primary-foreground/80 transition-colors hover:text-white"
              >
                FAQs
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-headline text-lg font-semibold">
            Our Services
          </h3>
          <ul className="space-y-2">
            <li className="text-sm text-primary-foreground/80">Car Rentals</li>
            <li className="text-sm text-primary-foreground/80">
              Local & Outstation Tours
            </li>
            <li className="text-sm text-primary-foreground/80">
              Chauffeur Services
            </li>
            <li className="text-sm text-primary-foreground/80">
              Airport Transfers
            </li>
            <li className="text-sm text-primary-foreground/80">
              Corporate Travel
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-headline text-lg font-semibold">
            Contact Us
          </h3>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li>123 Travel Lane, Adventure City, 12345</li>
            <li>Email: contact@rjstvtravels.com</li>
            <li>Phone: +1 (234) 567-890</li>
          </ul>
          <div className="mt-4 flex space-x-4">
            <a
              href="#"
              className="text-primary-foreground/80 transition-colors hover:text-white"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-primary-foreground/80 transition-colors hover:text-white"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-primary-foreground/80 transition-colors hover:text-white"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6">
        <p className="text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} RJSTV Travels. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
