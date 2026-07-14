import { AlertTriangle } from "lucide-react";
import { useCompanyProfile } from "@/hooks/useCompanyProfile";

export function AntiFraudNotice() {
  const { data: profile } = useCompanyProfile();
  const phone = profile?.phone || "our official phone line";
  const email = profile?.email || "our official email address";

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600" />
        <div className="text-sm leading-relaxed text-foreground">
          <p className="font-semibold">Protect yourself from fraud</p>
          <p className="mt-1.5 text-muted-foreground">
            Apexsky Nigeria only accepts payment through verified company channels. Always confirm
            any payment instruction by calling{" "}
            <span className="font-medium text-foreground">{phone}</span> or emailing{" "}
            <span className="font-medium text-foreground">{email}</span> directly. Never pay money
            into a personal account or to an unauthorised representative — do not proceed with any
            payment you cannot verify with us first.
          </p>
          <p className="mt-2 text-muted-foreground">
            Suspect a fraudulent message claiming to be from Apexsky?{" "}
            <a
              href={`mailto:${email}?subject=Report%20Suspicious%20Communication`}
              className="font-medium text-foreground underline hover:text-brand"
            >
              Report it here
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
