"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SocialShare } from "@/components/blog/social-share"
import { AuthorCard } from "@/components/blog/author-card"
import { PostCard } from "@/components/blog/post-card"
import { CommentsSection } from "@/components/blog/comments-section"
import { mockPosts } from "@/lib/mock-data"
import { Calendar, Eye, Heart, MessageCircle, Bookmark } from "lucide-react"
import { useState } from "react"

export default function PostPage() {
  const params = useParams()
  const post = mockPosts.find((p) => p.slug === params.slug)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [likes, setLikes] = useState(post?.likes || 0)

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Post not found</h1>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedPosts = mockPosts.filter((p) => p.categoryId === post.categoryId && p.id !== post.id).slice(0, 3)

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }
    setIsLiked(!isLiked)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative h-[400px] md:h-[500px] w-full">
          <Image
            src={post.featuredImage || "/placeholder.svg"}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <article className="container mx-auto px-4 -mt-32 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Article Header */}
            <div className="bg-card rounded-xl p-6 md:p-8 shadow-lg mb-8">
              <Badge className="mb-4">{post.categoryName}</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-6 text-balance leading-tight">{post.title}</h1>

              <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b">
                <Link href={`/author/${post.authorName.toLowerCase().replace(" ", "-")}`}>
                  <div className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={post.authorAvatar || "/placeholder.svg"} alt={post.authorName} />
                      <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{post.authorName}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {formattedDate}
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="ml-auto flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {post.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    12
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <SocialShare title={post.title} url={`https://insight.com/post/${post.slug}`} />

                <div className="flex items-center gap-2">
                  <Button variant={isLiked ? "default" : "outline"} size="sm" className="gap-2" onClick={handleLike}>
                    <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                    {likes}
                  </Button>
                  <Button
                    variant={isBookmarked ? "default" : "outline"}
                    size="sm"
                    className="gap-2"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
                    {isBookmarked ? "Saved" : "Save"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Article Content */}
            <div className="bg-card rounded-xl p-6 md:p-8 shadow-lg mb-8">
              <div
                className="prose prose-slate max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:leading-relaxed prose-p:mb-4 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            {/* Author Card */}
            <div className="mb-8">
              <AuthorCard name={post.authorName} avatar={post.authorAvatar} bio={undefined} />
            </div>

            {/* Comments Section */}
            <div className="mb-8">
              <CommentsSection postId={post.id} />
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <PostCard key={relatedPost.id} post={relatedPost} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
