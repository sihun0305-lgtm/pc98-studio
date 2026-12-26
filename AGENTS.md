# Fonica project guidelines

## Release announcements
- For every user-visible update, refresh the existing `NEW!` boot announcement and `NEW! / UPDATE LOG` in the `fonicaReleaseLogic14339` script in `index.html`. Show the current version and the actual latest changes in concise Korean; retain earlier entries in the update log.
- Keep the displayed version (page title, header, monitor text, boot announcement and update log) consistent. Refresh script cache keys when relevant assets change; keep preload and script URLs identical.
- Keep the `LAYERED VOICE / 적용곡` list current. Distinguish dedicated song-specific layered timbres from older conditional PCM+FM profiles. Do not claim a track is layered unless its implementation supports that claim. Note mode/setting limitations.
- Prefer song-scoped layered melody voices where musically helpful, preserving other songs and existing good timbres. Avoid unnecessary global remapping, preserve MIDI note timing/pitch, and account for CPU and cache memory. Report listening verification separately from code checks.
- Verify release text and JavaScript syntax before publishing. Do not claim deployment or audio verification unless actually checked.

- When changing bundled MIDI contents at an existing path, bump `scoreRevision12` in `engine.js` to revalidate old online score caches while retaining offline copies.
