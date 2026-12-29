import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { useDeleteInquiry, useInquiriesList, useUpdateInquiryStatus } from "@/hooks/useInquiries";
import type { InquiryStatus } from "@/lib/data";

export const Route = createFileRoute("/admin/inquiries")({
  head: () => ({
    meta: [
      { title: "Inquiries — Apexsky Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: InquiriesAdmin,
});

const STATUSES: (InquiryStatus | "all")[] = ["all", "new", "contacted", "closed"];

function InquiriesAdmin() {
  const { data: inquiries, isLoading } = useInquiriesList();
  const updateStatus = useUpdateInquiryStatus();
  const deleteInquiry = useDeleteInquiry();
  const [filter, setFilter] = useState<InquiryStatus | "all">("all");

  const visible = useMemo(() => {
    const all = inquiries ?? [];
    return filter === "all" ? all : all.filter((i) => i.status === filter);
  }, [inquiries, filter]);

  return (
    <AdminLayout title="Inquiries" description="Track and respond to leads.">
      <div className="mb-4 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={
              "rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition " +
              (filter === s
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background hover:border-foreground")
            }
          >
            {s}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid h-40 place-items-center text-muted-foreground">
          <Loader2 className="size-5 animate-spin" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Contact</th>
                  <th className="px-4 py-3 text-left">Message</th>
                  <th className="px-4 py-3 text-left">Property</th>
                  <th className="px-4 py-3 text-left">Source</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visible.map((i) => (
                  <tr key={i.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{i.name}</td>
                    <td className="px-4 py-3">
                      <div className="text-xs">{i.email}</div>
                      <div className="text-xs text-muted-foreground">{i.phone}</div>
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs text-muted-foreground">
                      {i.source === "contact_form" &&
                        (i as any).service_requested &&
                        (i as any).service_requested !== "General Inquiry" && (
                          <div className="mb-1 font-medium text-foreground">
                            {(i as any).service_requested}
                          </div>
                        )}
                      {i.source === "inspection" && (i as any).preferred_date && (
                        <div className="mb-1 font-medium text-foreground">
                          {new Date((i as any).preferred_date).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          })}{" "}
                          at {(i as any).preferred_time} · {(i as any).attendees} attendee(s)
                        </div>
                      )}
                      {i.source === "complaint" && (i as any).complaint_category && (
                        <div className="mb-1 font-medium text-foreground">
                          {(i as any).complaint_category}
                        </div>
                      )}
                      {i.source === "engineering_consultation" && (i as any).service_requested && (
                        <div className="mb-1 font-medium text-foreground">
                          {(i as any).service_requested} · {(i as any).project_location}
                          {(i as any).file_url && (
                            <>
                              {" "}
                              ·{" "}
                              <a
                                href={(i as any).file_url}
                                target="_blank"
                                rel="noreferrer"
                                className="underline hover:text-brand"
                              >
                                View brief
                              </a>
                            </>
                          )}
                        </div>
                      )}
                      {i.source === "equipment_quote" && (i as any).service_requested && (
                        <div className="mb-1 font-medium text-foreground">
                          {(i as any).service_requested} · {(i as any).project_location} ·{" "}
                          {(i as any).timeline} ·{" "}
                          {(i as any).operator_required ? "Operator required" : "No operator"}
                          {(i as any).file_url && (
                            <>
                              {" "}
                              ·{" "}
                              <a
                                href={(i as any).file_url}
                                target="_blank"
                                rel="noreferrer"
                                className="underline hover:text-brand"
                              >
                                View document
                              </a>
                            </>
                          )}
                        </div>
                      )}
                      {i.source === "logistics_quote" && (i as any).origin && (
                        <div className="mb-1 font-medium text-foreground">
                          {(i as any).service_requested ? `${(i as any).service_requested} · ` : ""}
                          {(i as any).origin} → {(i as any).destination} ·{" "}
                          {(i as any).cargo_weight}
                          {(i as any).cargo_dimensions ? ` (${(i as any).cargo_dimensions})` : ""}
                          {" · "}
                          {(i as any).timeline}
                          {(i as any).file_url && (
                            <>
                              {" "}
                              ·{" "}
                              <a
                                href={(i as any).file_url}
                                target="_blank"
                                rel="noreferrer"
                                className="underline hover:text-brand"
                              >
                                View document
                              </a>
                            </>
                          )}
                        </div>
                      )}
                      <span className="line-clamp-2">{i.message}</span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {(i as any).properties?.title ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-xs capitalize">
                      {i.source.replace(/_/g, " ")}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-muted-foreground">
                      {new Date(i.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={i.status}
                        onChange={(e) =>
                          updateStatus.mutate(
                            { id: i.id, status: e.target.value },
                            {
                              onSuccess: () => toast.success("Status updated."),
                              onError: () => toast.error("Failed to update status."),
                            },
                          )
                        }
                        className="h-8 rounded-md border border-input bg-background px-2 text-xs capitalize"
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => {
                          if (confirm("Delete this inquiry?")) {
                            deleteInquiry.mutate(i.id, {
                              onSuccess: () => toast.success("Inquiry deleted."),
                              onError: () => toast.error("Failed to delete."),
                            });
                          }
                        }}
                        className="rounded-md p-2 text-destructive hover:bg-destructive/10"
                        aria-label="Delete"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-muted-foreground">
                      No inquiries in this view.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
