'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { profile, socials } from '@/content';
import { SplitSection } from '@/components/ui/primitives';
import { ButtonLink, buttonClass } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';

/** Contact page: emails with Write / Copy buttons, phone, profiles and location. */
export function ContactDetails() {
  const emails = [profile.email, profile.altEmail].filter(Boolean);
  const profiles = socials.filter((s) => s.icon !== 'mail');

  return (
    <>
      <SplitSection title="Email">
        <ul className="space-y-10">
          {emails.map((address) => (
            <EmailBlock key={address} address={address} />
          ))}
        </ul>
      </SplitSection>

      {profile.phone && (
        <SplitSection title="Phone">
          <a
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            className="text-xl font-semibold underline-offset-4 hover:underline"
          >
            {profile.phone}
          </a>
        </SplitSection>
      )}

      <SplitSection title="Profiles">
        <ul className="grid gap-6 sm:grid-cols-2">
          {profiles.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-md"
              >
                <SocialIcon name={s.icon} className="mt-1 size-5 shrink-0 text-primary" />
                <span>
                  <span className="block text-lg font-semibold">{s.label}</span>
                  <span className="text-muted-foreground underline-offset-4 group-hover:underline">{s.display}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </SplitSection>

      <SplitSection title="Based in">
        <p className="text-lg">{profile.location}</p>
      </SplitSection>
    </>
  );
}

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
    <li>
      <a
        href={`mailto:${address}`}
        className="block text-xl font-bold tracking-tight underline-offset-4 [overflow-wrap:anywhere] hover:underline sm:text-3xl"
      >
        {address}
      </a>
      <div className="mt-4 flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${address}`}>
          Write an email<span className="sr-only"> to {address}</span>
        </ButtonLink>
        <button type="button" onClick={copy} className={buttonClass('outline')}>
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
          <span className="sr-only">{address}</span>
        </button>
      </div>
    </li>
  );
}
