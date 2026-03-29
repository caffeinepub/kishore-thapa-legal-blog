import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Moon, Scale, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { data: isAdmin } = useIsAdmin();
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-2 group"
              data-ocid="nav.link"
            >
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Scale className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-serif text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                Kishore Thapa
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? "text-accent font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ))}
              {isLoggedIn && isAdmin && (
                <Link
                  to="/admin"
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive("/admin")
                      ? "text-accent font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid="nav.link"
                >
                  Admin
                </Link>
              )}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="p-2 rounded-md hover:bg-secondary transition-colors"
                data-ocid="nav.toggle"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-accent" />
                ) : (
                  <Moon className="w-4 h-4 text-muted-foreground" />
                )}
              </button>

              {isLoggedIn ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => clear()}
                  className="hidden md:flex border-border"
                  data-ocid="nav.button"
                >
                  Logout
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => login()}
                  disabled={loginStatus === "logging-in"}
                  className="hidden md:flex bg-primary text-primary-foreground hover:opacity-90"
                  data-ocid="nav.button"
                >
                  Login
                </Button>
              )}

              <button
                type="button"
                className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                data-ocid="nav.toggle"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border bg-background"
            >
              <div className="container px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      isActive(link.to)
                        ? "bg-secondary text-accent font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </Link>
                ))}
                {isLoggedIn && isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary"
                    data-ocid="nav.link"
                  >
                    Admin
                  </Link>
                )}
                <div className="pt-2 border-t border-border mt-1">
                  {isLoggedIn ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        clear();
                        setMobileOpen(false);
                      }}
                      className="w-full"
                      data-ocid="nav.button"
                    >
                      Logout
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => {
                        login();
                        setMobileOpen(false);
                      }}
                      className="w-full bg-primary text-primary-foreground"
                      data-ocid="nav.button"
                    >
                      Login
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-primary text-primary-foreground mt-16">
        <div className="container max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Scale className="w-5 h-5 text-accent" />
                <span className="font-serif text-lg font-semibold">
                  Kishore Thapa
                </span>
              </div>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                Law Student | Legal Writer | Future Advocate
              </p>
              <p className="text-xs text-primary-foreground/50 mt-2">
                Kathmandu, Nepal
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-3 text-accent uppercase tracking-wider">
                Pages
              </h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-3 text-accent uppercase tracking-wider">
                Contact
              </h3>
              <p className="text-sm text-primary-foreground/70">
                kisorthp@gmail.com
              </p>
              <p className="text-sm text-primary-foreground/70 mt-1">
                BALLB — Nepal
              </p>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center">
            <p className="text-xs text-primary-foreground/50">
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
