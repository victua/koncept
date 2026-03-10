import Link from 'next/link';
import { Github, Linkedin, Twitter, Instagram, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-primary py-12 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-none bg-secondary font-headline text-lg font-bold text-primary">
                K
              </div>
              <span className="font-headline text-lg font-bold tracking-tight">CONCEPTS</span>
            </div>
            <p className="text-sm text-white/60">
              The Integrated Power. Delivering cinematic media and dominant digital solutions.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-headline text-sm font-bold uppercase tracking-widest text-secondary">Navigation</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li>
                <Link href="/admin" className="flex items-center gap-2 text-secondary/70 hover:text-secondary transition-colors font-bold mt-4">
                  <Shield size={14} /> Admin Portal
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-headline text-sm font-bold uppercase tracking-widest text-secondary">Contact</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>hello@koncepts.com</li>
              <li>+254 700 000 000</li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-headline text-sm font-bold uppercase tracking-widest text-secondary">Follow Us</h4>
            <div className="flex gap-4">
              <Link href="#" className="rounded-none bg-white/5 p-2 hover:bg-secondary hover:text-primary transition-all"><Instagram size={18} /></Link>
              <Link href="#" className="rounded-none bg-white/5 p-2 hover:bg-secondary hover:text-primary transition-all"><Linkedin size={18} /></Link>
              <Link href="#" className="rounded-none bg-white/5 p-2 hover:bg-secondary hover:text-primary transition-all"><Twitter size={18} /></Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/5 pt-8 text-center text-xs text-white/40">
          <p>© {new Date().getFullYear()} Koncepts Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
