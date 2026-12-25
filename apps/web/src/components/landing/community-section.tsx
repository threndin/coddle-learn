import Image from "next/image";
import Link from "next/link";

const links = [
  {
    href: "/community",
    title: "Join a discussion",
    description: "Get help with a lesson or share what you learned from a project.",
  },
  {
    href: "/mentors",
    title: "Find a mentor",
    description: "Ask for feedback on your code, portfolio, or next career step.",
  },
  {
    href: "#opensource",
    title: "Contribute to Coddle Learn",
    description: "Suggest a resource, improve a roadmap, or help build the platform.",
  },
];

export function CommunitySection() {
  return (
    <section id="community" aria-labelledby="community-title" className="bg-surface-subtle px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div className="relative order-last aspect-[16/10] overflow-hidden rounded-2xl border border-border lg:order-first">
          <Image
            src="/images/learn-developer.webp"
            alt="A developer writing code on a laptop in a shared workspace"
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 id="community-title" className="font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.65rem]">
            Learn alongside other developers.
          </h2>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group flex items-center justify-between gap-4 py-3.5">
                  <div>
                    <h3 className="text-base font-semibold text-ink group-hover:underline">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                  </div>
                  <span aria-hidden className="text-ink-muted motion-safe:transition-transform motion-safe:group-hover:translate-x-1">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
