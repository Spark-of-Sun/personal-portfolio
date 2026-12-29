import { timeline } from '@/content';
import { SplitSection } from '@/components/ui/primitives';

/** About page: one block per timeline group. Content: src/content/experience.ts. */
export function Education() {
  return timeline.map((group) => (
    <SplitSection key={group.name} id={group.name.toLowerCase()} title={group.name}>
      <ol className="space-y-9">
        {group.items.map((item) => (
          <li key={item.title} className="grid gap-x-8 gap-y-1 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
              <p className="mt-1 font-medium text-primary">{item.organization}</p>
              <p className="mt-1 text-muted-foreground">{item.location}</p>
              {item.bullets?.map((b) => (
                <p key={b} className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
                  {b}
                </p>
              ))}
            </div>
            <div className="sm:text-right">
              {item.badge && <p className="font-semibold">{item.badge}</p>}
              {item.period && <p className="text-muted-foreground">{item.period}</p>}
            </div>
          </li>
        ))}
      </ol>
    </SplitSection>
  ));
}
