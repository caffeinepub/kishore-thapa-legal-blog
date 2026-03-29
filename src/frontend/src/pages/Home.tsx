import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Feather, Gavel, Globe } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import ArticleCard from "../components/ArticleCard";
import { useActor } from "../hooks/useActor";
import {
  useGetFeaturedPosts,
  useGetPublishedPosts,
  useSeedPosts,
} from "../hooks/useQueries";

const categories = [
  {
    name: "Criminal Law",
    icon: Gavel,
    desc: "Exploring criminal justice, procedural law, and legal precedents.",
  },
  {
    name: "Constitutional Law",
    icon: BookOpen,
    desc: "Fundamental rights, constitutional interpretation, and governance.",
  },
  {
    name: "International Law",
    icon: Globe,
    desc: "Treaties, human rights, and cross-border legal frameworks.",
  },
  {
    name: "Legal Philosophy",
    icon: Feather,
    desc: "Jurisprudence, ethics of law, and justice theory.",
  },
];

export default function Home() {
  const { data: featured, isLoading } = useGetFeaturedPosts();
  const { data: published } = useGetPublishedPosts();
  const seedMutation = useSeedPosts();
  const { actor, isFetching } = useActor();

  useEffect(() => {
    if (!actor || isFetching) return;
    if (
      published !== undefined &&
      published.length === 0 &&
      !seedMutation.isPending &&
      !seedMutation.isSuccess
    ) {
      seedMutation.mutate();
    }
  }, [actor, isFetching, published, seedMutation]);

  const displayPosts =
    featured && featured.length > 0 ? featured : (published || []).slice(0, 6);

  return (
    <div>
      <section className="bg-primary text-primary-foreground py-24 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="container max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1.5 rounded-full text-sm font-semibold mb-6">
                <Feather className="w-4 h-4" />
                Legal Writing & Advocacy
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight mb-4">
                Kishore Thapa
              </h1>
              <p className="text-accent text-lg md:text-xl font-medium mb-6">
                Law Student | Legal Writer | Future Advocate
              </p>
              <p className="text-primary-foreground/75 text-base md:text-lg leading-relaxed max-w-lg mb-8">
                A BALLB student from Nepal exploring the intersections of law,
                justice, and society. Writing about constitutional rights,
                criminal justice, and international frameworks.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/blog"
                  search={{ category: undefined }}
                  className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
                  data-ocid="home.primary_button"
                >
                  Read My Articles <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-primary-foreground/10 transition-colors"
                  data-ocid="home.secondary_button"
                >
                  About Me
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-shrink-0"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-2xl" />
                <img
                  src="/assets/generated/kishore-headshot.dim_400x500.jpg"
                  alt="Kishore Thapa"
                  className="relative w-56 h-72 md:w-72 md:h-96 object-cover rounded-2xl border-4 border-accent/40 shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-secondary/30">
        <div className="container max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl font-bold text-center mb-10"
          >
            Areas of Focus
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  to="/blog"
                  search={{ category: cat.name }}
                  className="block bg-card rounded-lg p-6 border border-border hover:border-accent/50 hover:shadow-card transition-all group"
                  data-ocid={`home.item.${i + 1}`}
                >
                  <cat.icon className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-serif font-bold text-card-foreground mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cat.desc}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl font-bold"
            >
              Featured Articles
            </motion.h2>
            <Link
              to="/blog"
              search={{ category: undefined }}
              className="text-sm font-semibold text-accent hover:underline flex items-center gap-1"
              data-ocid="home.link"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading || seedMutation.isPending ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-card rounded-lg border border-border p-6 space-y-3"
                  data-ocid="home.loading_state"
                >
                  <Skeleton className="h-5 w-20 rounded-full" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))}
            </div>
          ) : displayPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayPosts.slice(0, 6).map((post, i) => (
                <ArticleCard key={post.id.toString()} post={post} index={i} />
              ))}
            </div>
          ) : (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="home.empty_state"
            >
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No articles yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
