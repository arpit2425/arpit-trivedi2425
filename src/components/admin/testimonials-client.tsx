"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "@/lib/actions/testimonials";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { PlusIcon, PencilIcon, TrashIcon, Loader2Icon, StarIcon } from "lucide-react";
import type { Testimonial } from "@/lib/types/database";

interface TestimonialsClientProps {
  testimonials: Testimonial[];
}

const emptyForm = {
  author_name: "",
  author_role: "",
  author_company: "",
  author_avatar_url: "",
  author_linkedin_url: "",
  content: "",
  rating: 5,
  is_featured: false,
  is_visible: true,
  display_order: 0,
};

export function TestimonialsClient({ testimonials }: TestimonialsClientProps) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [deletingItem, setDeletingItem] = useState<Testimonial | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(item: Testimonial) {
    setEditing(item);
    setForm({
      author_name: item.author_name,
      author_role: item.author_role ?? "",
      author_company: item.author_company ?? "",
      author_avatar_url: item.author_avatar_url ?? "",
      author_linkedin_url: item.author_linkedin_url ?? "",
      content: item.content,
      rating: item.rating ?? 5,
      is_featured: item.is_featured,
      is_visible: item.is_visible,
      display_order: item.display_order,
    });
    setDialogOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const result = editing
      ? await updateTestimonial(editing.id, formData)
      : await createTestimonial(formData);

    setSaving(false);

    if (result.success) {
      toast.success(editing ? "Testimonial updated" : "Testimonial created");
      setDialogOpen(false);
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong");
    }
  }

  async function handleDelete() {
    if (!deletingItem) return;
    setDeleting(true);
    const result = await deleteTestimonial(deletingItem.id);
    setDeleting(false);

    if (result.success) {
      toast.success("Testimonial deleted");
      setDeleteDialogOpen(false);
      router.refresh();
    } else {
      toast.error(result.error ?? "Failed to delete");
    }
  }

  return (
    <>
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <PlusIcon className="size-4" />
          Add Testimonial
        </Button>
      </div>

      {testimonials.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No testimonials yet. Add your first one to get started.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {testimonials.map((item) => (
            <Card key={item.id}>
              <CardHeader className="flex-row items-start justify-between">
                <div>
                  <CardTitle>{item.author_name}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {[item.author_role, item.author_company]
                      .filter(Boolean)
                      .join(" at ")}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {!item.is_visible && (
                    <Badge variant="secondary">Hidden</Badge>
                  )}
                  {item.is_featured && <Badge>Featured</Badge>}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => openEdit(item)}
                  >
                    <PencilIcon className="size-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => {
                      setDeletingItem(item);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <TrashIcon className="size-3.5 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {item.rating && (
                  <div className="mb-2 flex gap-0.5">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <StarIcon
                        key={i}
                        className="size-3.5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                )}
                <p className="text-sm text-muted-foreground line-clamp-3">
                  &ldquo;{item.content}&rdquo;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Testimonial" : "Add Testimonial"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Author Name *</Label>
                <Input
                  value={form.author_name}
                  onChange={(e) =>
                    setForm({ ...form, author_name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Input
                  value={form.author_role}
                  onChange={(e) =>
                    setForm({ ...form, author_role: e.target.value })
                  }
                  placeholder="e.g. Engineering Manager"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Company</Label>
                <Input
                  value={form.author_company}
                  onChange={(e) =>
                    setForm({ ...form, author_company: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Rating (1-5)</Label>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={form.rating}
                  onChange={(e) =>
                    setForm({ ...form, rating: Number(e.target.value) })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Avatar URL</Label>
              <Input
                type="url"
                value={form.author_avatar_url}
                onChange={(e) =>
                  setForm({ ...form, author_avatar_url: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>LinkedIn URL</Label>
              <Input
                type="url"
                value={form.author_linkedin_url}
                onChange={(e) =>
                  setForm({ ...form, author_linkedin_url: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Content *</Label>
              <Textarea
                rows={4}
                value={form.content}
                onChange={(e) =>
                  setForm({ ...form, content: e.target.value })
                }
                placeholder="What they said about you..."
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Order</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.display_order}
                  onChange={(e) =>
                    setForm({ ...form, display_order: Number(e.target.value) })
                  }
                />
              </div>
              <div className="flex items-center gap-3 self-end pb-1">
                <Switch
                  checked={form.is_featured}
                  onCheckedChange={(checked: boolean) =>
                    setForm({ ...form, is_featured: checked })
                  }
                />
                <Label>Featured</Label>
              </div>
              <div className="flex items-center gap-3 self-end pb-1">
                <Switch
                  checked={form.is_visible}
                  onCheckedChange={(checked: boolean) =>
                    setForm({ ...form, is_visible: checked })
                  }
                />
                <Label>Visible</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? (
                <>
                  <Loader2Icon className="size-4 animate-spin" />
                  Saving...
                </>
              ) : editing ? (
                "Update"
              ) : (
                "Create"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Testimonial"
        description={`Are you sure you want to delete the testimonial from "${deletingItem?.author_name}"?`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
