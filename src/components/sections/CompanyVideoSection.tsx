import { useCompanyProfile } from "@/hooks/useCompanyProfile";
import { YouTubeEmbed } from "@/components/shared/YouTubeEmbed";
import { Reveal } from "@/components/motion/Reveal";

export function CompanyVideoSection() {
  const { data: profile } = useCompanyProfile();

  if (!profile?.video_url) return null;

  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-medium text-brand uppercase tracking-widest">
            Meet Apexsky
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            See what we do, in two minutes
          </h2>
        </Reveal>
        <Reveal className="mx-auto max-w-4xl">
          <YouTubeEmbed url={profile.video_url} title="Apexsky Nigeria — company overview" />
        </Reveal>
      </div>
    </section>
  );
}
