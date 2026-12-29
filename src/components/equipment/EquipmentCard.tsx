import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  categoryLabel,
  equipmentCoverImage,
  equipmentLocationLabel,
  EQUIPMENT_STATUS_LABEL,
  EQUIPMENT_STATUS_STYLES,
  type Equipment,
} from "@/lib/equipment";

export function EquipmentCard({ equipment }: { equipment: Equipment }) {
  const cover = equipmentCoverImage(equipment);
  const detailPath =
    equipment.listing_type === "sale" ? "/equipment-sales/$slug" : "/equipment-rental/$slug";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link
        to={detailPath}
        params={{ slug: equipment.slug }}
        className="absolute inset-0 z-10"
        aria-label={equipment.name}
      />
      <div className="relative aspect-[16/11] overflow-hidden bg-muted">
        {cover && (
          <img
            src={cover}
            alt={equipment.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <span
          className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-xs font-medium ${EQUIPMENT_STATUS_STYLES[equipment.status]}`}
        >
          {EQUIPMENT_STATUS_LABEL[equipment.status]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <span className="w-fit rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
          {categoryLabel(equipment.category)}
        </span>
        <h3 className="mt-3 line-clamp-2 font-display text-lg font-semibold leading-snug md:text-xl">
          {equipment.name}
        </h3>
        {(equipment.model || equipment.capacity) && (
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {[equipment.model, equipment.capacity].filter(Boolean).join(" \u2022 ")}
          </p>
        )}
        <p className="mt-1 text-sm text-muted-foreground">
          {equipmentLocationLabel(equipment)}
        </p>
        <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium">
          View Details
          <span className="grid size-5 place-items-center rounded-full border border-border">
            <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>
    </article>
  );
}
