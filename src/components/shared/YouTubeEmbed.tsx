function extractYouTubeId(url: string): string | null {
  try {
    const trimmed = url.trim();
    if (!trimmed) return null;

    // Handles: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/embed/ID,
    // youtube.com/shorts/ID — with or without extra query params.
    const patterns = [
      /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
      /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    ];

    for (const pattern of patterns) {
      const match = trimmed.match(pattern);
      if (match) return match[1];
    }
    return null;
  } catch {
    return null;
  }
}

export function YouTubeEmbed({
  url,
  title,
  className,
}: {
  url: string | null | undefined;
  title: string;
  className?: string;
}) {
  if (!url) return null;
  const videoId = extractYouTubeId(url);
  if (!videoId) return null;

  return (
    <div className={`aspect-video w-full overflow-hidden rounded-2xl border border-border ${className ?? ""}`}>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        className="size-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
