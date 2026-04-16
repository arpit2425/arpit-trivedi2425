"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createSkill, updateSkill, deleteSkill } from "@/lib/actions/skills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import type { Skill } from "@/lib/types/database";

interface SkillsClientProps {
  skills: Skill[];
}

const emptySkill = {
  name: "",
  category: "",
  icon_name: "",
  proficiency: 50,
  display_order: 0,
  is_featured: false,
};

export function SkillsClient({ skills }: SkillsClientProps) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [deletingSkill, setDeletingSkill] = useState<Skill | null>(null);
  const [form, setForm] = useState(emptySkill);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function openCreate() {
    setEditingSkill(null);
    setForm(emptySkill);
    setDialogOpen(true);
  }

  function openEdit(skill: Skill) {
    setEditingSkill(skill);
    setForm({
      name: skill.name,
      category: skill.category,
      icon_name: skill.icon_name ?? "",
      proficiency: skill.proficiency ?? 50,
      display_order: skill.display_order,
      is_featured: skill.is_featured,
    });
    setDialogOpen(true);
  }

  function openDelete(skill: Skill) {
    setDeletingSkill(skill);
    setDeleteDialogOpen(true);
  }

  async function handleSave() {
    setSaving(true);
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("category", form.category);
    formData.append("icon_name", form.icon_name);
    formData.append("proficiency", String(form.proficiency));
    formData.append("display_order", String(form.display_order));
    formData.append("is_featured", String(form.is_featured));

    const result = editingSkill
      ? await updateSkill(editingSkill.id, formData)
      : await createSkill(formData);

    setSaving(false);

    if (result.success) {
      toast.success(editingSkill ? "Skill updated" : "Skill created");
      setDialogOpen(false);
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong");
    }
  }

  async function handleDelete() {
    if (!deletingSkill) return;
    setDeleting(true);
    const result = await deleteSkill(deletingSkill.id);
    setDeleting(false);

    if (result.success) {
      toast.success("Skill deleted");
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
          Add Skill
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Proficiency</TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead className="w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {skills.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No skills yet. Add your first skill to get started.
                </TableCell>
              </TableRow>
            ) : (
              skills.map((skill) => (
                <TableRow key={skill.id}>
                  <TableCell className="font-medium">{skill.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{skill.category}</Badge>
                  </TableCell>
                  <TableCell>{skill.proficiency ?? "N/A"}%</TableCell>
                  <TableCell>{skill.display_order}</TableCell>
                  <TableCell>
                    {skill.is_featured ? (
                      <Badge variant="default">Yes</Badge>
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openEdit(skill)}
                      >
                        <PencilIcon className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openDelete(skill)}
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
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingSkill ? "Edit Skill" : "Add Skill"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-2">
              <Label>Name *</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. TypeScript"
              />
            </div>
            <div className="space-y-2">
              <Label>Category *</Label>
              <Input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="e.g. Frontend, Backend, DevOps"
              />
            </div>
            <div className="space-y-2">
              <Label>Icon Name</Label>
              <Input
                value={form.icon_name}
                onChange={(e) => setForm({ ...form, icon_name: e.target.value })}
                placeholder="e.g. SiTypescript"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Proficiency (%)</Label>
                <Input
                  type="number"
                  min={1}
                  max={100}
                  value={form.proficiency}
                  onChange={(e) =>
                    setForm({ ...form, proficiency: Number(e.target.value) })
                  }
                />
              </div>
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
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.is_featured}
                onCheckedChange={(checked: boolean) =>
                  setForm({ ...form, is_featured: checked })
                }
              />
              <Label>Featured</Label>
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
              ) : editingSkill ? (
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
        title="Delete Skill"
        description={`Are you sure you want to delete "${deletingSkill?.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
