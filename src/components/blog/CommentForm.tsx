import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  message: z.string().trim().min(3, "Please write a comment").max(2000),
});

export function CommentForm({
  postSlug,
  postTitle,
  onPosted,
}: {
  postSlug: string;
  postTitle: string;
  onPosted?: () => void;
}) {
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setPending(true);
    try {
      const { error } = await supabase.from("blog_comments").insert({
        post_slug: postSlug,
        post_title: postTitle,
        ...parsed.data,
      });
      if (error) throw error;
      toast.success("Comment posted — thanks for reading.");
      form.reset();
      onPosted?.();
    } catch (err) {
      console.error(err);
      toast.error("Could not post your comment. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <Field label="Name" name="name" placeholder="Your full name" />
      <Field label="Email Address" name="email" type="email" placeholder="you@email.com" />
      <div className="grid gap-2">
        <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={2000}
          className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
        />
      </div>
      <div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-2.5 text-sm font-medium transition hover:bg-foreground hover:text-background disabled:opacity-60"
        >
          {pending ? "Submitting…" : "Submit"}
          <span className="grid size-6 place-items-center rounded-full border border-current">
            <ArrowUpRight className="size-3" />
          </span>
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={name} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
      />
    </div>
  );
}
