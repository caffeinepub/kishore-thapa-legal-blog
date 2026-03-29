import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Eye, EyeOff, Loader2, Plus, Trash2, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { BlogPost } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useCreatePost,
  useDeletePost,
  useGetAllPosts,
  useIsAdmin,
  useUpdatePost,
} from "../hooks/useQueries";

const CATEGORIES = [
  "Criminal Law",
  "Constitutional Law",
  "International Law",
  "Legal Philosophy",
];

const emptyForm = (): Omit<BlogPost, "id"> => ({
  title: "",
  excerpt: "",
  content: "",
  category: "Criminal Law",
  author: "Kishore Thapa",
  published: false,
  featured: false,
  publishedDate: BigInt(0),
});

export default function Admin() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: posts, isLoading } = useGetAllPosts();
  const createMutation = useCreatePost();
  const updateMutation = useUpdatePost();
  const deleteMutation = useDeletePost();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editPost, setEditPost] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<Omit<BlogPost, "id">>(emptyForm());
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const openCreate = () => {
    setEditPost(null);
    setForm(emptyForm());
    setDialogOpen(true);
  };

  const openEdit = (post: BlogPost) => {
    setEditPost(post);
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      author: post.author,
      published: post.published,
      featured: post.featured,
      publishedDate: post.publishedDate,
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required");
      return;
    }
    try {
      const postData: BlogPost = {
        ...form,
        id: editPost?.id ?? BigInt(0),
        publishedDate:
          form.published && form.publishedDate === BigInt(0)
            ? BigInt(Date.now())
            : form.publishedDate,
      };
      if (editPost) {
        await updateMutation.mutateAsync({ id: editPost.id, post: postData });
        toast.success("Post updated successfully!");
      } else {
        await createMutation.mutateAsync(postData);
        toast.success("Post created successfully!");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save post.");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success("Post deleted.");
    } catch {
      toast.error("Failed to delete post.");
    } finally {
      setDeleteId(null);
    }
  };

  if (!identity) {
    return (
      <div className="py-24 px-4 text-center">
        <h2 className="font-serif text-3xl font-bold mb-4">Admin Panel</h2>
        <p className="text-muted-foreground mb-6">
          Please log in to access the admin panel.
        </p>
        <Button
          onClick={() => login()}
          disabled={loginStatus === "logging-in"}
          className="bg-primary text-primary-foreground gap-2"
          data-ocid="admin.primary_button"
        >
          {loginStatus === "logging-in" ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : null}
          Login with Internet Identity
        </Button>
      </div>
    );
  }

  if (adminLoading) {
    return (
      <div className="py-24 px-4 text-center" data-ocid="admin.loading_state">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-muted-foreground" />
        <p className="text-muted-foreground mt-4">Verifying permissions...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="py-24 px-4 text-center" data-ocid="admin.error_state">
        <h2 className="font-serif text-3xl font-bold mb-4">Access Denied</h2>
        <p className="text-muted-foreground">
          You do not have admin privileges.
        </p>
      </div>
    );
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="py-16 px-4">
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h1 className="font-serif text-3xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground mt-1 text-sm">
              Manage your blog posts
            </p>
          </div>
          <Button
            onClick={openCreate}
            className="bg-primary text-primary-foreground gap-2"
            data-ocid="admin.open_modal_button"
          >
            <Plus className="w-4 h-4" /> New Post
          </Button>
        </motion.div>

        {isLoading ? (
          <div className="text-center py-16" data-ocid="admin.loading_state">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-muted-foreground" />
          </div>
        ) : !posts || posts.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="admin.empty_state"
          >
            <p>No posts yet. Create your first post!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((post, i) => (
              <motion.div
                key={post.id.toString()}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-lg border border-border p-5 flex items-start gap-4"
                data-ocid={`admin.item.${i + 1}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-card-foreground truncate">
                      {post.title}
                    </h3>
                    {post.published ? (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 flex-shrink-0">
                        <Eye className="w-3 h-3 mr-1" /> Published
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="flex-shrink-0">
                        <EyeOff className="w-3 h-3 mr-1" /> Draft
                      </Badge>
                    )}
                    {post.featured && (
                      <Badge className="bg-accent/20 text-accent-foreground flex-shrink-0">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {post.category}
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(post)}
                    className="gap-1.5"
                    data-ocid={`admin.edit_button.${i + 1}`}
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteId(post.id)}
                    className="gap-1.5"
                    data-ocid={`admin.delete_button.${i + 1}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Create/Edit Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent
            className="max-w-2xl max-h-[90vh] overflow-y-auto"
            data-ocid="admin.dialog"
          >
            <DialogHeader>
              <DialogTitle className="font-serif text-xl">
                {editPost ? "Edit Post" : "Create New Post"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label htmlFor="post-title">Title *</Label>
                <Input
                  id="post-title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Article title"
                  data-ocid="admin.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="post-excerpt">Excerpt</Label>
                <Textarea
                  id="post-excerpt"
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm({ ...form, excerpt: e.target.value })
                  }
                  placeholder="Short description..."
                  data-ocid="admin.textarea"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="post-category">Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm({ ...form, category: v })}
                >
                  <SelectTrigger data-ocid="admin.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="post-author">Author</Label>
                <Input
                  id="post-author"
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  data-ocid="admin.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="post-content">Content *</Label>
                <Textarea
                  id="post-content"
                  rows={10}
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  placeholder="Write your article content here..."
                  data-ocid="admin.textarea"
                />
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    id="post-published"
                    checked={form.published}
                    onCheckedChange={(v) => setForm({ ...form, published: v })}
                    data-ocid="admin.switch"
                  />
                  <Label htmlFor="post-published">Published</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="post-featured"
                    checked={form.featured}
                    onCheckedChange={(v) => setForm({ ...form, featured: v })}
                    data-ocid="admin.switch"
                  />
                  <Label htmlFor="post-featured">Featured</Label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
                data-ocid="admin.cancel_button"
              >
                <X className="w-4 h-4 mr-1" /> Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-primary text-primary-foreground"
                data-ocid="admin.save_button"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-1" />
                ) : null}
                {editPost ? "Save Changes" : "Create Post"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete confirmation */}
        <AlertDialog
          open={!!deleteId}
          onOpenChange={(open) => !open && setDeleteId(null)}
        >
          <AlertDialogContent data-ocid="admin.dialog">
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Post?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. The post will be permanently
                deleted.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel data-ocid="admin.cancel_button">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground"
                data-ocid="admin.confirm_button"
              >
                {deleteMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-1" />
                ) : null}
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
