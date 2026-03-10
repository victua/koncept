"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Save, Globe, Video, Radio } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ServicesManagerPage() {
  const { toast } = useToast()

  const handleSave = (service: string) => {
    toast({
      title: "Settings Saved",
      description: `${service} details have been updated successfully.`
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Services Manager</h1>
        <p className="text-muted-foreground">Manage the content for your three core service pillars.</p>
      </div>

      <div className="grid gap-8">
        {/* Digital Solutions */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Globe size={24} />
            </div>
            <div className="flex-1">
              <CardTitle>Digital Solutions</CardTitle>
            </div>
            <Button variant="secondary" onClick={() => handleSave("Digital Solutions")}>
              <Save size={16} className="mr-2" /> Save Changes
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Headline</label>
                <Input defaultValue="Digital Dominance" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Features (JSON or comma list)</label>
                <Input defaultValue="SEO, PPC, Web Dev" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea 
                className="min-h-[100px]"
                defaultValue="Building the technical infrastructure for modern business growth. From search engine dominance to high-converting user experiences." 
              />
            </div>
          </CardContent>
        </Card>

        {/* Media Solutions */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center">
              <Video size={24} />
            </div>
            <div className="flex-1">
              <CardTitle>Media Solutions</CardTitle>
            </div>
            <Button variant="secondary" onClick={() => handleSave("Media Solutions")}>
              <Save size={16} className="mr-2" /> Save Changes
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Headline</label>
                <Input defaultValue="Cinematic Narrative" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Features</label>
                <Input defaultValue="Film, Photography, Creative Direction" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea 
                className="min-h-[100px]"
                defaultValue="Crafting cinematic visual narratives that capture attention and build authority. Integrated production from concept to delivery." 
              />
            </div>
          </CardContent>
        </Card>

        {/* Livestream Authority */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center">
              <Radio size={24} />
            </div>
            <div className="flex-1">
              <CardTitle>Livestream Authority</CardTitle>
            </div>
            <Button variant="secondary" onClick={() => handleSave("Livestream Authority")}>
              <Save size={16} className="mr-2" /> Save Changes
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Headline</label>
                <Input defaultValue="Broadcasting Power" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Features</label>
                <Input defaultValue="Multi-cam, Cinema quality, 4K" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea 
                className="min-h-[100px]"
                defaultValue="Multi-camera, cinema-quality live streaming for world-class events. We bring production house quality to live broadcasting." 
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}