import Image from 'next/image'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { ShieldCheck, Target, Users2, Zap } from 'lucide-react'

export default function AboutPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')!;
  
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
             <Image 
                src={heroImg.imageUrl} 
                alt="About Koncepts" 
                fill 
                className="object-cover opacity-20"
                data-ai-hint="abstract technology"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
          </div>
          <div className="container relative z-10 mx-auto px-4 text-center">
            <h1 className="font-headline text-5xl font-black text-white md:text-7xl">
              We Are <span className="text-secondary">Koncepts.</span>
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-xl text-white/60">
              A hybrid agency born from the intersection of cinematic storytelling and technical dominance.
            </p>
          </div>
        </section>

        {/* Our Mission */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-16 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <h2 className="font-headline text-4xl font-bold text-white">Our Mission</h2>
                <p className="text-lg text-white/70 leading-relaxed">
                  Koncepts was founded with a singular vision: to eliminate the friction between creative production and digital distribution. We believe that the best stories deserve the best technical infrastructure, and the best infrastructure needs a compelling narrative to drive results.
                </p>
                <p className="text-lg text-white/70 leading-relaxed">
                  By bringing world-class media production and high-performance digital solutions under one roof, we empower brands to move faster, speak louder, and grow further.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-6">
                   <div className="space-y-2">
                      <div className="text-3xl font-black text-secondary">01.</div>
                      <h4 className="font-bold text-white">Integrity</h4>
                      <p className="text-sm text-white/50">Transparent processes and honest results.</p>
                   </div>
                   <div className="space-y-2">
                      <div className="text-3xl font-black text-secondary">02.</div>
                      <h4 className="font-bold text-white">Innovation</h4>
                      <p className="text-sm text-white/50">Pushing the boundaries of what's possible.</p>
                   </div>
                </div>
              </div>
              <div className="relative aspect-square rounded-none overflow-hidden border border-white/10">
                <Image 
                  src={PlaceHolderImages.find(i => i.id === 'project-2')!.imageUrl} 
                  alt="Koncepts Team at work" 
                  fill 
                  className="object-cover"
                  data-ai-hint="film production"
                />
              </div>
            </div>
          </div>
        </section>

        {/* The Core Values */}
        <section className="py-24 bg-primary/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
               <h2 className="font-headline text-4xl font-bold text-white">The Integrated Core</h2>
               <p className="mt-4 text-white/60">The values that drive every project we touch.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-4">
              {[
                { icon: Zap, title: "Speed", desc: "No vendor hand-offs. We move as fast as your ideas." },
                { icon: Target, title: "Precision", desc: "Data-driven decisions for maximum impact." },
                { icon: ShieldCheck, title: "Quality", desc: "In-house production ensures world-class standards." },
                { icon: Users2, title: "Partnership", desc: "We don't work for you, we work with you." }
              ].map((value, i) => (
                <div key={i} className="p-8 rounded-none bg-white/5 border border-white/10 hover:border-secondary/50 transition-colors text-center group">
                  <div className="mx-auto h-12 w-12 rounded-none bg-secondary/10 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <value.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-white/50">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}