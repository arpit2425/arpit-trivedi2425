import { getMessages } from "@/lib/queries/messages";
import { MessagesClient } from "@/components/admin/messages-client";

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Messages</h2>
        <p className="text-muted-foreground">
          Contact messages from your portfolio visitors.
        </p>
      </div>

      <MessagesClient messages={messages} />
    </div>
  );
}
