"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Plus, Edit2, Trash2, ExternalLink } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function PortfolioManagerPage() {
  const projects = [
    { id: "1", title: "Visual Storytelling Campaign", category: "Media", client: "Globex Corp", imageId: "project-1" },
    { id: "2", title: "Growth Ads Strategy", category: "Digital", client: "Initech", imageId: "project-2" },
    { id: "3", title: "Nairobi Live Summit", category: "Livestream", client: "Tech Hub", imageId: "project-3" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio Manager</h1>
          <p className="text-muted-foreground">Add and manage your featured agency projects.</p>
        </div>
        <Button asChild className="gap-2" variant="secondary">
          <Link href="/admin/portfolio/new">
            <Plus size={16} /> Add New Project
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const img = PlaceHolderImages.find(i => i.id === project.imageId)!
          return (
            <div key={project.id} className="group overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg">
              <div className="relative h-48">
                <Image
                  src={img.imageUrl}
                  alt={project.title}
                  fill
                  className="object-cover"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                  <Button variant="secondary" size="sm" asChild>
                    <Link href={`/portfolio/${project.id}`}>
                      <ExternalLink size={14} className="mr-2" /> View Live
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">{project.category}</p>
                    <h3 className="font-bold">{project.title}</h3>
                    <p className="text-xs text-muted-foreground">Client: {project.client}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2 border-t pt-4">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Edit2 size={12} /> Edit
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2 text-destructive hover:bg-destructive/10">
                    <Trash2 size={12} /> Delete
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}