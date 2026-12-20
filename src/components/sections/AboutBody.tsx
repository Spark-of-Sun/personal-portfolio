import { Languages, Mail, MapPin, Phone } from 'lucide-react';
import { about, profile } from '@/content';
import { Section } from '@/components/ui/primitives';
import { Reveal } from '@/components/ui/Reveal';

/**
 * About page: all `about.paragraphs` beside a facts card
 * (location, languages, emails, phone). Content: src/content/profile.ts.
 */
export function AboutBody() {
  return (
    <Section label="Summary">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className="text-pretty text-lg leading-8 text-ink-700">{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <dl className="divide-y divide-ink-200 overflow-hidden rounded-xl border border-ink-200 bg-surface text-sm">
            <Fact icon={MapPin} label="Based in">
              {profile.location}
            </Fact>
            <Fact icon={Languages} label="Languages">
              {profile.languages.join(', ')}
            </Fact>
            <Fact icon={Mail} label="Email">
              {[profile.email, profile.altEmail].filter(Boolean).map((e) => (
                <a key={e} href={`mailto:${e}`} className="block underline-offset-4 hover:underline [&+a]:mt-1">
                  {e}
                </a>
              ))}
            </Fact>
            {profile.phone && (
              <Fact icon={Phone} label="Phone">
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="underline-offset-4 hover:underline">
                  {profile.phone}
                </a>
              </Fact>
            )}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

function Fact({
  icon: I,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 p-5">
      <I className="mt-0.5 size-4 shrink-0 text-ink-400" />
      <div className="min-w-0">
        <dt className="font-mono text-[10px] font-medium uppercase tracking-eyebrow text-ink-400">{label}</dt>
        <dd className="mt-1 break-words text-ink-900">{children}</dd>
      </div>
    </div>
  );
}
