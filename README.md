# CAT Prep

A study site for CAT, with LRDI, Quant and VARC sections.

- LRDI: 16 chapters, 656 original practice questions and 5 timed mock tests
- Quant: 20 chapters (Arithmetic, Algebra, Geometry, Numbers and Modern maths), with 800 original questions, each with its own step-by-step solution, a formula sheet with search, and 5 timed mock tests
- VARC: 9 of 14 chapters so far (four on verbal ability, five on reading comprehension), with 360 original questions and 50 original passages
- 3 full mock tests with an LRDI and a Quant section, one after the other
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
