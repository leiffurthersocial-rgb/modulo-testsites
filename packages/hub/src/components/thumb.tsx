import Image from "next/image";
import type { RegistryEntry } from "@modulo/registry";

/** Site thumbnail, or a typographic placeholder in the site's accent until `pnpm screenshots` runs. */
export function Thumb({
  site,
  priority = false,
  sizes,
}: {
  site: RegistryEntry;
  priority?: boolean;
  sizes: string;
}) {
  return (
    <div className="bg-card relative aspect-[16/10] overflow-hidden">
      {site.hasThumbnail ? (
        <Image
          src={site.thumbnail}
          alt={`Screenshot of the ${site.name} demo site`}
          fill
          sizes={sizes}
          priority={priority}
          className="ease-hub object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
        />
      ) : (
        <div
          className="absolute inset-0 grid place-items-center"
          style={{ background: site.accent }}
        >
          <span className="text-paper px-6 text-center text-2xl font-medium tracking-tight mix-blend-difference">
            {site.name}
          </span>
        </div>
      )}
    </div>
  );
}
