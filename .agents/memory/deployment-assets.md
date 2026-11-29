---
name: Deployment assets
description: Uploaded files are not automatically available to GitHub Pages builds.
---

Files in the uploads folder are globally ignored by Git in this environment. Required public portfolio images must live in a tracked application asset directory, not only in uploads.

**Why:** Local builds can succeed using uploaded files while a clean GitHub checkout cannot resolve those imports.

**How to apply:** Before adding an uploaded image to the public portfolio, copy only that approved image into the application assets and import it there. Do not broadly track uploads: they may include confidential material.
