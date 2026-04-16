"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { markMessageAsRead, deleteMessage } from "@/lib/actions/messages";
import { Button } from "@/components/ui/button";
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
import {
  MailIcon,
  MailOpenIcon,
  TrashIcon,
  EyeIcon,
} from "lucide-react";
import type { ContactMessage } from "@/lib/types/database";

interface MessagesClientProps {
  messages: ContactMessage[];
}

export function MessagesClient({ messages }: MessagesClientProps) {
  const router = useRouter();
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);
  const [deletingMessage, setDeletingMessage] =
    useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handleView(message: ContactMessage) {
    setSelectedMessage(message);
    setViewDialogOpen(true);

    if (!message.is_read) {
      await markMessageAsRead(message.id);
      router.refresh();
    }
  }

  async function handleMarkAsRead(message: ContactMessage) {
    const result = await markMessageAsRead(message.id);
    if (result.success) {
      toast.success("Marked as read");
      router.refresh();
    } else {
      toast.error(result.error ?? "Failed to mark as read");
    }
  }

  async function handleDelete() {
    if (!deletingMessage) return;
    setDeleting(true);
    const result = await deleteMessage(deletingMessage.id);
    setDeleting(false);

    if (result.success) {
      toast.success("Message deleted");
      setDeleteDialogOpen(false);
      router.refresh();
    } else {
      toast.error(result.error ?? "Failed to delete");
    }
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <>
      {unreadCount > 0 && (
        <div className="flex items-center gap-2">
          <Badge>{unreadCount} unread</Badge>
        </div>
      )}

      {messages.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No messages yet. Messages from your contact form will appear here.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <Card
              key={message.id}
              className={
                !message.is_read ? "border-primary/30 bg-primary/5" : ""
              }
            >
              <CardHeader className="flex-row items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {message.is_read ? (
                      <MailOpenIcon className="size-4 text-muted-foreground" />
                    ) : (
                      <MailIcon className="size-4 text-primary" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {message.name}
                      {!message.is_read && (
                        <Badge variant="default" className="text-[10px]">
                          New
                        </Badge>
                      )}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {message.email}
                      {message.subject && ` - ${message.subject}`}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {new Date(message.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleView(message)}
                    title="View message"
                  >
                    <EyeIcon className="size-3.5" />
                  </Button>
                  {!message.is_read && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleMarkAsRead(message)}
                      title="Mark as read"
                    >
                      <MailOpenIcon className="size-3.5" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => {
                      setDeletingMessage(message);
                      setDeleteDialogOpen(true);
                    }}
                    title="Delete message"
                  >
                    <TrashIcon className="size-3.5 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {message.message}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              Message from {selectedMessage?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedMessage && (
            <div className="space-y-3">
              <div className="grid gap-1 text-sm">
                <p>
                  <span className="font-medium">From:</span>{" "}
                  {selectedMessage.name} ({selectedMessage.email})
                </p>
                {selectedMessage.subject && (
                  <p>
                    <span className="font-medium">Subject:</span>{" "}
                    {selectedMessage.subject}
                  </p>
                )}
                <p>
                  <span className="font-medium">Date:</span>{" "}
                  {new Date(selectedMessage.created_at).toLocaleString()}
                </p>
              </div>
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="whitespace-pre-wrap text-sm">
                  {selectedMessage.message}
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
              Close
            </Button>
            <a
              href={`mailto:${selectedMessage?.email}`}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-2.5 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
            >
              Reply
            </a>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Message"
        description={`Are you sure you want to delete the message from "${deletingMessage?.name}"?`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </>
  );
}
