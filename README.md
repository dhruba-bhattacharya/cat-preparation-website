# CAT Prep

A study site for CAT, with VARC, LRDI and Quant sections. Live at https://my-cat-prep.pages.dev

- VARC: 14 chapters (verbal ability, reading comprehension, language and logic), with 560 original questions and 50 original passages, and 5 timed mock tests
- LRDI: 16 chapters, 656 original practice questions and 5 timed mock tests
- Quant: 20 chapters (Arithmetic, Algebra, Geometry, Numbers and Modern maths), with 800 original questions, each with its own step-by-step solution, a formula sheet with search, and 5 timed mock tests
- 3 full mock tests with all three sections, 68 questions in 120 minutes
- Every chapter has an animated lesson, solved examples and 10 practice sets
- Random question mode, practice timer, light and dark mode
- Optional accounts, with progress kept across devices (Supabase)

## Folders

- `site/`: the website. Plain HTML, CSS and JavaScript, with no build step.
- `schema.sql`: the database tables and access rules.
- `SETUP.md`: how to set up accounts and put the site online.

## Run it on your computer

    cd site
    python3 -m http.server 8000

Then open http://localhost:8000.

PDF pages are drawn with pdf.js (Apache License 2.0, see site/pdfjs-LICENSE.txt). PDFs that the owner adds stay in the browser.
