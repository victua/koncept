
"use client"

import { useState } from "react"
import { collection, doc, writeBatch } from "firebase/firestore"
import { useFirestore } from "@/firebase"
import { Button } from "@/components/ui/button"
import { Loader2, Database } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function SeedDataButton() {
  const [loading, setLoading] = useState(false)
  const firestore = useFirestore()
  const { toast } = useToast()

  const seed = async () => {
    setLoading(true)
    try {
      const batch = writeBatch(firestore)

      // Seed Services
      const services = [
        { id: 'digital-solutions', title: 'Digital Solutions', slug: 'digital', description: 'Dominating the digital landscape through data-driven strategies and technical precision.', imageUrl: 'https://picsum.photos/seed/kdigital/800/600', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'media-solutions', title: 'Media Solutions', slug: 'media', description: 'Crafting cinematic visual narratives that capture attention and build authority.', imageUrl: 'https://picsum.photos/seed/kmedia/800/600', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'livestream-authority', title: 'Livestream Authority', slug: 'livestream', description: 'Multi-camera, cinema-quality live streaming for world-class events.', imageUrl: 'https://picsum.photos/seed/klive/800/600', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      ]
      services.forEach(s => batch.set(doc(firestore, 'services', s.id), s))

      // Seed Portfolio
      const projects = [
        { id: 'p1', title: 'Global Tech Rebrand', slug: 'global-tech', category: 'Digital', clientName: 'TechFlow', projectDate: '2024-01-15', description: 'A complete digital overhaul for TechFlow.', coverImageUrl: 'https://picsum.photos/seed/kp1/1200/800', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'p2', title: 'Luxury Estate Media', slug: 'luxury-estate', category: 'Media', clientName: 'EstateView', projectDate: '2024-02-10', description: 'Cinematic brand film for EstateView.', coverImageUrl: 'https://picsum.photos/seed/kp2/1200/800', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      ]
      projects.forEach(p => batch.set(doc(firestore, 'portfolio_projects', p.id), p))

      // Seed Initial Leads
      const leads = [
        { id: 'l1', name: 'Sarah Johnson', email: 'sarah@tech.com', projectType: 'Media', message: 'Looking for a cinematic brand video.', status: 'new', createdAt: new Date().toISOString() },
        { id: 'l2', name: 'Mike Chen', email: 'mike@dev.io', projectType: 'Digital', message: 'We need help with SEO dominance.', status: 'qualified', createdAt: new Date().toISOString() },
      ]
      leads.forEach(l => batch.set(doc(firestore, 'leads', l.id), l))

      // Seed Invoices
      const invoices = [
        { id: 'inv_1', clientName: 'TechFlow', amount: 15000, status: 'paid', dueDate: '2024-05-15', description: 'Digital Overhaul Phase 1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'inv_2', clientName: 'EstateView', amount: 8500, status: 'sent', dueDate: '2024-06-20', description: 'Cinematic Brand Film', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'inv_3', clientName: 'GlobalEvents', amount: 12000, status: 'overdue', dueDate: '2024-04-10', description: 'Livestream Summit Production', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'inv_4', clientName: 'MusicLive', amount: 5000, status: 'paid', dueDate: '2024-03-01', description: 'Concert Livestream', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      ]
      invoices.forEach(inv => batch.set(doc(firestore, 'invoices', inv.id), inv))

      await batch.commit()
      toast({ title: "Database Seeded Successfully!" })
    } catch (error: any) {
      toast({ variant: "destructive", title: "Seeding Failed", description: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={seed} disabled={loading} className="rounded-none border-dashed">
      {loading ? <Loader2 size={14} className="animate-spin mr-2" /> : <Database size={14} className="mr-2" />}
      Seed Mock Data
    </Button>
  )
}
