import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-none bg-secondary font-headline text-2xl font-bold text-primary">
            K
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-white">
            CONCEPTS
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-white/70 transition-colors hover:text-secondary">Home</Link>
          <Link href="/services" className="text-sm font-medium text-white/70 transition-colors hover:text-secondary">Services</Link>
          <Link href="/portfolio" className="text-sm font-medium text-white/70 transition-colors hover:text-secondary">Portfolio</Link>
          <Link href="/about" className="text-sm font-medium text-white/70 transition-colors hover:text-secondary">About</Link>
          <Link href="/contact" className="text-sm font-medium text-white/70 transition-colors hover:text-secondary">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild variant="secondary" className="font-semibold rounded-none">
            <Link href="/start-project">Start a Project</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}