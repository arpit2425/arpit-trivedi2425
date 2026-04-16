"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  createContribution,
  updateContribution,
  deleteContribution,
} from "@/lib/actions/open-source";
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
import { PlusIcon, PencilIcon, TrashIcon, Loader2Icon, StarIcon } from "lucide-react";
import type { OpenSourceContribution } from "@/lib/types/database";

interface OpenSourceClientProps {
  contributions: OpenSourceContribution[];
}

const emptyForm = {
  project_name: "",
  project_url: "",
  description: "",
  contribution_type: "",
  stars: 0,
  language: "",
  is_visible: true,
  display_order: 0,
};

export function OpenSourceClient({ contributions }: OpenSourceClientProps) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editing, setEditing] = useState<OpenSourceContribution | null>(null);
  const [deletingItem, setDeletingItem] =
    useState<OpenSourceContribution | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(item: OpenSourceContribution) {
    setEditing(item);
    setForm({
      project_name: item.project_name,
      project_url: item.project_url ?? "",
      description: item.description ?? "",
      contribution_type: item.contribution_type ?? "",
      stars: item.stars ?? 0,
      language: item.language ?? "",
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
      ? await updateContribution(editing.id, formData)
      : await createContribution(formData);

    setSaving(false);

    if (result.success) {
      toast.success(editing ? "Contribution updated" : "Contribution created");
      setDialogOpen(false);
      router.refresh();
    } else {
      toast.error(result.error ?? "Something went wrong");
    }
  }

  async function handleDelete() {
    if (!deletingItem) return;
    setDeleting(true);
    const result = await deleteContribution(deletingItem.id);
    setDeleting(false);

    if (result.success) {
      toast.success("Contribution deleted");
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
          Add Contribution
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Language</TableHead>
              <TableHead>Stars</TableHead>
              <TableHead>Visible</TableHead>
              <TableHead className="w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contributions.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-muted-foreground"
                >
                  No contributions yet. Add your first one to get started.
                </TableCell>
              </TableRow>
            ) : (
              contributions.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    {item.project_name}
                  </TableCell>
                  <TableCell>
                    {item.contribution_type ? (
                      <Badge variant="secondary">
                        {item.contribution_type}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">--</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {item.language ? (
                      <Badge variant="outline">{item.language}</Badge>
                    ) : (
                      <span className="text-muted-foreground">--</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {item.stars != null ? (
                      <span className="flex items-center gap-1">
                        <StarIcon className="size-3 fill-yellow-400 text-yellow-400" />
                        {item.stars}
                      </span>
                    ) : (
                      "--"
                    )}
                  </TableCell>
                  <TableCell>
                    {item.is_visible ? (
                      "Yes"
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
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
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Contribution" : "Add Contribution"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="space-y-2">
              <Label>Project Name *</Label>
              <Input
                value={form.project_name}
                onChange={(e) =>
                  setForm({ ...form, project_name: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Project URL</Label>
              <Input
                type="url"
                value={form.project_url}
                onChange={(e) =>
                  setForm({ ...form, project_url: e.target.value })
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Contribution Type</Label>
                <Input
                  value={form.contribution_type}
                  onChange={(e) =>
                    setForm({ ...form, contribution_type: e.target.value })
                  }
                  placeholder="e.g. Maintainer, PR, Feature"
                />
              </div>
              <div className="space-y-2">
                <Label>Language</Label>
                <Input
                  value={form.language}
                  onChange={(e) =>
                    setForm({ ...form, language: e.target.value })
                  }
                  placeholder="e.g. TypeScript"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Stars</Label>
                <Input
                  type="number"
                  min={0}
                  value={form.stars}
                  onChange={(e) =>
                    setForm({ ...form, stars: Number(e.target.value) })
                  }
                />
              </div>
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
        title="Delete Contribution"
        description={`Are you sure you want to delete "${deletingItem?.project_name}"?`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
