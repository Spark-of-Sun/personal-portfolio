import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/content/types';
import { cn } from '@/lib/utils';
import { ButtonLink } from './Button';
import { SocialIcon } from './SocialIcon';

/** Pieces shared by the Home project rows and the Projects page. */

export function ProjectShot({ project, eager, className }: { project: Project; eager?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={project.image.src}
      alt={project.image.alt}
      width={1440}
      height={900}
      loading={eager ? undefined : 'lazy'}
      className={cn('block h-auto w-full rounded-xl border', className)}
    />
  );
}

export function ProjectLinks({ project, primary = true }: { project: Project; primary?: boolean }) {
  return (
    <>
      {project.liveUrl && (
        <ButtonLink href={project.liveUrl} variant={primary ? 'primary' : 'outline'}>
          Visit {project.name}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      )}
      {project.repoUrl && (
        <ButtonLink href={project.repoUrl} variant="outline">
          <SocialIcon name="github" className="size-4" />
          Source
        </ButtonLink>
      )}
    </>
  );
}

export function RoleNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg bg-attention px-4 py-3 leading-relaxed text-attention-foreground">
      <span className="font-semibold">My part: </span>
      {children}
    </p>
  );
}
