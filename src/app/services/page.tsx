import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { CheckCircle2, Globe, Video, Radio, ArrowRight } from 'lucide-react'

export default function ServicesPage() {
  const digitalImg = PlaceHolderImages.find(img => img.id === 'digital-solutions')!;
  const mediaImg = PlaceHolderImages.find(img => img.id === 'media-solutions')!;
  const liveImg = PlaceHolderImages.find(img => img.id === 'livestream-authority')!;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-24 bg-primary/30">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-5xl font-black text-white md:text-7xl">Comprehensive <span className="text-secondary">Solutions.</span></h1>
            <p className="mt-6 mx-auto max-w-3xl text-xl text-white/60">
              We provide the technical dominance and creative excellence needed to thrive in today's multi-platform economy.
            </p>
          </div>
        </section>

        {/* Digital Solutions Section */}
        <section id="digital" className="py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col gap-16 lg:flex-row items-center">
              <div className="flex-1 space-y-6">
                <div className="h-16 w-16 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                  <Globe size={32} />
                </div>
                <h2 className="font-headline text-4xl font-bold text-white">Digital Solutions</h2>
                <p className="text-xl text-white/70">
                  Building the technical infrastructure for modern business growth. We focus on search engine dominance, growth advertising, and high-performance development.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { title: "Search Dominance (SEO)", desc: "Ranking you where your customers are looking." },
                    { title: "Growth Ads (PPC)", desc: "Precision-targeted campaigns for ROI." },
                    { title: "Modern UX (Dev)", desc: "Sleek, fast, and high-converting web apps." },
                    { title: "Data Analytics", desc: "Actionable insights to drive strategy." }
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <CheckCircle2 size={16} className="text-secondary mb-2" />
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-white/50 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 relative aspect-video w-full overflow-hidden rounded-3xl">
                <Image
                  src={digitalImg.imageUrl}
                  alt={digitalImg.description}
                  fill
                  className="object-cover"
                  data-ai-hint={digitalImg.imageHint}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Media Solutions Section */}
        <section id="media" className="py-24 bg-primary/10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col-reverse gap-16 lg:flex-row items-center">
              <div className="flex-1 relative aspect-video w-full overflow-hidden rounded-3xl">
                <Image
                  src={mediaImg.imageUrl}
                  alt={mediaImg.description}
                  fill
                  className="object-cover"
                  data-ai-hint={mediaImg.imageHint}
                />
              </div>
              <div className="flex-1 space-y-6">
                <div className="h-16 w-16 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                  <Video size={32} />
                </div>
                <h2 className="font-headline text-4xl font-bold text-white">Media Solutions</h2>
                <p className="text-xl text-white/70">
                  Crafting cinematic visual narratives that capture attention and build authority. Our in-house production ensures seamless execution and world-class quality.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { title: "Cinematic Production", desc: "TVC, brand films, and social content." },
                    { title: "Photography", desc: "Commercial and product photography." },
                    { title: "Creative Direction", desc: "Developing your visual identity." },
                    { title: "Post-Production", desc: "High-end editing, color, and sound." }
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <CheckCircle2 size={16} className="text-secondary mb-2" />
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-white/50 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Livestream Authority Section */}
        <section id="livestream" className="py-24">
          <div className="container mx-auto px-4">
            <div className="flex flex-col gap-16 lg:flex-row items-center">
              <div className="flex-1 space-y-6">
                <div className="h-16 w-16 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                  <Radio size={32} />
                </div>
                <h2 className="font-headline text-4xl font-bold text-white">Livestream Authority</h2>
                <p className="text-xl text-white/70">
                  Multi-camera, cinema-quality live streaming for world-class events. We bridge the gap between traditional broadcasting and modern streaming tech.
                </p>
                <div className="p-8 rounded-2xl bg-secondary text-primary space-y-4">
                  <h3 className="text-2xl font-black">Why our Livestream?</h3>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    <li className="flex items-start gap-2 text-sm font-bold"><CheckCircle2 size={18} /> Multi-camera 4K Setup</li>
                    <li className="flex items-start gap-2 text-sm font-bold"><CheckCircle2 size={18} /> Professional Audio Mix</li>
                    <li className="flex items-start gap-2 text-sm font-bold"><CheckCircle2 size={18} /> Real-time Graphics</li>
                    <li className="flex items-start gap-2 text-sm font-bold"><CheckCircle2 size={18} /> Global CDN Delivery</li>
                  </ul>
                </div>
                <Button size="lg" className="h-14 px-8 font-bold" variant="outline" asChild>
                   <Link href="/contact">Book a Livestream Session</Link>
                </Button>
              </div>
              <div className="flex-1 relative aspect-square w-full overflow-hidden rounded-3xl">
                <Image
                  src={liveImg.imageUrl}
                  alt={liveImg.description}
                  fill
                  className="object-cover"
                  data-ai-hint={liveImg.imageHint}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 border-t border-white/5">
           <div className="container mx-auto px-4 text-center space-y-8">
              <h2 className="font-headline text-3xl font-bold text-white">Need a custom integrated solution?</h2>
              <p className="text-white/60 max-w-2xl mx-auto">Our specialists can craft a tailored package that combines any or all of our services for maximum impact.</p>
              <Button size="lg" className="h-14 px-12 text-lg font-bold" variant="secondary" asChild>
                <Link href="/contact">Talk to a Specialist</Link>
              </Button>
           </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}