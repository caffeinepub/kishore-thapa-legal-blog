import {
  BookOpen,
  FileText,
  Globe,
  Lightbulb,
  Mail,
  MapPin,
  Scale,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  {
    icon: FileText,
    label: "Legal Articles & Blogs",
    desc: "In-depth articles and opinion pieces on current legal issues, statutes, and judicial developments in Nepal.",
  },
  {
    icon: Lightbulb,
    label: "Law in Simple Language",
    desc: "Complex legal concepts explained in clear, plain language so anyone can understand their rights and the legal system.",
  },
  {
    icon: Scale,
    label: "Constitutional & Public Law",
    desc: "Analysis of fundamental rights, state powers, and the constitutional framework that governs Nepal.",
  },
  {
    icon: BookOpen,
    label: "Customary Law in Nepal",
    desc: "Coverage of Nepal's rich tradition of customary and community-based legal practices alongside statutory law.",
  },
  {
    icon: Globe,
    label: "Current Legal Issues",
    desc: "Timely commentary and analysis on emerging legal debates, court decisions, and legislative changes.",
  },
  {
    icon: Users,
    label: "For Students & Researchers",
    desc: "A reliable resource for law students, academic researchers, and citizens seeking credible legal information.",
  },
];

export default function About() {
  return (
    <div className="py-16 px-4">
      <div className="container max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 bg-accent/10 rounded-full mb-5">
            <Scale className="w-7 h-7 text-accent" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-5">
            About Us
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            <strong className="text-foreground">Today Time</strong> is a legal
            content platform based in Surkhet, Karnali Province, Nepal,
            committed to making the law accessible, understandable, and relevant
            to everyone.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-card border border-border rounded-xl p-8 mb-12"
        >
          <h2 className="font-serif text-2xl font-bold mb-4">Who We Are</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Established on{" "}
              <strong className="text-foreground">March 29, 2026</strong>, Today
              Time is a dedicated legal content website serving the people of
              Nepal and the wider Nepali-speaking community. We are based in{" "}
              <strong className="text-foreground">
                Surkhet District, Karnali Province
              </strong>{" "}
              — the capital of Karnali — and our work reflects a commitment to
              bringing quality legal knowledge to every region of the country,
              not only the urban centers.
            </p>
            <p>
              We publish well-researched legal articles, informative blogs, and
              plain-language explanations of Nepal's laws and legal
              institutions. Our content is designed to bridge the gap between
              the legal profession and the general public — making law a tool
              for empowerment, not confusion.
            </p>
          </div>
        </motion.div>

        {/* Key Highlights */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-serif text-3xl font-bold mb-2">What We Cover</h2>
          <p className="text-muted-foreground mb-8">
            Our content spans a broad range of legal topics relevant to Nepal's
            legal system and its people.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
                className="bg-card rounded-lg border border-border p-5 flex gap-4"
              >
                <item.icon className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-card-foreground mb-1">
                    {item.label}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-secondary/50 border border-border rounded-xl p-6 mb-12 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
        >
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">Location</p>
              <p className="text-sm text-muted-foreground">
                Surkhet District, Karnali Province, Nepal
              </p>
            </div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-border" />
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">Email</p>
              <a
                href="mailto:timetoday540@gmail.com"
                className="text-sm text-accent hover:underline"
              >
                timetoday540@gmail.com
              </a>
            </div>
          </div>
        </motion.div>

        {/* Mission / Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-l-4 border-accent bg-accent/5 rounded-r-xl px-8 py-6"
        >
          <h2 className="font-serif text-2xl font-bold mb-3">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            At Today Time, our mission is to create a trustworthy and accessible
            legal knowledge hub for Nepal — one that serves students,
            researchers, professionals, and ordinary citizens alike. We believe
            that an informed public is the foundation of a just society, and
            that understanding the law is a right, not a privilege. Through
            consistent, accurate, and inclusive legal content, we strive to
            contribute to a legally literate Nepal.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
