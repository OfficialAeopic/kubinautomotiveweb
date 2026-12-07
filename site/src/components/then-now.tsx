import Image from "next/image";
import { BeforeAfter } from "@/components/effects/before-after";

/**
 * The shop's sign, then and now: two real photos of the sign at the same address. Drag the divider.
 * The older photo carries no date we can confirm, so it is only called "the old sign".
 */
export function ThenNow() {
  return (
    <figure>
      <BeforeAfter
        className="panel panel-shadow aspect-[3/2] !rounded-[1.5rem] sm:aspect-[9/5]"
        label="Compare the old Kubin sign with the sign out front today"
        beforeLabel="The old sign"
        afterLabel="The sign today"
        initial={52}
        style={{ "--ba-handle": "var(--color-bollard)", "--ba-handle-ink": "var(--color-ink)", "--ba-line": "#fff" } as React.CSSProperties}
        before={<Image src="/photos/kubin-auto-sign.jpg" alt="Older film photo: two men stand under the maroon Kubin Automotive Service sign at 3515 S. College" width={750} height={533} sizes="(min-width: 1024px) 40rem, 92vw" loading="lazy" style={{ objectPosition: "50% 30%" }} />}
        after={<Image src="/photos/kubin-sign-today.jpg" alt="The Kubin Automotive roadside sign today: General Automotive Repair and Maintenance, 979-779-7484, Family Owned and Operated Since 1978" width={1250} height={520} sizes="(min-width: 1024px) 40rem, 92vw" loading="lazy" style={{ objectPosition: "0% 50%" }} />}
      />
      <figcaption className="tag mt-3 flex items-center gap-2 text-ink-2">
        <span className="bollard" aria-hidden /> Same address, same family name on the sign. Drag the handle, or use the arrow keys.
      </figcaption>
    </figure>
  );
}
