import { Icon } from "../components/icon";
import { content } from "../content/site";

/** Floating social-proof badge (fictional rating). Desktop only, so it never covers content on phones. */
export function RatingBadge() {
  const b = content.home.badge2;
  return (
    <aside
      aria-label="Customer rating"
      className="glass fixed right-6 bottom-6 z-20 hidden items-center gap-3 rounded-xl py-2.5 pr-4 pl-2.5 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.8)] lg:flex"
    >
      <span className="bg-accent text-accent-fg grid size-9 place-items-center rounded-lg">
        <Icon name="star" className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="text-muted block text-[11px]">{b.kicker}</span>
        <span className="block text-[13px] font-semibold">{b.title}</span>
      </span>
    </aside>
  );
}
