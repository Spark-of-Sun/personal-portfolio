'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Phone } from 'lucide-react';
import { profile, socials } from '@/content';
import { Section } from '@/components/ui/primitives';
import { SocialIcon } from '@/components/ui/SocialIcon';

/**
 * Contact page: left card lists every email (profile.email, then
 * profile.altEmail) in the same format with Write / Copy buttons; right card
 * lists phone and socials (except mail). Content: src/content/profile.ts.
 */
export function ContactDetails() {
  const emails = [profile.email, profile.altEmail].filter(Boolean);
  const links = socials.filter((s) => s.icon !== 'mail');

  return (
    <Section label="Contact details">
      <div className="grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 lg:grid-cols-[1.4fr_1fr]">
        <div className="divide-y divide-ink-200 bg-surface px-6 sm:px-8 md:px-10">
          {emails.map((address) => (
            <EmailBlock key={address} address={address} />
          ))}
        </div>

        <ul className="grid bg-surface">
          {profile.phone && (
            <ContactRow href={`tel:${profile.phone.replace(/\s+/g, '')}`} label="Phone" value={profile.phone}>
              <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </ContactRow>
          )}
          {links.map((s) => (
            <ContactRow key={s.href} href={s.href} label={s.label} value={s.display} external>
              <SocialIcon name={s.icon} className="size-4" />
            </ContactRow>
          ))}
          <li className="border-t border-ink-200 px-6 py-5 sm:px-8">
            <span className="block font-mono text-[10px] uppercase tracking-eyebrow text-ink-400">Based in</span>
            <span className="block text-[15px] text-ink-900">{profile.location}</span>
          </li>
        </ul>
      </div>
    </Section>
  );
}

/** One email address: label, large serif address, Write / Copy buttons. */
function EmailBlock({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="py-6 sm:py-8 md:py-10">
      <p className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-400">Email</p>
      <a
        href={`mailto:${address}`}
        className="display mt-3 block break-all text-xl text-ink-950 underline-offset-[6px] hover:underline sm:text-2xl md:text-4xl"
      >
        {address}
      </a>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${address}`}
          className="inline-flex items-center gap-2 rounded-md bg-inverse px-5 py-2.5 text-sm font-medium text-on-inverse transition-colors hover:bg-inverse-hover"
        >
          Write an email
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">to {address}</span>
        </a>
        <button
          type="button"
          onClick={copy}
          aria-live="polite"
          aria-label={copied ? `Copied ${address}` : `Copy ${address}`}
          className="inline-flex items-center gap-2 rounded-md border border-ink-300 bg-surface px-5 py-2.5 text-sm font-medium text-ink-900 transition-colors hover:border-ink-950"
        >
          {copied ? (
            <>
              <Check className="size-4 text-ok-fg" aria-hidden="true" /> Copied
            </>
          ) : (
            <>
              <Copy className="size-4" aria-hidden="true" /> Copy address
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function ContactRow({
  href,
  label,
  value,
  external,
  children,
}: {
  href: string;
  label: string;
  value: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="border-t border-ink-200 first:border-t-0">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex h-full items-center gap-4 px-6 py-5 transition-colors hover:bg-surface-hover sm:px-8"
      >
        <span className="flex size-9 items-center justify-center rounded-md border border-ink-200 text-ink-600">
          {children}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[10px] uppercase tracking-eyebrow text-ink-400">{label}</span>
          <span className="block truncate text-[15px] text-ink-900">{value}</span>
        </span>
        <ArrowUpRight
          className="size-4 text-ink-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </li>
  );
}
