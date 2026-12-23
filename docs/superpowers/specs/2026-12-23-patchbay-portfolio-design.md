# Patchbay portfolio design

## Intent
A visitor should leave thinking: strong fundamentals, always learning, uses technology to reach business goals.
Tools are never listed as the headline. The interaction makes the argument: the same six fundamentals are re-patched for any goal.

## Approaches considered
- **Patchbay (chosen):** pick a goal, cables connect fundamentals to a project. Most playful; best after one click.
- **Route map:** projects as transit lines. Clear, less surprising.
- **Exploded view:** 3D layers on scroll. Strong impact, heaviest to load.

## Decided with the owner
- Every project page has its own theme, separate from the main site.
- Projects: automotive and spare parts (stock, customers and quotes), Smart Quotation Tool (equipment and machinery), Enterprise Warehouse Management Suite, Spendify, Tallentz.
- Current research and Medium articles are included.
- Contact: LinkedIn and email.
- The quotation tool and warehouse suite are under NDA: show scope and role, never how the products work.
- Research stays high level until it is published.

## Style
| Token | Value | Use |
|---|---|---|
| plum | `#3b1740` | main ground |
| panel | `#dcd6e3` | rack surface |
| ink | `#23102a` | text on light |
| tangerine / lemon / sky | `#ff6a1f` / `#ffe14d` / `#4fb3ff` | cables and full-width bands |

Type: Anybody (display), Instrument Sans (reading). Sentence case, one colour per heading, no decorative labels.

| Project | World | Interaction |
|---|---|---|
| Automotive | red parts catalogue | separate a brake assembly, choose a part |
| Quotation | blue machinery drawing | swap an excavator attachment to see each stage of the work |
| Warehouse | yellow racking | scan a box |
| Spendify | pink, till receipt | add spending, receipt prints |
| Tallentz | dusk indigo | questions light fireflies |

## Build decisions (builder's call)
- Static HTML, CSS and JavaScript, no build step, same as the existing Vercel deployment.
- Cables are a small rope simulation. It sleeps when settled and is skipped under reduced motion.
- Content is readable without JavaScript. Keyboard operable. Works from 360px.
- Demos with sample figures say so. No invented results, clients or testimonials.
- `projects.html` redirects to the work section so old links keep working.
