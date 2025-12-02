import React from "react";
import { Descendant } from "slate";
import { messages, users } from "../data";
import { SlateEditor, initialSlateValue } from "../components/SlateEditor";

export const MessagesPage: React.FC = () => {
  const [editorValue, setEditorValue] = React.useState<Descendant[]>(() => {
    // Ensure we always have a valid initial value
    return initialSlateValue || [
      {
        type: "paragraph",
        children: [{ text: "" }],
      },
    ];
  });
  
  // Debug: Log data to verify it's loaded
  React.useEffect(() => {
    console.log("MessagesPage - messages data:", messages);
    console.log("MessagesPage - messages count:", messages?.length);
    console.log("MessagesPage - users data:", users);
  }, []);

  // Ensure we have data
  const messagesList = messages || [];
  const usersList = users || [];

  return (
    <div className="space-y-6 p-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-brand-DEFAULT">Messaging & Notifications</h1>
          <p className="text-xs text-brand-green max-w-xl">
            Integrated messaging between clients and professionals for negotiating terms, sharing
            files, and coordinating deliverables.
          </p>
          <p className="text-xs text-emerald-700 mt-1 font-semibold">
            Total Messages: {messagesList.length} | Total Users: {usersList.length}
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-green px-3 py-1.5 text-xs font-medium text-white shadow-sm">
          New Conversation (Mock)
        </button>
      </header>

      <section className="grid gap-4 md:grid-cols-[1.4fr,1.3fr]">
        <div className="rounded-xl border border-sky-200 bg-white p-4 flex flex-col shadow-sm">
          <div className="text-xs font-semibold text-brand-DEFAULT mb-2">
            Recent Conversation (Client ↔ Professional)
            {messagesList.length > 0 && ` (${messagesList.length} messages)`}
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto max-h-72 pr-1">
            {messagesList.length > 0 ? (
              messagesList.map((msg) => {
                const from = usersList.find((u) => u.id === msg.fromUserId);
                const to = usersList.find((u) => u.id === msg.toUserId);
                const isClient = from?.role === "client";

              return (
                <div
                  key={msg.id}
                  className={`flex ${isClient ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-xs rounded-lg px-3 py-2 text-xs shadow-sm ${
                      isClient
                        ? "bg-brand-soft border border-sky-200 text-brand-green"
                        : "bg-brand-DEFAULT text-white"
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold">
                        {from?.name}{" "}
                        <span className="font-normal text-[10px] opacity-75">
                          → {to?.name}
                        </span>
                      </span>
                      <span className="text-[9px] opacity-80">
                        {new Date(msg.createdAt).toLocaleTimeString("en-TZ", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-[11px] leading-snug">{msg.content}</p>
                  </div>
                </div>
              );
            })
            ) : (
              <div className="py-6 text-center text-emerald-900 text-sm">
                No messages yet. Start a conversation to begin messaging.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">
              Compose Message (Rich Text)
            </h2>
            <p className="text-xs text-brand-green mb-2">
              In a full system, this editor would support attachments, templates, and system
              notifications.
            </p>
            <SlateEditor
              value={editorValue}
              onChange={setEditorValue}
              placeholder="Write a message to clarify project requirements, share sketches, or negotiate milestones..."
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <button className="inline-flex items-center justify-center rounded-lg bg-brand-green px-3 py-1.5 text-xs font-medium text-white">
                Send Message (Mock)
              </button>
              <span className="text-[11px] text-brand-green/80">
                Notifications would be triggered for the recipient.
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-sky-200 bg-brand-soft p-3">
            <div className="text-[11px] font-semibold text-brand-DEFAULT mb-1">
              This page covers:
            </div>
            <ul className="list-disc pl-4 text-[11px] text-brand-green space-y-1">
              <li>Integrated messaging between marketplace users.</li>
              <li>Support for detailed, rich conversations using Slate.</li>
              <li>Notifications on new messages and job updates (conceptual).</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};


