import { profile } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Get in Touch</h2>
      <p className="mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
        Feel free to reach out — I&apos;m always happy to hear about new
        opportunities, projects, or just to say hello.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
        <a
          href={`mailto:${profile.email}`}
          className="text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
        >
          {profile.email}
        </a>
        {profile.social.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
