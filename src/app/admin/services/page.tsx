"use client"

import { useState } from "react"
import { collection, doc } from "firebase/firestore"
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking } from "@/firebase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Save, Globe, Video, Radio, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ServicesManagerPage() {
  const { toast } = useToast()
  const firestore = useFirestore()
  const servicesRef = useMemoFirebase(() => collection(firestore, 'services'), [firestore]);
  const { data: services, isLoading } = useCollection(servicesRef);

  const [savingId, setSavingId] = useState<string | null>(null);

  const handleSave = (id: string, updates: any) => {
    setSavingId(id);
    const serviceDocRef = doc(firestore, 'services', id);
    updateDocumentNonBlocking(serviceDocRef, {
      ...updates,
      updatedAt: new Date().toISOString()
    });
    
    // Simulate minor delay for UX feedback
    setTimeout(() => {
      setSavingId(null);
      toast({
        title: "Settings Saved",
        description: `Service details updated successfully.`
      });
    }, 500);
  }

  const getIcon = (id: string) => {
    if (id.includes('digital')) return <Globe size={24} className="text-blue-500" />;
    if (id.includes('media')) return <Video size={24} className="text-orange-500" />;
    return <Radio size={24} className="text-purple-500" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Services Manager</h1>
        <p className="text-muted-foreground">Manage the content for your core service pillars.</p>
      </div>

      <div className="grid gap-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="animate-spin text-muted-foreground h-12 w-12" />
          </div>
        ) : services && services.length > 0 ? (
          services.map((service) => (
            <Card key={service.id} className="rounded-none">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="h-10 w-10 rounded-none bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                  {getIcon(service.id)}
                </div>
                <div className="flex-1">
                  <CardTitle>{service.title}</CardTitle>
                </div>
                <Button 
                  variant="secondary" 
                  className="rounded-none"
                  disabled={savingId === service.id}
                  onClick={() => {
                    const form = document.getElementById(`form-${service.id}`) as HTMLFormElement;
                    const formData = new FormData(form);
                    handleSave(service.id, {
                      title: formData.get('title'),
                      description: formData.get('description'),
                    });
                  }}
                >
                  {savingId === service.id ? <Loader2 size={16} className="animate-spin mr-2" /> : <Save size={16} className="mr-2" />}
                  Save Changes
                </Button>
              </CardHeader>
              <CardContent>
                <form id={`form-${service.id}`} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Service Title</label>
                      <Input name="title" defaultValue={service.title} className="rounded-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Slug (URL)</label>
                      <Input defaultValue={service.slug} disabled className="rounded-none bg-accent/20" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Description</label>
                    <Textarea 
                      name="description"
                      className="min-h-[100px] rounded-none"
                      defaultValue={service.description} 
                    />
                  </div>
                </form>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-24 border border-dashed rounded-none">
            <p className="text-muted-foreground">No services found in database. Please run the seeding tool.</p>
          </div>
        )}
      </div>
    </div>
  )
}
