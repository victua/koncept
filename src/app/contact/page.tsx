"use client"

import { useState } from "react"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react"

export default function ContactPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    toast({
      title: "Message Sent!",
      description: "We've received your inquiry and will get back to you within 24 hours.",
    })
    setIsSubmitting(false)
    const form = e.target as HTMLFormElement
    form.reset()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-24 bg-primary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto grid gap-16 md:grid-cols-2 items-start">
              
              <div className="space-y-8">
                <div>
                  <h1 className="font-headline text-5xl font-black text-white">Start the <span className="text-secondary">Conversation.</span></h1>
                  <p className="mt-4 text-xl text-white/60">Ready to leverage the integrated power of Koncepts? Let's discuss your next project.</p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest text-secondary/70">Email Us</p>
                      <p className="text-lg text-white">hello@koncepts.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest text-secondary/70">Call Us</p>
                      <p className="text-lg text-white">+254 700 000 000</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest text-secondary/70">Studio Location</p>
                      <p className="text-lg text-white">Westlands, Nairobi, Kenya</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Full Name</label>
                      <Input required className="bg-white/5 border-white/10 h-12 focus:border-secondary" placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email Address</label>
                      <Input required type="email" className="bg-white/5 border-white/10 h-12 focus:border-secondary" placeholder="jane@example.com" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Project Type</label>
                    <Select required>
                      <SelectTrigger className="bg-white/5 border-white/10 h-12">
                        <SelectValue placeholder="What are you looking for?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="digital">Digital Solutions (Web/SEO/PPC)</SelectItem>
                        <SelectItem value="media">Media Production (Video/Photo)</SelectItem>
                        <SelectItem value="livestream">Livestream Authority</SelectItem>
                        <SelectItem value="integrated">Full Integrated Project</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                    <Textarea required className="bg-white/5 border-white/10 min-h-[150px] focus:border-secondary" placeholder="Tell us about your goals..." />
                  </div>
                  
                  <Button type="submit" className="w-full h-14 text-lg font-bold" variant="secondary" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Send className="mr-2 h-5 w-5" />}
                    Send Inquiry
                  </Button>
                </form>
              </div>

            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}