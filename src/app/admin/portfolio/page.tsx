"use client"

import Link from "next/link"
import Image from "next/image"
import { collection, doc } from "firebase/firestore"
import { useFirestore, useCollection, useMemoFirebase, deleteDocumentNonBlocking } from "@/firebase"
import { Button } from "@/components/ui/button"
import { Plus, Edit2, Trash2, ExternalLink, Loader2 } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useToast } from "@/hooks/use-toast"

export default function PortfolioManagerPage() {
  const firestore = useFirestore()
  const { toast } = useToast()
  const projectsRef = useMemoFirebase(() => collection(firestore, 'portfolio_projects'), [firestore]);
  const { data: projects, isLoading } = useCollection(projectsRef);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const projectDocRef = doc(firestore, 'portfolio_projects', id);
      deleteDocumentNonBlocking(projectDocRef);
      toast({ title: "Project deleted" });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio Manager</h1>
          <p className="text-muted-foreground">Add and manage your featured agency projects.</p>
        </div>
        <Button asChild className="gap-2 rounded-none" variant="secondary">
          <Link href="/admin/portfolio/new">
            <Plus size={16} /> Add New Project
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 className="animate-spin text-muted-foreground h-12 w-12" />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects && projects.length > 0 ? (
            projects.map((project) => (
              <div key={project.id} className="group overflow-hidden rounded-none border bg-card transition-all hover:shadow-lg">
                <div className="relative h-48">
                  <Image
                    src={project.coverImageUrl || PlaceHolderImages[0].imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint="agency work"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                    <Button variant="secondary" size="sm" asChild className="rounded-none">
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
                      <h3 className="font-bold truncate max-w-[200px]">{project.title}</h3>
                      <p className="text-xs text-muted-foreground">Client: {project.clientName}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2 border-t pt-4">
                    <Button variant="outline" size="sm" className="flex-1 gap-2 rounded-none">
                      <Edit2 size={12} /> Edit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 gap-2 text-destructive hover:bg-destructive/10 rounded-none border-destructive/20"
                      onClick={() => handleDelete(project.id)}
                    >
                      <Trash2 size={12} /> Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-24 border border-dashed rounded-none text-muted-foreground">
              No projects in the portfolio yet. Click "Add New Project" to get started.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
