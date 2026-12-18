# PeabodySTEAMday2027
George Peabody Elementary 2027 STEAM Day

## Website

STEAM Day is Wednesday, February 17, 2027. The site is a responsive, static website with no installation or build step.

- **Home:** the 30-second 2026 highlight video, prepared for web playback, plus links into the 2027 event.
- **About:** the supplied Google Slides presentation, with a direct link if the embedded viewer requires sign-in.
- **Schedule:** 42 K–2 draft schedule entries, filterable by grade, home classroom, and session/time. Each entry shows the activity destination. Grades 3–5 have not yet been provided.
- **Volunteer:** 22 role groups from the supplied sign-up sheet, filterable by grade, role, activity location, and session/time. Sign-ups happen in the linked Google Sheet. Counts are a planning snapshot, not live availability.
- **Activity ideas:** eight suggested activities with subject filters, materials, instructions, and discussion prompts. These are inspiration, not confirmed event stations.

The original Peabody logo is used throughout. Pages adapt to phones, tablets, and desktop screens. The home video has native playback, audio, and fullscreen controls; it autoplays once per home-page load with sound muted; visitors can turn sound on or replay using the controls.

## Preview

Open `index.html` in a browser. All site navigation, filters, images, and video are local files. The embedded Google presentation and Google Sheet links need internet access and may require an authorized Google account.

For a local web server, run this in the repository folder, then visit the displayed address:

```sh
python3 -m http.server 8000
```

## Publish with GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/ (root)**, then **Save**.
4. GitHub will display the website address once deployment completes.

No Google permissions are changed by this website. The slide deck, schedule sheet, and volunteer sign-up sheet retain their existing access settings.

## Updating content

- Update page text directly in the corresponding HTML file.
- `schedule.html` displays the supplied K–2 and grades 3–5 schedule screenshots, with expandable text equivalents and links to each original full-size image. `schedule-data.json` retains an earlier draft and is not used to render the current page.
- `volunteer.html` ends with the Leads, Assistants, and Chaperones responsibility buttons. The grade/role/location/session filters and opportunity listings have been removed; the main sign-up button still links to the official sheet.
- Update the Google links in `about.html`, `schedule.html`, and `volunteer.html` if the source documents change.
- The home video uses `assets/steam-day-2026-mobile.mp4` at widths up to 1024px and `assets/steam-day-2026-calm.mp4` on larger screens. Keep both copies in sync when updating the montage; its poster is `assets/video-poster-mobile.webp`.

## Validation

Checked at mobile (390px) and desktop (1440px) widths: all five pages, local assets, horizontal overflow, combined schedule filters, classroom rotation, no-results messages, reset controls, volunteer filters, activity filters, and always-visible mobile navigation.

## Visual style

The current palette is inspired by KiwiCo: green, blue, yellow, raspberry, turquoise, and lavender. The original STEAM illustration frame has a coordinated recolored version in `assets/steam-illustrations-kiwi.png`.

The site uses self-hosted Libre Franklin under its included SIL Open Font License. This is a freely available alternative in the Franklin Gothic tradition; the exclusive MoMA Sans font is not included.

The 30-second highlight video shows 36 selected photos in 12 groups, with fixed framing, approximately 2.2 seconds per group, and gentle 0.7-second cross-dissolves. It retains the original instrumental soundtrack and closing volunteer thank-you collage.

## Mobile experience

All five navigation links remain visible in a compact sticky header. Mobile text, buttons, native selects, filter chips, and expandable ideas have larger type and touch targets. Schedule classroom buttons include teacher names; volunteer grade buttons update results in one tap. Tap a selected shortcut again to clear it, or use Reset filters to clear all fields. Schedule and volunteer selections are remembered separately in session storage for the current browser tab. Filtering still works if storage is unavailable; without JavaScript, the original native selects remain visible.

The 960×540 mobile video retains the same 30-second cut, slow dissolves, instrumental audio, thank-you ending, muted inline autoplay, native playback controls, and no loop. It is approximately 4.6 MB rather than 15.5 MB. WebP artwork and photographs reduce image downloads; noncritical photos and the slide viewer load lazily. Per-page social metadata uses the shared `assets/steam-day-social.jpg` preview image. Google and social app policies still control embedded-content access and autoplay permission.

## Volunteer role summaries

The Volunteer page has Leads, Assistants, and Chaperones buttons near the top of the page. Each opens a native modal dialog with a concise responsibility summary based on the supplied slides. Summaries fit without inner scrolling at tested sizes down to 320×480 and in 568×320 landscape. Short landscape screens use two columns. Dialogs support the close button, Escape, backdrop dismissal, focus containment, and return focus to the opening button.

## Shared activity archive

The Activity ideas page includes 16 summarized project plans and 10 additional suggestions from the shared Project Archive & Suggestions folder, alongside the original 8 ideas (34 total). Cards retain source grade ranges and direct plan/resource links. Some activities appear under more than one STEAM category; `data-category` supports a space-separated list and the category buttons count each matching card once. The archive summaries omit historical scheduling instructions. One deleted shortcut, “Grade K-2: Bouncy Balls,” could not be read and is not included. The resource list’s duplicate ice-cream and LEGO bridge suggestions are covered by their dedicated project cards.

## Visual activity cards

All 34 ideas use whole-card links with one visual, a title, a short description, and a grade label. Tapping anywhere on a card opens its instructions and source link in a native detail dialog; keyboard activation, Escape, outside dismissal, and focus return are supported. The mobile layout uses two columns on most phones and one on screens narrower than 360px.

Pictures are extracted from the original shared files wherever those files contain a picture: 15 of the 16 project plans. Forces and the 10 suggestions in the image-free resource list use lightweight SVG illustrations. The 8 existing planning ideas retain their original STEAM Day photos. Unknown grades are labeled “Grade not specified.” Source images are resized and converted to WebP, retaining their original artwork. The shared files themselves are not copied into the repository.

Edit `idea-catalog.json`, then run `python3 scripts/build-idea-cards.py` to rebuild the static card grid and dialogs in `activity-ideas.html`. Images are stored in `assets/ideas/`; each record includes image provenance. The build uses only the Python standard library and escapes text and link values when generating HTML.

The Volunteer page has been simplified to the event introduction, sign-up link, and three role-description buttons. Its earlier filter controls and opportunity counts are no longer displayed.

Schedule has been restored to all five navigation bars. The supplied overview screenshots are stored unchanged as `assets/schedule-k-2.png` and `assets/schedule-3-5.png`; visible text equivalents follow the screenshots exactly, including session labels.

## Peabody Math Festival activity list

`peabody-activities.html` displays the 12 JRMF activities supplied in the organizer's list. Every tile uses the original JRMF puzzle preview, a short description, and a direct link to the matching activity page. Five activities retain the supplied K–2-option flag: Changing Colors, Block Battle, Honey Bears, Cover Up, and Happy Tiles. The K–2 filter uses only those explicit flags. “Poly Puzzles” follows the official activity title.

The “See Peabody activity list” links on Home, About, and Activity ideas open this local page rather than Google Sheets. Tile destinations open JRMF directly in a new tab, with no intermediate modal. Preview provenance and activity data are stored in `jrmf-activities.json`, and optimized previews are in `assets/jrmf/`. Images and puzzles are credited to the Julia Robinson Mathematics Festival.
