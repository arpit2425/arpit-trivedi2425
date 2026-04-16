"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  createProject,
  updateProject,
  deleteProject,
} from "@/lib/actions/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { PlusIcon, PencilIcon, TrashIcon, Loader2Icon } from "lucide-react";
import type { Project } from "@/lib/types/database";

interface ProjectsClientProps {
  projects: Project[];
}

const emptyForm = {
  title: "",
  description: "",
  long_description: "",
  thumbnail_url: "",
  live_url: "",
  github_url: "",
  technologies: "",
  category: "",
  metrics: "",
  is_featured: false,
  is_visible: true,
  display_order: 0,
};

export function ProjectsClient({ projects }: ProjectsClientProps) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deletingItem, setDeletingItem] = useState<Project | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(item: Project) {
    setEditing(item);
    setForm({
      title: item.title,
      description: item.description ?? "",
      long_description: item.long_description ?? "",
      thumbnail_url: item.thumbnail_url ?? "",
      live_url: item.live_url ?? "",
      github_url: item.github_url ?? "",
      technologies: item.technologies?.join(", ") ?? "",
      category: item.category ?? "",
      metrics: item.metrics ?? "",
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
      ? await updateProject(editing.id, formData)
      : await createProject(formData);

    setSaving(false);

    if (result.success) {
      toast.success(editing ? "Project updated" : "Project created");
      setDialogOpen(false);
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong");
    }
  }

  async function handleDelete() {
    if (!deletingItem) return;
    setDeleting(true);
    const result = await deleteProject(deletingItem.id);
    setDeleting(false);

    if (result.success) {
      toast.success("Project deleted");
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
          Add Project
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead>Visible</TableHead>
              <TableHead>Order</TableHead>
              <TableHead className="w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No projects yet. Add your first project to get started.
                </TableCell>
              </TableRow>
            ) : (
              projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.title}</TableCell>
                  <TableCell>
                    {project.category ? (
                      <Badge variant="secondary">{project.category}</Badge>
                    ) : (
                      <span className="text-muted-foreground">--</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {project.is_featured ? (
                      <Badge>Yes</Badge>
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {project.is_visible ? (
                      "Yes"
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </TableCell>
                  <TableCell>{project.display_order}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openEdit(project)}
                      >
                        <PencilIcon className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => {
                          setDeletingItem(project);
                          setDeleteDialogOpen(true);
                        }}
                      >
                        <TrashIcon className="size-3.5 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Project" : "Add Project"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Long Description</Label>
              <Textarea
                rows={4}
                value={form.long_description}
                onChange={(e) =>
                  setForm({ ...form, long_description: e.target.value })
                }
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Thumbnail URL</Label>
                <Input
                  type="url"
                  value={form.thumbnail_url}
                  onChange={(e) =>
                    setForm({ ...form, thumbnail_url: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Live URL</Label>
                <Input
                  type="url"
                  value={form.live_url}
                  onChange={(e) =>
                    setForm({ ...form, live_url: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>GitHub URL</Label>
                <Input
                  type="url"
                  value={form.github_url}
                  onChange={(e) =>
                    setForm({ ...form, github_url: e.target.value })
                  }
                />
              </div>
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
            <div className="space-y-2">
              <Label>Metrics</Label>
              <Input
                value={form.metrics}
                onChange={(e) =>
                  setForm({ ...form, metrics: e.target.value })
                }
                placeholder="e.g. 10k+ users, 99.9% uptime"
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
        title="Delete Project"
        description={`Are you sure you want to delete "${deletingItem?.title}"?`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
