"use client"

import { useState } from "react"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Sparkles, Send, Loader2, CheckCircle2 } from "lucide-react"

export default function StartProjectPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSuccess(true)
    toast({
      title: "Proposal Request Received!",
      description: "Our specialists are reviewing your project details.",
    })
  }

  if (isSuccess) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-24">
          <div className="container mx-auto px-4 text-center max-w-xl">
             <div className="mx-auto h-20 w-20 rounded-none bg-secondary/20 text-secondary flex items-center justify-center mb-8">
               <span className="flex items-center justify-center"><CheckCircle2 size={48} /></span>
             </div>
             <h1 className="font-headline text-4xl font-black text-white mb-4">You're All Set!</h1>
             <p className="text-xl text-white/60 mb-8">
               Thank you for choosing Koncepts. One of our specialists will reach out within 24 hours to discuss the next steps.
             </p>
             <Button asChild variant="secondary" size="lg" className="rounded-none">
               <a href="/">Return Home</a>
             </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-primary/20">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 rounded-none bg-secondary/10 px-4 py-1 text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                  <Sparkles size={14} /> Kickstart Your Growth
                </div>
                <h1 className="font-headline text-5xl font-black text-white">Project <span className="text-secondary">Discovery.</span></h1>
                <p className="mt-4 text-xl text-white/60">Tell us about your goals and we'll craft an integrated solution that works.</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-none p-8 md:p-12 shadow-2xl backdrop-blur-lg">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Your Name</label>
                      <Input required className="bg-white/5 border-white/10 h-14 rounded-none focus:border-secondary" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Work Email</label>
                      <Input required type="email" className="bg-white/5 border-white/10 h-14 rounded-none focus:border-secondary" placeholder="john@company.com" />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Company Name</label>
                      <Input required className="bg-white/5 border-white/10 h-14 rounded-none focus:border-secondary" placeholder="Acme Inc" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Project Type</label>
                      <Select required>
                        <SelectTrigger className="bg-white/5 border-white/10 h-14 rounded-none">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none">
                          <SelectItem value="digital">Digital Solutions</SelectItem>
                          <SelectItem value="media">Media Production</SelectItem>
                          <SelectItem value="livestream">Livestream Authority</SelectItem>
                          <SelectItem value="integrated">Full Integrated Experience</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Estimated Budget</label>
                    <Select required>
                      <SelectTrigger className="bg-white/5 border-white/10 h-14 rounded-none">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none">
                        <SelectItem value="under-5k">Under $5,000</SelectItem>
                        <SelectItem value="5k-15k">$5,000 - $15,000</SelectItem>
                        <SelectItem value="15k-50k">$15,000 - $50,000</SelectItem>
                        <SelectItem value="50k-plus">$50,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Project Brief & Goals</label>
                    <Textarea 
                      required 
                      className="bg-white/5 border-white/10 min-h-[200px] rounded-none focus:border-secondary text-lg" 
                      placeholder="What are you trying to achieve? Who is your audience?" 
                    />
                  </div>

                  <div className="pt-4">
                    <Button type="submit" className="w-full h-16 text-xl font-bold rounded-none" variant="secondary" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Send className="mr-3 h-6 w-6" />
                          Submit Inquiry
                        </>
                      )}
                    </Button>
                    <p className="text-center text-white/40 text-sm mt-4">
                      By submitting, you agree to our privacy policy.
                    </p>
                  </div>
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