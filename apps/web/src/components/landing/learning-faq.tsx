import Link from "next/link";

const questions = [
  {
    question: "Where should I start if I’ve never coded?",
    answer: <>Start with <Link href="/roadmaps/programming-foundations" className="font-semibold text-ink underline underline-offset-3">Programming Foundations</Link>. It covers how code runs, how to use Git, and how to debug a small program before you choose a specialization.</>,
  },
  {
    question: "Is Coddle Learn free?",
    answer: <>Yes. The core learning experience is free and open source. You can follow roadmaps, practice with projects, and earn credentials without paying.</>,
  },
  {
    question: "Can I use learning resources outside Coddle Learn?",
    answer: <>Yes. Roadmaps point you to relevant documentation, articles, and videos. You can use those alongside Coddle Learn courses and track your progress in one place.</>,
  },
  {
    question: "How do I earn a credential?",
    answer: <>Open <Link href="/credentials" className="font-semibold text-ink underline underline-offset-3">Credentials</Link> to see the requirements for each credential. When you meet them, you can share the public verification link.</>,
  },
];

export function LearningFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-y border-border bg-surface px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.65fr] lg:gap-14">
        <h2 id="faq-title" className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Common questions.
        </h2>
        <div className="divide-y divide-border border-y border-border">
          {questions.map((item) => (
            <details key={item.question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden className="text-xl leading-none text-ink-muted group-open:rotate-45 motion-safe:transition-transform">+</span>
              </summary>
              <p className="max-w-prose pb-4 pr-7 text-sm leading-relaxed text-ink-muted sm:text-base">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
