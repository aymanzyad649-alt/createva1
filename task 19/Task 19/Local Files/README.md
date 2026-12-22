# Task 19: Tailwind CSS — Intro & Grid

**Author:** Ahmed Gaber
**Course:** Front-End, Session 19

## Assignment

Rebuild the template from Lecture 19 with Tailwind CSS: one grid that goes from 2 columns on the phone to 3, 4 and 6 columns as the screen gets wider, using only the breakpoint prefixes taught in the lecture, plus `col-span` for a cell that takes more than one column. The lecture also asks for the class names covered in the session to be written down; that list is in `classes.txt`.

## Page

The page title is `Task 19 — Tailwind Grid`. The header holds the task title with an arbitrary-value heading (`bg-[#0f172a]`, `text-yellow-400`, `w-[90%]`) and three small counters. Section 1 is the twelve-column template: twelve cells labelled `1/12` to `12/12` on `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6`, with cells 5 and 6 taking `lg:col-span-2 xl:col-span-1`. Section 2 shows `col-span` inside `grid-cols-9`. Section 3 lists the five breakpoints. A small script prints the breakpoint that is active right now, so the responsive behaviour can be seen while resizing.

## Lecture requirements

- [x] Tailwind utility classes instead of hand-written CSS for the layout.
- [x] The lecture's template: `w-[90%] m-auto` around a `grid`.
- [x] Responsive grid: `grid-cols-2`, `md:grid-cols-3`, `lg:grid-cols-4`, `xl:grid-cols-6`.
- [x] `col-span` demonstrated (`lg:col-span-2`, `xl:col-span-1`, `md:col-span-3`).
- [x] Arbitrary values used where the scale has no match: `w-[90%]`, `bg-[#0f172a]`, `lg:m-[18px]` style syntax.
- [x] The five breakpoints named: sm 640, md 768, lg 1024, xl 1280, 2xl 1536.
- [x] `classes.txt` lists the Tailwind class families covered in the lecture.
- [x] Tailwind, the stylesheet and the script are local files; the page opens offline.

## Files and folders

| Path | Description |
| --- | --- |
| `index.html` | The page: header, the twelve-column template, the col-span section, the breakpoints section and the footer. |
| `README.md` | Project overview, file list and lecture checklist. |
| `classes.txt` | The Tailwind class names covered in the lecture. |
| `NOTES.pdf` | Arabic notes on the lecture: utilities, Tailwind vs Bootstrap, the grid, the breakpoints and the template. |
| `OUTPUT.pdf` | Rendered page at four widths. |
| `css/tailwind.css` | Tailwind build containing only the classes this page uses. |
| `css/input.css` | The Tailwind source file (`@tailwind base/components/utilities`) the build reads. |
| `css/style.css` | The few rules that are not Tailwind: font stack and smooth scrolling. |
| `js/script.js` | Prints the active breakpoint. |
| `tailwind.config.js` | Tailwind config: scans `index.html` and `js/`. |

## Framework and assets

Tailwind CSS 3.4.17. The lecture used the Play CDN script; here the same utilities are compiled once into `css/tailwind.css` with the Tailwind CLI, so the page needs no internet and no runtime compiler. Only classes used in `index.html` end up in the file. No CDN stylesheet or script is linked.

## Run locally

From the project folder:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/`. No build step is required to view it; to rebuild the CSS after editing the HTML:

```bash
npx tailwindcss -c tailwind.config.js -i css/input.css -o css/tailwind.css --minify
```

## Links

### Demo links

- Vercel: https://session-19.vercel.app/
- Cloudflare: https://task19-tailwind-grid.gaber-group.workers.dev/
- Netlify: https://lucent-jalebi-f72537.netlify.app/

### Repository

- Repository: https://github.com/gaber111/Session-19
