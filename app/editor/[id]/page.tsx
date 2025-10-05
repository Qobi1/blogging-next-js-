"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RichTextEditor } from "@/components/editor/rich-text-editor"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import { mockCategories, mockPosts } from "@/lib/mock-data"
import { ArrowLeft, Save, Eye } from "lucide-react"
import Link from "next/link"

export default function EditorPage() {
  const router = useRouter()
  const params = useParams()
  const { user } = useAuth()
  const { toast } = useToast()
  const isNewPost = params.id === "new"

  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [featuredImage, setFeaturedImage] = useState("")
  const [status, setStatus] = useState<"draft" | "published">("draft")
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/auth")
      return
    }

    if (!isNewPost) {
      // Load existing post data
      const post = mockPosts.find((p) => p.id === params.id)
      if (post) {
        setTitle(post.title)
        setExcerpt(post.excerpt)
        setContent(post.content)
        setCategoryId(post.categoryId)
        setFeaturedImage(post.featuredImage)
        setStatus(post.status as "draft" | "published")
      }
    }
  }, [user, router, isNewPost, params.id])

  const handleSave = async (newStatus?: "draft" | "published") => {
    setIsSaving(true)
    const saveStatus = newStatus || status

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: saveStatus === "published" ? "Post published!" : "Draft saved!",
      description: saveStatus === "published" ? "Your post is now live." : "Your changes have been saved.",
    })

    setIsSaving(false)
    setStatus(saveStatus)
  }

  const handlePublish = () => {
    if (!title || !content || !categoryId) {
      toast({
        title: "Missing information",
        description: "Please fill in title, content, and category before publishing.",
        variant: "destructive",
      })
      return
    }
    handleSave("published")
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => handleSave("draft")} disabled={isSaving}>
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? "Saving..." : "Save Draft"}
            </Button>
            <Button onClick={handlePublish} disabled={isSaving}>
              <Eye className="h-4 w-4 mr-2" />
              Publish
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base">
              Title
            </Label>
            <Input
              id="title"
              placeholder="Enter your post title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-bold h-auto py-3 border-0 border-b rounded-none focus-visible:ring-0 focus-visible:border-primary"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {mockCategories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="featuredImage">Featured Image URL</Label>
              <Input
                id="featuredImage"
                placeholder="https://example.com/image.jpg"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt</Label>
            <Textarea
              id="excerpt"
              placeholder="Write a brief summary of your post..."
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-base">Content</Label>
            <RichTextEditor value={content} onChange={setContent} />
          </div>
        </div>
      </main>
    </div>
  )
}
