import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, Inbox, Newspaper, CheckCircle2 } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import {
  useAdminProperties,
  useAdminInquiries,
  useAdminBlogPosts,
} from "@/lib/admin-store";
import type { PropertyStatus } from "@/lib/data";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Apexsky" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

const STATUS_LABELS: Record<PropertyStatus, string> = {
  available: "Available",
  under_construction: "Under construction",
  sold: "Sold",
  let: "Let",
  reserved: "Reserved",
};

function AdminDashboard() {
  const properties = useAdminProperties();
  const inquiries = useAdminInquiries();
  const posts = useAdminBlogPosts();

  const unread = inquiries.filter((i) => i.status === "new").length;
  const byStatus = properties.reduce<Record<string, number>>((acc, p) => {
    acc[p.status] = (acc[p.status] ?? 0) + 1;
    return acc;
  }, {});

  const stats = [
    { label: "Total Properties", value: properties.length, icon: Home, to: "/admin/properties" },
    { label: "New Inquiries", value: unread, icon: Inbox, to: "/admin/inquiries" },
    { label: "Blog Posts", value: posts.length, icon: Newspaper, to: "/admin/blog" },
    {
      label: "Available Now",
      value: properties.filter((p) => p.status === "available").length,
      icon: CheckCircle2,
      to: "/admin/properties",
    },
  ];

  return (
    <AdminLayout title="Dashboard" description="At-a-glance overview of your portfolio.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {s.label}
              </span>
              <s.icon className="size-4 text-muted-foreground" />
            </div>
            <div className="mt-3 font-display text-3xl font-semibold">{s.value}</div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold">Properties by status</h2>
          <ul className="mt-4 space-y-3">
            {(Object.keys(STATUS_LABELS) as PropertyStatus[]).map((s) => {
              const count = byStatus[s] ?? 0;
              const pct = properties.length ? (count / properties.length) * 100 : 0;
              return (
                <li key={s}>
                  <div className="flex justify-between text-sm">
                    <span>{STATUS_LABELS[s]}</span>
                    <span className="font-medium">{count}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent inquiries</h2>
            <Link to="/admin/inquiries" className="text-xs text-brand hover:underline">
              View all →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {inquiries.slice(0, 5).map((i) => (
              <li key={i.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{i.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{i.message}</div>
                </div>
                <span
                  className={
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase " +
                    (i.status === "new"
                      ? "bg-brand/10 text-brand"
                      : i.status === "contacted"
                        ? "bg-amber-500/10 text-amber-700"
                        : "bg-muted text-muted-foreground")
                  }
                >
                  {i.status}
                </span>
              </li>
            ))}
            {inquiries.length === 0 && (
              <li className="py-3 text-sm text-muted-foreground">No inquiries yet.</li>
            )}
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
}
