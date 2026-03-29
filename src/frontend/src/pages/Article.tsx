import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  Facebook,
  Linkedin,
  Share2,
  Twitter,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useGetPost } from "../hooks/useQueries";

function formatDate(ts: bigint): string {
  const ms = Number(ts);
  if (ms === 0) return "";
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const categoryColors: Record<string, string> = {
  "Criminal Law":
    "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  "Constitutional Law":
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "International Law":
    "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  "Legal Philosophy":
    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
};

export default function Article() {
  const { id } = useParams({ from: "/article/$id" });
  const postId = id ? BigInt(id) : null;
  const { data: post, isLoading, isError } = useGetPost(postId);

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = post?.title || "";
    let shareUrl = "";
    if (platform === "twitter") {
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
    } else if (platform === "linkedin") {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    } else if (platform === "facebook") {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
      return;
    }
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  if (isLoading) {
    return (
      <div className="py-16 px-4" data-ocid="article.loading_state">
        <div className="container max-w-3xl mx-auto space-y-6">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-48" />
          <div className="space-y-4 mt-8">
            {[1, 2, 3, 4].map((n) => (
              <Skeleton key={n} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="py-16 px-4 text-center" data-ocid="article.error_state">
        <h2 className="font-serif text-2xl font-bold mb-4">
          Article Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          This article could not be found or is not published.
        </p>
        <Link to="/blog" search={{ category: undefined }}>
          <Button data-ocid="article.button">Back to Blog</Button>
        </Link>
      </div>
    );
  }

  const catClass =
    categoryColors[post.category] || "bg-accent/20 text-accent-foreground";
  const paragraphs = post.content.split("\n");

  return (
    <article className="py-16 px-4">
      <div className="container max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            search={{ category: undefined }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
            data-ocid="article.link"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span
            className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${catClass}`}
          >
            {post.category}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pb-6 border-b border-border">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(post.publishedDate)}
            </span>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-serif prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-blockquote:border-accent"
        >
          {paragraphs.map((para, idx) => {
            const key = `para-${idx}`;
            return para.trim() ? <p key={key}>{para}</p> : <br key={key} />;
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-border"
        >
          <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
            <Share2 className="w-4 h-4" /> Share this article
          </h3>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare("twitter")}
              className="gap-2"
              data-ocid="article.button"
            >
              <Twitter className="w-4 h-4" /> Twitter
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare("linkedin")}
              className="gap-2"
              data-ocid="article.button"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare("facebook")}
              className="gap-2"
              data-ocid="article.button"
            >
              <Facebook className="w-4 h-4" /> Facebook
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleShare("copy")}
              data-ocid="article.button"
            >
              Copy Link
            </Button>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
