import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearch } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import ArticleCard from "../components/ArticleCard";
import { useGetPublishedPosts } from "../hooks/useQueries";

const CATEGORIES = [
  "All",
  "Criminal Law",
  "Constitutional Law",
  "International Law",
  "Legal Philosophy",
];

export default function Blog() {
  const routeSearch = useSearch({ from: "/blog" }) as { category?: string };
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(
    routeSearch?.category || "All",
  );
  const { data: posts, isLoading } = useGetPublishedPosts();

  const filtered = useMemo(() => {
    if (!posts) return [];
    let result = [...posts];
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    return result.sort(
      (a, b) => Number(b.publishedDate) - Number(a.publishedDate),
    );
  }, [posts, activeCategory, search]);

  return (
    <div className="py-16 px-4">
      <div className="container max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Blog & Articles
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Explorations in law, justice, and society. Legal analysis for the
            curious mind.
          </p>
        </motion.div>

        {/* Search + Filter */}
        <div className="mb-10 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="pl-10"
              data-ocid="blog.search_input"
            />
          </div>
          <div className="overflow-x-auto pb-1">
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="flex-nowrap w-max mx-auto">
                {CATEGORIES.map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className="whitespace-nowrap"
                    data-ocid="blog.tab"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Posts Grid */}
        {isLoading ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="blog.loading_state"
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-card rounded-lg border border-border p-6 space-y-3"
              >
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <ArticleCard key={post.id.toString()} post={post} index={i} />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="blog.empty_state"
          >
            <p className="text-lg mb-2">No articles found</p>
            <p className="text-sm">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
