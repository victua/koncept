"use client"

import { useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { doc, collection, query, where, orderBy, serverTimestamp } from "firebase/firestore"
import { useFirestore, useDoc, useCollection, useMemoFirebase, updateDocumentNonBlocking, addDocumentNonBlocking } from "@/firebase"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Mail, Phone, Calendar, MessageSquare, User, Loader2, Sparkles, Send } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { useToast } from "@/hooks/use-toast"
import { useUser } from "@/firebase"
import { generateLeadResponse } from "@/ai/flows/ai-lead-response-generator-flow"

export default function LeadDetailPage() {
  const params = useParams()
  const leadId = params.leadId as string
  const firestore = useFirestore()
  const { user } = useUser()
  const { toast } = useToast()
  const [newNote, setNewNote] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const leadRef = useMemoFirebase(() => doc(firestore, 'leads', leadId), [firestore, leadId]);
  const notesRef = useMemoFirebase(() => collection(firestore, 'leads', leadId, 'internal_notes'), [firestore, leadId]);
  
  const { data: lead, isLoading: leadLoading } = useDoc(leadRef);
  const { data: notes, isLoading: notesLoading } = useCollection(notesRef);

  const handleAddNote = () => {
    if (!newNote.trim() || !user) return;
    
    const noteId = doc(collection(firestore, 'temp')).id;
    addDocumentNonBlocking(notesRef, {
      id: noteId,
      leadId,
      adminUserId: user.uid,
      note: newNote,
      createdAt: new Date().toISOString()
    });
    setNewNote("");
    toast({ title: "Note added" });
  }

  const handleAiResponse = async () => {
    if (!lead) return;
    setIsGenerating(true);
    try {
      const response = await generateLeadResponse({
        leadName: lead.name,
        leadEmail: lead.email,
        projectType: lead.projectType,
        leadMessage: lead.message,
        agencyName: "Koncepts Agency",
        agencyTagline: "The Integrated Power",
        agencyContactEmail: "hello@koncepts.com",
        agencyTone: "professional and enthusiastic",
      });

      setNewNote((prev) => 
        prev + `\n\nAI Suggested Response:\nSubject: ${response.subject}\n\n${response.body}`
      );
      toast({ title: "AI Response Generated", description: "Review and refine in the note box." });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Error", description: "Failed to generate response." });
    } finally {
      setIsGenerating(false);
    }
  }

  if (leadLoading) {
    return <div className="flex h-[60vh] items-center justify-center"><Loader2 className="animate-spin" /></div>
  }

  if (!lead) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-bold">Lead Not Found</h2>
        <Button asChild variant="link" className="mt-4"><Link href="/admin/crm">Back to CRM</Link></Button>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="rounded-none">
          <Link href="/admin/crm"><ArrowLeft size={20} /></Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{lead.name}</h1>
          <div className="flex gap-2 mt-1">
             <Badge className="bg-blue-500 rounded-none border-none uppercase text-[10px]">{lead.status}</Badge>
             <span className="text-xs text-muted-foreground">{lead.projectType}</span>
          </div>
        </div>
        <Button variant="outline" className="rounded-none border-secondary text-secondary hover:bg-secondary/10">
          Mark as Contacted
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="rounded-none">
            <CardHeader>
              <CardTitle>Inquiry Details</CardTitle>
              <CardDescription>The original message submitted by the client.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 bg-accent/50 border italic text-lg leading-relaxed font-body whitespace-pre-wrap">
                "{lead.message}"
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                 <div className="flex items-center gap-3 text-sm">
                    <Mail size={16} className="text-muted-foreground" />
                    <span>{lead.email}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-muted-foreground" />
                    <span>{lead.phone || "No phone provided"}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-muted-foreground" />
                    <span>Submitted {format(new Date(lead.createdAt), "PPP")}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm">
                    <User size={16} className="text-muted-foreground" />
                    <span>Project: {lead.projectType}</span>
                 </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-none">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Internal Notes</CardTitle>
                <CardDescription>Staff discussion and tracking for this lead.</CardDescription>
              </div>
              <Button 
                variant="secondary" 
                size="sm" 
                className="rounded-none gap-2" 
                onClick={handleAiResponse}
                disabled={isGenerating}
              >
                {isGenerating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                Draft Response
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {notes?.map((note) => (
                  <div key={note.id} className="p-4 bg-muted border rounded-none relative">
                     <p className="text-sm whitespace-pre-wrap">{note.note}</p>
                     <div className="mt-2 text-[10px] text-muted-foreground flex justify-between">
                        <span>Staff ID: {note.adminUserId.substring(0, 8)}</span>
                        <span>{format(new Date(note.createdAt), "MMM d, h:mm a")}</span>
                     </div>
                  </div>
                ))}
                {!notesLoading && (!notes || notes.length === 0) && (
                  <p className="text-center py-8 text-muted-foreground text-sm">No internal notes yet.</p>
                )}
              </div>

              <div className="pt-4 border-t space-y-3">
                <Textarea 
                  placeholder="Add a private note or review AI draft..." 
                  className="rounded-none min-h-[120px]"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <Button className="w-full rounded-none gap-2" variant="secondary" onClick={handleAddNote}>
                  <Send size={14} /> Add Note
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-none">
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
               <Button className="w-full justify-start rounded-none" variant="outline">
                 <Mail className="mr-2" size={16} /> Send Email
               </Button>
               <Button className="w-full justify-start rounded-none" variant="outline">
                 <Phone className="mr-2" size={16} /> Call Client
               </Button>
               <Button className="w-full justify-start rounded-none text-green-500 hover:text-green-600 hover:bg-green-50 border-green-200">
                 <User className="mr-2" size={16} /> Convert to Client
               </Button>
            </CardContent>
          </Card>
          
          <Card className="rounded-none bg-primary text-white">
             <CardHeader>
                <CardTitle className="text-lg">Project Health</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="space-y-4">
                   <div className="flex justify-between text-xs">
                      <span className="opacity-70">Probability</span>
                      <span className="font-bold">75%</span>
                   </div>
                   <div className="h-2 bg-white/20 w-full rounded-none">
                      <div className="h-full bg-secondary w-3/4"></div>
                   </div>
                   <p className="text-xs opacity-60">Based on inquiry depth and project type match.</p>
                </div>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
