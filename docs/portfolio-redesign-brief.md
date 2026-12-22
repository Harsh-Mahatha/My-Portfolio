# Portfolio redesign | Implementation brief for Codex

Implement this visual redesign in the existing My Portfolio repository. A visitor should be able to identify Harsh and open his résumé immediately, follow his progression from game development to full-stack work by scrolling, or go directly to a project. Use the current repository as the source of truth for every visible claim, label, date, link and file.

## Reference and art direction

Study the Framer University parallax demo at https://prlx.learnframer.site/. Its opening pairs a compact headline with small supporting facts and a primary action. A scroll cue leads into an explanatory passage and a sequence of images. Translate that rhythm into three beats for Harsh: identity, career progression, work samples. The timings and compositions below are directions for this portfolio. Use Harsh's photography, project imagery and typography throughout.

Build the page like a printed career retrospective. Give the name room to breathe. Set dates in a consistent narrow column. Let a real project screenshot occupy the width that formerly held several boxes. Use whitespace, type size and fine horizontal rules to separate sections.

| Design decision | Implementation |
|---|---|
| Backgrounds | Warm paper #F4F0E7 for the page, pale stone #E7E2D6 for selected media surrounds |
| Text | Deep olive #26332C for headings and body, muted olive #525D51 for metadata |
| Accent | Oxide #86452E for active links and focus outlines. Underline inline links. Use a neutral rule #C9C3B6 between entries |
| Type | Instrument Serif with Georgia fallback for the name, chapter titles and project names. Instrument Sans with system sans fallback for dates, navigation, body and controls. Load only the weights used |
| Scale | Name clamp(3.5rem, 9vw, 8rem), section headings clamp(2.25rem, 5vw, 4.5rem), body 1 to 1.125rem with 1.55 line height. Limit prose to about 65 characters per line |
| Composition | Content width up to 76rem, fluid side padding from 1.25rem to 4rem, 4 to 8rem between major sections. Use square corners, solid fills and open margins |
| Controls | Text links, underlines, square outlined buttons and visible focus rings. Keep labels legible before hover |

Exclude harsh gradients, Lucide icons, pure white backgrounds, rainbow coloring, drop shadows, rows of three feature cards, emojis, em dashes, colored left stripes, bento grids, checkmark bullets, soft corner radii, purple and black, radial orbs, dot grids, sparkle icons and neon colors. Apply these rules to the site interface, including overlays, mobile menus, focus, form feedback and hover states. Preserve the original project screenshots and videos.

## Home storyboard

1. **Opening frame.** On desktop, put “HARSH MAHATHA” and “Full Stack Developer” on the left and the existing square portrait on the right. Align the name with the upper portion of the photograph. Set React.js, Vue.js, Node.js and PostgreSQL on a simple wrapping text line. Keep View My Work, Get In Touch and Resume together and usable immediately. Use the 1080 by 1080 image at public/Images/Me.jpg with a modest square crop. On small screens, put the identity and links first, followed by the photo.
2. **First scroll.** As the lower edge of the opening enters the viewport, let the portrait move up to 24px inside a clipped frame. The name and links follow normal document flow. A horizontal rule introduces the existing Experience heading. Visitors who skip the animation must see the same complete page.
3. **Career reveal.** Share the experience data between Home and About. On Home, render position, company and duration from each entry in chronological reading order using a derived copy. The first spread introduces the game development internship, the next the junior game role, then Admiral India, WebReinvent and the current full-stack role. Keep the two Brown Academy periods distinct. On desktop, hold the Experience heading in a sticky left column while dated entries pass on the right. Let the next role enter as the previous one leaves, with enough overlap to see the progression. Use ordinary text flow and spacing for every entry on mobile. Keep the full descriptions and achievements available on About.
4. **Recent work.** Replace the timed carousel with a vertical sequence using the same first four projects in their existing order. Give each screenshot its own rectangular frame with title, subtitle and the current carousel metadata alongside it. Retain the existing actions for the project and the full archive. Let the screenshot settle into position as its caption enters the viewport. A reader can stop on one project indefinitely.
5. **Close.** Set the three existing statistics as compact text entries separated by horizontal rules. Preserve the dynamic project count, labels and values. Follow with the shared footer.

## Remaining routes

| Route | Layout and content requirements |
|---|---|
| /about | Set My Story as a readable opening essay. Place Education in dated rows. Give Experience a continuous sequence with every original description and achievement. Set skills as category names beside wrapping text lists. Give the research publication its own typographic section and retain its conference link. Preserve the page introduction and all original headings |
| /projects | Create a single-column work index. Each row pairs a screenshot with the existing title, subtitle, description, status and technologies. Make the project title an accessible link using its exact existing ID. Stack image and text on narrow screens |
| /projects/:id | Open with the project title, subtitle, status and overview. Give the video a full-width frame with native controls. Follow with technologies, features and the existing conditional live or download action. Preserve back navigation, the missing-project state and the unavailable download treatment |
| /contact | Use a quiet two-column composition for the existing information and form. Stack at narrow widths. Preserve the opportunities list, contact details, field names, required states, submit behavior, and all feedback strings. Associate visible labels with inputs and announce submission status |
| Shared shell | Keep navigation destinations, active state, footer text and social URLs. Replace icon-only controls with accessible text controls such as Menu and Close. Support keyboard activation, Escape to close the mobile menu, and visible focus |

## Parallax implementation

Build one continuous desktop scene between the hero and Experience. The card opening introduces the career sequence. Give the reading column and links their own layer above decorative media. Use the following timing and distances as starting values for this portfolio.

1. **Hero text and button.** Reveal the role and technology line with a short staggered rise and fade. Keep the résumé and navigation actions available from first paint. Give the primary button distinct resting, hover and keyboard-focus states using an underline or solid fill. Set the existing name as the oversized line below the action group in the desktop composition. Apply a brief entrance to an inner span and a scroll-linked Y offset of up to 32px to its wrapper so the two transforms compose. Keep a single semantic heading.
2. **Scroll container.** Give the scene a relatively positioned track with enough natural document height for the opening to finish, initially about 200svh. Inside the track, place an absolute frame spanning its full height. Inside that frame, place a viewport-height sticky frame at top zero. Inside the sticky frame, mount one square-cornered media card. Clip the card itself so the sticky ancestors can follow the viewport. The frame releases before the career entries begin.
3. **Card variants.** Use an existing early game project screenshot as the image inside the card. Drive four named visual states from the same scroll position. Keep the screenshot mounted across transitions. In the default state, use an alpha-only linear mask to expose a narrow horizontal strip. Move the mask boundary through the image as the card opens. Keep all visible UI fills solid.
4. **Image layers and continuity.** Place a separate images container below the card in document order. Render the hero portrait crop again at the leading edge of this container as the portfolio equivalent of the reference's recurring tree. Give this second appearance a short fade into view and empty alt text because it repeats the hero image. Let the portrait travel about 24px vertically while a background project image travels about 10px over the same scroll interval. Keep text on the stable reading plane and reserve image dimensions before loading.
5. **Trigger timeline.** Place four invisible, noninteractive trigger frames along the track, each at the corresponding fraction of the available sticky travel (track height minus sticky height). Their positions define the start of each variant. Resolve the active interval from current scroll position, interpolate the mask and framing between adjacent triggers, and clamp at the endpoints. Scrolling upward retraces the opening. Fast scrolling, resizing and restoring browser history must resolve directly to the correct state.

| Sticky travel | Card variant | Visible result |
|---|---|---|
| 0% | Masked | A narrow strip of the game screenshot is visible |
| 25% | Opening | The upper and lower mask edges separate to expose roughly one third of the image |
| 55% | Expanding | Roughly three quarters of the image is visible as its crop eases toward the final framing |
| 85% through 100% | Open | The full screenshot holds steady before the sticky frame releases into the image sequence |

Use native scroll. A single requestAnimationFrame update may drive the visible scene's transforms and mask via CSS custom properties. Keep per-frame values outside React state and clean up observers and listeners on route changes. Use IntersectionObserver for one-time entrances elsewhere. On narrow or short screens and with prefers-reduced-motion, use normal document flow, the fully open image and immediately readable text. Remove the extra track height and repeated decorative layers in that layout. The static layout must also work when mask support is unavailable.

## Work sequence

1. Inventory visible copy, links, asset paths and conditional UI on all five routes before editing. Include the carousel, data-driven details, form feedback and footer. Preserve original wording and data even when rearranging sections. Supply only essential new interface labels for accessibility. Use current files over examples in this brief if content has since changed.
2. Define shared color, typography, spacing and motion tokens in the current Tailwind and CSS setup. Implement the layout, navigation, footer and focus states first.
3. Build the static story and route layouts. Follow src/pages, src/layouts, src/components/atoms, molecules, organisms, src/hooks and src/data. Reuse a single experience-entry presentation where appropriate and the same project media and metadata elements across the home page and archive. Keep content arrays in their existing data modules. Preserve useContactForm and routing behavior.
4. Add the desktop scroll treatments once every route reads well without animation. Remove displaced particle, circuit-trail, orb and carousel code after checking all callers. Remove the Lucide dependency if its last use disappears. Keep the current Vite, React Router and Tailwind stack.
5. Verify and report the result. Run npm run lint and npm run build. Exercise the portfolio at 360px, 768px and 1440px widths, a short landscape viewport, keyboard-only navigation and reduced motion. Compare the completed routes against the content inventory.

## Sign-off checks

- The first viewport identifies Harsh and exposes the primary actions on a typical desktop. At mobile width, the name wraps naturally and every action is reachable.
- Inspect the masked, opening, expanding and open states in both scroll directions. Confirm the sticky frame releases, both image layers move at different rates, and keyboard focus stays visible.
- A single uninterrupted scroll shows the career roles in sequence and then the selected work. Fast scrolling and reversing direction never leave invisible text or overlapping chapters.
- All existing project IDs open directly and after refresh. Test a live project, a downloadable project, the unavailable download and an unknown ID. Confirm native playback, résumé download, external links and back navigation.
- Test form validation, sending, success and failure using a mocked request. Keep the existing production submission target and data contract.
- Confirm every original content item has a home, including education, research, technology labels, stats and all project features. Inspect mobile, desktop and interaction states against the full exclusion list.
- Use the current portrait and project assets for implementation. If a replacement photograph becomes necessary for a different crop, identify the exact placement and desired framing for Harsh. A new portrait is optional for the specified square layout.
