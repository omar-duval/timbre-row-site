# Timbre Row site

The website for Timbre Row, a production house for songwriters: "Where songs become records."

- Static HTML, CSS and a little JavaScript, no build step. It runs on Replit or any static host.
- Brand: see the Timbre Row brand guide (colors, type, voice, the signature word "groove").

## Working on it

Every change goes on its own branch with a pull request into `main`. Nothing merges to `main` until Omar approves the pull request.

## Run it locally

```
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Pages

- `index.html` — home
- `start-a-project.html` — brand and project intake form
- `terms.html` — plain-language terms (draft, pending attorney review)
- `credits.html` — how releases are credited, including AI use
- `privacy.html` — privacy policy (draft, pending attorney review)

Forms aren't connected to email yet: submitting shows a "not sending yet" message and sends nothing.
