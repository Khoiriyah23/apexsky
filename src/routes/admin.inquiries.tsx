import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import {
  deleteInquiry,
  setInquiryStatus,
  useAdminInquiries,
  useAdminProperties,
} from "@/lib/admin-store";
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
  const inquiries = useAdminInquiries();
  const properties = useAdminProperties();
  const [filter, setFilter] = useState<InquiryStatus | "all">("all");

  const propertyLookup = useMemo(
    () => Object.fromEntries(properties.map((p) => [p.id, p.title])),
    [properties],
  );

  const visible = filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter);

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
                    <span className="line-clamp-2">{i.message}</span>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {propertyLookup[i.property_id] ?? "—"}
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
                        setInquiryStatus(i.id, e.target.value as InquiryStatus)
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
                          deleteInquiry(i.id);
                          toast.success("Inquiry deleted.");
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
    </AdminLayout>
  );
}
