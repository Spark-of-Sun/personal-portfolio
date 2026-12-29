# Portfolio redesign in the CPAA theme

**Intent.** Give ganpatikrsah.site the look of newcpaa.ganpatikrsah.site while reading as a professional engineer's portfolio. Presumed audience: recruiters for full-stack AI/ML roles.

**Goals**
- CPAA's font (Schibsted Grotesk), colours, buttons, sun motif, light and dark modes.
- Show the work: real screenshots of Cyte, CPAA and ShelterTonight.
- State Ganpati's part in each project; credit CPAA as a four-person team project (source: CPAA's own About page: backend architecture and agent loop).

**Non-goals.** New pages, a CMS, a framework upgrade, changes to the CPAA repo.

**Anti-goals.** Looking like a product landing page; invented numbers or claims; content that is invisible until an animation runs; reusing CPAA's logo.

**Approaches**
1. Restyle the existing Next.js 14 / Tailwind 3 static site (chosen: content is already separate from layout, hosting unchanged).
2. Start over from CPAA's frontend (Next 16 / Tailwind 4): drags in app code, redoes working pages.
3. Swap colours and font only: cheap, but leaves a text-only site that does not look like CPAA.

**Design**
- Home: dark hero (name, role, short headline, View projects / Résumé) with project screenshots in front of the sun, Cyte foremost; key facts; one wide row per project (screenshot, what it does, role, links); short skills and about; dark contact strip.
- Projects: fuller write-up per project. About and Contact: heading left, details right.
- Own logo, favicon, apple icon and social card in the new palette.
- Works at 375 px; honours reduced motion; content present without JavaScript.

**Constraints.** Static export on Cloudflare Pages; CSP allows same-origin assets only, so fonts and images are self-hosted. `main` auto-deploys: work on `redesign-cpaa-theme`, no push or merge without the user's yes.

**Left to the builder.** Exact copy trims, spacing, screenshot crops.

Approved by the user in conversation, 2026-12-27 ("your wish", choices delegated).
