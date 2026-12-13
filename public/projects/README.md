# Project images

One folder per project, named by its id in `src/data/projects.js`:

```
public/projects/project-01/cover.webp        ← card cover (16:10, ~1600×1000)
public/projects/project-01/screen-01.webp    ← further screenshots (optional)
```

Then set `cover: 'project-01/cover.webp'` on that project. Cards without a
cover show the project's line glyph instead. Remove client names, personal data,
credentials and internal URLs from screenshots before adding them.
