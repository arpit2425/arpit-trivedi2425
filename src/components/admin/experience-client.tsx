"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  createExperience,
  updateExperience,
  deleteExperience,
} from "@/lib/actions/experience";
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
import { PlusIcon, PencilIcon, TrashIcon, Loader2Icon } from "lucide-react";
import type { Experience } from "@/lib/types/database";

interface ExperienceClientProps {
  experience: Experience[];
}

const emptyForm = {
  company_name: "",
  company_url: "",
  company_logo_url: "",
  role: "",
  location: "",
  start_date: "",
  end_date: "",
  description: "",
  technologies: "",
  display_order: 0,
  is_visible: true,
};

export function ExperienceClient({ experience }: ExperienceClientProps) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [deletingItem, setDeletingItem] = useState<Experience | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(item: Experience) {
    setEditing(item);
    setForm({
      company_name: item.company_name,
      company_url: item.company_url ?? "",
      company_logo_url: item.company_logo_url ?? "",
      role: item.role,
      location: item.location ?? "",
      start_date: item.start_date,
      end_date: item.end_date ?? "",
      description: item.description ?? "",
      technologies: item.technologies?.join(", ") ?? "",
      display_order: item.display_order,
      is_visible: item.is_visible,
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
      ? await updateExperience(editing.id, formData)
      : await createExperience(formData);

    setSaving(false);

    if (result.success) {
      toast.success(editing ? "Experience updated" : "Experience created");
      setDialogOpen(false);
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong");
    }
  }

  async function handleDelete() {
    if (!deletingItem) return;
    setDeleting(true);
    const result = await deleteExperience(deletingItem.id);
    setDeleting(false);

    if (result.success) {
      toast.success("Experience deleted");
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
          Add Experience
        </Button>
      </div>

      {experience.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No experience entries yet. Add your first one to get started.
        </div>
      ) : (
        <div className="space-y-4">
          {experience.map((item) => (
            <Card key={item.id}>
              <CardHeader className="flex-row items-start justify-between">
                <div>
                  <CardTitle>
                    {item.role} at {item.company_name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {item.start_date} - {item.end_date ?? "Present"}
                    {item.location && ` | ${item.location}`}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {!item.is_visible && (
                    <Badge variant="secondary">Hidden</Badge>
                  )}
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
              {(item.description || item.technologies?.length) && (
                <CardContent>
                  {item.description && (
                    <p className="mb-2 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.technologies.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Experience" : "Add Experience"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Company Name *</Label>
                <Input
                  value={form.company_name}
                  onChange={(e) =>
                    setForm({ ...form, company_name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Role *</Label>
                <Input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Company URL</Label>
                <Input
                  type="url"
                  value={form.company_url}
                  onChange={(e) =>
                    setForm({ ...form, company_url: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Start Date *</Label>
                <Input
                  type="date"
                  value={form.start_date}
                  onChange={(e) =>
                    setForm({ ...form, start_date: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={form.end_date}
                  onChange={(e) =>
                    setForm({ ...form, end_date: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Company Logo URL</Label>
              <Input
                type="url"
                value={form.company_logo_url}
                onChange={(e) =>
                  setForm({ ...form, company_logo_url: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Technologies (comma-separated)</Label>
              <Input
                value={form.technologies}
                onChange={(e) =>
                  setForm({ ...form, technologies: e.target.value })
                }
                placeholder="React, TypeScript, Node.js"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Display Order</Label>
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
        title="Delete Experience"
        description={`Are you sure you want to delete "${deletingItem?.role} at ${deletingItem?.company_name}"?`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
