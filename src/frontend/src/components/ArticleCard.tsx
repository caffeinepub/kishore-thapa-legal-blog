import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "motion/react";
import type { BlogPost } from "../backend.d";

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

export default function ArticleCard({
  post,
  index = 0,
}: {
  post: BlogPost;
  index?: number;
}) {
  const catClass =
    categoryColors[post.category] || "bg-accent/20 text-accent-foreground";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
      className="group bg-card rounded-lg border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col"
      data-ocid={`blog.item.${index + 1}`}
    >
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${catClass}`}
          >
            {post.category}
          </span>
        </div>
        <h3 className="font-serif text-xl font-bold text-card-foreground mb-2 leading-snug group-hover:text-accent transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1 mb-4">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(post.publishedDate)}</span>
          </div>
          <Link
            to="/article/$id"
            params={{ id: post.id.toString() }}
            className="flex items-center gap-1 text-xs font-semibold text-accent hover:gap-2 transition-all"
          >
            Read More <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
