# Abinash Jaccob | AS400 / IBM i L3 Production Support

Personal portfolio of Abinash Jaccob, an AS400 / IBM i production support engineer with 4.4 years of L3 experience.

Live site: https://abinashjack.github.io/Protfilio/

## Design

The site is styled like an IBM 5250 green-screen session:

- **Boot screen:** a short IPL sequence on first visit (skipped on repeat visits and for reduced-motion users).
- **Sign On display:** the hero, with a working command line. Try `HELP`, `WRKSKL`, `DSPJOBLOG`, `SNDMSG` or `WRKACTJOB`.
- **Display User Profile:** about section.
- **Work with Skills:** IBM i skills table plus the commands used day to day.
- **Display Job Log:** incident flow and production support work.
- **Send Message:** contact form that opens the visitor's email app with the message filled in.

## Files

```
index.html                      page content
style.css                       green-screen theme, responsive layout
script.js                       boot screen, command line, skills table, contact form
assets/images/abinash-jaccob.jpg
```

## Run locally

No build step. Open `index.html` in a browser.

## Deploy

GitHub Pages serves the `main` branch from the repository root. Merging to `main` updates the live site.
