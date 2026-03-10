import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { ArrowRight } from 'lucide-react'

export default function PortfolioPage() {
  const projects = [
    { id: 'project-1', title: 'Global Tech Rebrand', category: 'Digital Solutions', client: 'TechFlow' },
    { id: 'project-2', title: 'Luxury Real Estate Media', category: 'Media Solutions', client: 'EstateView' },
    { id: 'project-3', title: 'International Live Summit', category: 'Livestream Authority', client: 'GlobalEvents' },
    { id: 'project-1', title: 'E-commerce Growth Hack', category: 'Digital Solutions', client: 'ShopNow' },
    { id: 'project-2', title: 'Cinematic Brand Film', category: 'Media Solutions', client: 'AirTravel' },
    { id: 'project-3', title: 'Concert Livestream', category: 'Livestream Authority', client: 'MusicLive' },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 bg-primary/20 pb-24">
        <section className="py-24 text-center">
          <div className="container mx-auto px-4">
            <h1 className="font-headline text-5xl font-black text-white md:text-7xl">Our <span className="text-secondary">Work.</span></h1>
            <p className="mt-6 mx-auto max-w-2xl text-xl text-white/60">
              Showcasing the impact of our integrated digital and media solutions across various industries.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => {
              const img = PlaceHolderImages.find(i => i.id === project.id)!
              return (
                <Link href={`/portfolio/${project.id}-${idx}`} key={idx} className="group flex flex-col gap-4">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5">
                    <Image
                      src={img.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={img.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                  </div>
                  <div className="px-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-secondary">{project.category}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-secondary transition-colors">{project.title}</h3>
                    <p className="text-sm text-white/40 mt-1">Client: {project.client}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}