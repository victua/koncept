import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle2, Zap, Trophy, Users } from 'lucide-react';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')!;
  const digitalImg = PlaceHolderImages.find(img => img.id === 'digital-solutions')!;
  const mediaImg = PlaceHolderImages.find(img => img.id === 'media-solutions')!;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative flex h-[85vh] items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={heroImg.imageUrl}
              alt={heroImg.description}
              fill
              className="object-cover opacity-30"
              priority
              data-ai-hint={heroImg.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          </div>
          
          <div className="container relative z-10 mx-auto px-4">
            <div className="max-w-3xl space-y-6">
              <h1 className="font-headline text-6xl font-black leading-[1.1] tracking-tight text-white md:text-8xl">
                The <span className="text-secondary">Integrated</span> Power.
              </h1>
              <p className="text-xl text-white/70 md:text-2xl">
                Bridging the gap between cinematic media production and dominant digital growth solutions. 
                One partner, zero friction.
              </p>
              <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <Button size="lg" className="h-14 px-8 text-lg font-bold" variant="secondary" asChild>
                  <Link href="/contact">Discuss Your Project</Link>
                </Button>
                <Button size="lg" className="h-14 px-8 text-lg font-bold" variant="outline" asChild>
                  <Link href="/portfolio">View Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Pillars */}
        <section className="bg-primary/50 py-24">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="font-headline text-4xl font-bold text-white md:text-5xl">Our Core Pillars</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
                We've combined creative excellence with technical dominance to build a full-stack agency model.
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2">
              <div className="group relative overflow-hidden rounded-2xl bg-primary-foreground/5 p-1 transition-all hover:bg-primary-foreground/10">
                <div className="relative h-64 overflow-hidden rounded-xl">
                  <Image
                    src={digitalImg.imageUrl}
                    alt={digitalImg.description}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={digitalImg.imageHint}
                  />
                  <div className="absolute inset-0 bg-primary/40" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="font-headline text-3xl font-bold text-white">Digital Solutions</h3>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <p className="text-white/70">
                    Dominating the digital landscape through data-driven strategies and technical precision.
                  </p>
                  <ul className="space-y-2">
                    {['Search Dominance (SEO)', 'Growth Ads (PPC)', 'Modern UX (Web/App Dev)'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-white/60">
                        <CheckCircle2 size={16} className="text-secondary" /> {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/services" className="inline-flex items-center gap-2 text-secondary font-bold hover:underline">
                    Explore Digital <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl bg-primary-foreground/5 p-1 transition-all hover:bg-primary-foreground/10">
                <div className="relative h-64 overflow-hidden rounded-xl">
                  <Image
                    src={mediaImg.imageUrl}
                    alt={mediaImg.description}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={mediaImg.imageHint}
                  />
                  <div className="absolute inset-0 bg-primary/40" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="font-headline text-3xl font-bold text-white">Media Solutions</h3>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <p className="text-white/70">
                    Crafting cinematic visual narratives that capture attention and build authority.
                  </p>
                  <ul className="space-y-2">
                    {['Cinematic Production', 'Commercial Photography', 'Livestream Authority'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-white/60">
                        <CheckCircle2 size={16} className="text-secondary" /> {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/services" className="inline-flex items-center gap-2 text-secondary font-bold hover:underline">
                    Explore Media <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Concept Advantage */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center gap-16 lg:flex-row">
              <div className="flex-1 space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1 text-sm font-bold text-secondary uppercase tracking-wider">
                  The Advantage
                </div>
                <h2 className="font-headline text-4xl font-bold text-white md:text-6xl">
                  Integrated Production Model
                </h2>
                <p className="text-xl text-white/70">
                  Most agencies outsource their production. We own ours. This integrated model allows us to move faster, maintain higher quality, and reduce costs for our clients.
                </p>
                <div className="flex items-center gap-4 rounded-xl bg-white/5 p-6">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Zap size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white">30% Faster Deployment</h4>
                    <p className="text-white/60 text-sm">Eliminating vendor hand-offs and communication lag.</p>
                  </div>
                </div>
              </div>
              <div className="grid flex-1 grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-64 rounded-2xl bg-white/5 p-8 text-center flex flex-col items-center justify-center">
                    <Trophy className="mb-4 text-secondary" size={48} />
                    <span className="text-4xl font-black text-white">98%</span>
                    <span className="text-white/60 uppercase text-xs font-bold tracking-widest mt-2">Client Retention</span>
                  </div>
                  <div className="h-48 rounded-2xl bg-secondary p-8 text-center flex flex-col items-center justify-center">
                    <Users className="mb-2 text-primary" size={40} />
                    <span className="text-3xl font-black text-primary">4X</span>
                    <span className="text-primary/70 uppercase text-[10px] font-bold tracking-widest mt-1">Engagement Lift</span>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-48 rounded-2xl bg-white/10 p-8 text-center flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-white">24/7</span>
                    <span className="text-white/60 uppercase text-xs font-bold tracking-widest mt-2">Support Uptime</span>
                  </div>
                  <div className="h-64 rounded-2xl bg-white/5 p-8 text-center flex flex-col items-center justify-center border border-white/10">
                    <span className="text-4xl font-black text-secondary">500+</span>
                    <span className="text-white/60 uppercase text-xs font-bold tracking-widest mt-2">Projects Delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Work */}
        <section className="bg-primary py-24">
          <div className="container mx-auto px-4">
            <div className="mb-16 flex items-end justify-between">
              <div>
                <h2 className="font-headline text-4xl font-bold text-white md:text-5xl">Featured Work</h2>
                <p className="mt-4 max-w-2xl text-lg text-white/60">
                  A glimpse into the integrated power of Koncepts.
                </p>
              </div>
              <Button variant="link" className="text-secondary font-bold text-lg hidden md:flex" asChild>
                <Link href="/portfolio">All Projects <ArrowRight size={20} className="ml-2" /></Link>
              </Button>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map(i => {
                const img = PlaceHolderImages.find(img => img.id === `project-${i}`)!;
                return (
                  <Link href={`/portfolio/project-${i}`} key={i} className="group relative h-[450px] overflow-hidden rounded-2xl">
                    <Image
                      src={img.imageUrl}
                      alt={img.description}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={img.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8">
                      <span className="text-xs font-bold uppercase tracking-widest text-secondary">Media Solutions</span>
                      <h3 className="mt-2 text-2xl font-bold text-white">Visual Storytelling Campaign</h3>
                      <div className="mt-4 flex translate-y-4 items-center gap-2 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="text-sm font-bold text-white">View Case Study</span>
                        <ArrowRight size={14} className="text-secondary" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}