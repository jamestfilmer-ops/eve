# Handoff — 1 Dec 2026 (second pass): Visual Craft diagrams, public-domain stills, genre examples, questionnaire move

## Visual Craft
- **New:** `app/components/CraftDiagrams.js`, pure-SVG diagrams in the brand palette:
  `ShotFrame` / `ShotScaleStrip` (one drawn scene cropped six ways), `AngleSketch`, `MoveSketch`,
  `CompositionSketch`, `LensSketch`. No hooks; safe in server components.
- `/learn/cinematography`: shot-scale strip replaces the old green `ShotScaleDiagram` (still exported from
  `ShotDiagram.js` but unused). Every shot, angle and movement tile now has a diagram. Example rows use a
  fixed 200px title column (`.example-row`), which fixes the uneven spacing.
- Facts corrected in camera movement: the Vertigo effect is credited to camera operator Irmin Roberts
  (not "Alec Mills"); Rocky is described as one of the first Steadicam features, not "the first film".
- `/learn/composition-and-meaning` and `/learn/lenses-and-depth`: Unsplash photos removed (one link was dead,
  the rest were unrelated city skylines and film reels with unverifiable credits). Replaced with diagrams.

## Images
- **All 12 Wikimedia image URLs in the Visual Craft lessons were fabricated and 404'd.** Commons has no files
  at those paths.
- **New:** `lib/pdStills.js`, 13 stills checked on 1 Dec 2026 via the Commons API (file exists, license "Public
  domain"): Caligari, Nosferatu, Metropolis, the Citizen Kane trailer, Charade, His Girl Friday.
- **New:** `<PdStill still={PD.key} caption=... />` in `CraftImage.js` links each image to its Commons page.
- Color lessons: black-and-white stills can't illustrate a color, so most color photos were removed rather than
  faked. Kept only where the image shows the point (Charade's yellow coat, the Caligari and Metropolis posters).
- Adding images: query `https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|extmetadata&titles=File:...`
  and use the URL it returns. Never hand-build the `/x/xy/` path.

## Genre guide (`/genres`)
- The 111 subgenres now carry `films: []` and `books: []` (strings with year and author) in place of `examples: []`.
  The page renders them as "On screen" and "On the page".
- Misfiled examples removed: East of Eden (fairy-tale retelling), Convenience Store Woman (dark romance),
  Four Weddings and a Funeral (dark comedy), Strange the Dreamer (weird west), Pillars of the Earth (ancient
  world, low fantasy), Just Mercy (legal thriller, nonfiction), Rules of Civility (campus novel), and others.
- Empty columns show a one-line note (for example, spaghetti westerns are a film form).

## Story Questionnaire
- Its home is now the project. The project tab `Develop` is renamed **Questionnaire** (`TABS` in
  `app/projects/[id]/page.js`). It's the same `DevelopTab` component, and answers still save to
  `projects.questionnaire_answers`.
- Deep link: `/projects/<id>?tab=Questionnaire`.
- `/questionnaire` stays as a public read-only preview (good for SEO), reframed as "Part of every project",
  with buttons into Projects. Removed the unsourced "800 days in Hollywood" stat.
- Removed from the Learn menu; added to Dashboard quick links.
