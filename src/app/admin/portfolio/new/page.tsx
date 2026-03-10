"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Loader2, Image as ImageIcon, ArrowLeft } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { generateProjectDescription } from "@/ai/flows/ai-project-description-assistant-flow"
import Link from "next/link"

const projectSchema = z.object({
  title: z.string().min(2, "Title is required"),
  category: z.string(),
  client: z.string().min(2, "Client name is required"),
  goals: z.string().min(10, "Please provide more detail for client goals"),
  keywords: z.string().optional(),
  description: z.string().min(20, "Please provide a more detailed project description"),
})

type ProjectFormValues = z.infer<typeof projectSchema>

export default function NewProjectPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isGenerating, setIsGenerating] = useState(false)

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      category: "Media",
      client: "",
      goals: "",
      keywords: "",
      description: "",
    },
  })

  async function onAiEnhance() {
    const values = form.getValues()
    if (!values.category || !values.goals) {
      toast({
        title: "Information missing",
        description: "Please select a category and fill in client goals before using AI.",
        variant: "destructive"
      })
      return
    }

    setIsGenerating(true)
    try {
      const result = await generateProjectDescription({
        projectType: values.category,
        clientGoals: values.goals,
        keywords: values.keywords || "",
        existingDescription: values.description,
      })
      
      form.setValue("description", result.enhancedDescription)
      toast({
        title: "Description enhanced!",
        description: "The AI has updated your project description based on the provided goals.",
      })
    } catch (error) {
      toast({
        title: "AI Error",
        description: "Failed to generate AI enhancement. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsGenerating(false)
    }
  }

  function onSubmit(data: ProjectFormValues) {
    console.log("Submitting:", data)
    toast({
      title: "Project saved!",
      description: "Successfully added new project to portfolio.",
    })
    router.push("/admin/portfolio")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/portfolio"><ArrowLeft size={20} /></Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Project</h1>
          <p className="text-muted-foreground">Fill in the details to add a new showcase piece.</p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Core details about the project.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Visual Storytelling 2024" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="client"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Client Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Acme Corp" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Digital">Digital Solutions</SelectItem>
                          <SelectItem value="Media">Media Solutions</SelectItem>
                          <SelectItem value="Livestream">Livestream Authority</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Media Assets</CardTitle>
                <CardDescription>Upload cover and gallery images.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-12 bg-slate-50 dark:bg-slate-900/50">
                  <ImageIcon size={40} className="text-muted-foreground mb-4" />
                  <p className="text-sm font-medium">Click to upload cover image</p>
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
                  <Button variant="outline" size="sm" className="mt-4" type="button">Select Files</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Project Details & Narrative</CardTitle>
                  <CardDescription>Describe the project goals and impact.</CardDescription>
                </div>
                <Button 
                  type="button" 
                  variant="secondary" 
                  className="gap-2" 
                  onClick={onAiEnhance}
                  disabled={isGenerating}
                >
                  {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  AI Enhance Description
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Client Goals (Used for AI Context)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="What did the client want to achieve? e.g. Increase brand awareness by 50%..." 
                        className="min-h-[100px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormDescription>The AI uses this to tailor the narrative.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keywords (Comma separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="SEO, cinematic, 4k, storytelling" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Public Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell the story of the project..." 
                        className="min-h-[250px] font-body"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" size="lg" className="px-12" variant="secondary">Publish Project</Button>
          </div>
        </form>
      </Form>
    </div>
  )
}