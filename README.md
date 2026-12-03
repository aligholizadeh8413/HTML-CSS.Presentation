# From Prompt to Library Website

An interactive Persian RTL presentation for session seven of the Website Design course at the Faculty of Psychology. Presented by **Ali Gholizadeh**. Thirteen slides, five teaching blocks and 45 minutes. The projected slides, student exercise and speaker notes are in Persian.

[Open the presentation on GitHub Pages](https://aligholizadeh8413.github.io/HTML-CSS.Presentation/)

## Present locally

Clone this repository or extract its ZIP file. Open a terminal in the directory containing package.json. With Node.js 18 or newer and npm installed, run:

~~~sh
npm run dev
~~~

Open **http://localhost:5180**. Keep the terminal open during the talk. Press Ctrl+C to stop. The server uses Node's built-in modules. No package installation, build, API key or internet connection is required. The external portfolio, reference links and any external AI chat need internet. A prepared draft and edited library example are included for the offline demonstration. To choose another port on macOS, run PORT=5181 npm run dev.

## GitHub Pages publishing source

This repository publishes the static files at the root of the `gh-pages` branch. The editable source and local npm server are on `main`. To publish future edits directly from `main/docs`, select that folder as the publishing source using the steps below.

1. Put the **contents** of the extracted web-studio folder in the root of your own repository. Commit the docs directory and its contents, including docs/.nojekyll, to main.
2. Open the repository's **Settings → Pages → Build and deployment**.
3. Select **Deploy from a branch**, then **main** and **/docs**, and save.
4. Once deployment finishes, use the **Visit site** link shown in Pages settings.

All presentation assets and exercise links are relative, so the presentation also works under a repository subpath. GitHub Pages serves docs/index.html. The local Node server is only for rehearsal and classroom use.

## Presenter controls

| Action | Control |
| --- | --- |
| Next step | Space, PageDown, Left or Down arrow |
| Previous step | PageUp, Right or Up arrow |
| Jump between slides | ] or [ |
| First or last slide | Home or End |
| Open the outline or speaker notes | M or N |
| Close the outline or notes | Escape |
| Full screen or black screen | F or B |
| Replay the current animation | R |

The round-trip address fragment stores the slide and step, such as #8-1 for the live editor. Use the numbered progress segments or swipe right for the next step on touchscreens. Inside an editor, use the on-screen navigation buttons. Notes open on the current display. For private notes on a second device, use SPEAKER-NOTES.fa.md. The HTML/CSS edits in the live demo last while the deck stays open. Reloading restores the original example.

## Teaching sequence

| Minutes | Slides | Activity |
| --- | --- | --- |
| 0–5 | 1–2 | Ask how a visitor finds Thursday opening hours, then open the presenter's real portfolio |
| 5–15 | 3–5 | Connect HTML, CSS and images to the actual library page |
| 15–30 | 6–9 | Write a testable prompt, critique the draft, edit the page and inspect a narrow viewport |
| 30–35 | 10–11 | Choose a useful title and compare it with a sample search result |
| 35–45 | 12–13 | Timed pair exercise, review and questions |

## Edit the materials

- docs/content.js contains slide text, build steps, prompts, notes and timing.
- docs/deck.css controls the presentation design, transitions and reduced-motion behavior.
- docs/deck.js handles navigation, the editable preview, viewport simulation and exercise timer.
- docs/library/ is the student project with its own HTML, CSS and image.
- docs/library-exercise.zip is the student download. The student takes a screenshot **after** making their edits.
- docs/sample.js embeds the same HTML and CSS for the live editor. When modifying the example, regenerate both the exercise archive and sample.js with **node sync-example.mjs** from the project folder (the ZIP requires the zip command available on macOS).
- SPEAKER-NOTES.fa.md contains the Persian talk track for rehearsal.

## Credits and references

The projector palette, Estedad and JetBrains Mono type pairing, RTL step navigation, prediction questions and animated teaching rhythm were inspired by [Hesam Javadi's DatabasePresentation](https://github.com/hesam-javadi/DatabasePresentation). The content, library illustration, classroom activities and deck implementation were made for this talk. The illustrated library, schedule and contact address are educational examples.

The two locally bundled fonts are distributed under the SIL Open Font License. Their license files are in docs/assets.

- [MDN – Your first website](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website)
- [Google Search Central – SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [GitHub Docs – Configure a Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
