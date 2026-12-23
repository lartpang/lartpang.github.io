# Personal Homepage

Created by Youwei Pang.

## Project illustrations

Each entry in `SITE_DATA.sharing` in [data.js](data.js) selects an SVG drawing by
name. The weekly updater refreshes only the language, stars and forks of each
linked repository, leaving the illustration and description intact. The browser draws the illustrations directly on the
Projects page, with no build step or remote images.

### Choose a drawing

Run the following command with Node.js 20 or later and open the resulting HTML
file. Each drawing is labeled with its name and the projects that use it.

```sh
node tools/project-art.mjs --preview /tmp/project-art.html
```

Set the `illustration` field on a project, for example
`{ "section": "tools", "repo": "lartpang/RunIt", "desc": "Schedule scripts across devices.", "illustration": "timeline" }`.
You can reuse a drawing across entries. If the field is omitted, the renderer
draws an orbital pattern based on the project URL.

### Add a drawing

1. Add a named function to `drawings` in [assets/project-art.js](assets/project-art.js).
   Return SVG shapes using the shared helpers. The `balance` and `calendar`
   drawings show how to combine shapes and repeat details.
2. Center one recognizable subject on the 400 × 220 canvas. Leave room for the
   hover zoom. Use `ink` for outlines, `line` for details, `paper` or `raised` for
   surfaces, and `accent` for a focal point. The cover supplies the dotted grid.
   Keep the geometry deterministic and use the theme colors defined by the site.
3. Assign the name in `data.js`, regenerate the preview, and check the card on
   narrow and wide screens. Run `node tools/project-art.mjs` to validate names,
   deterministic output and SVG markup. The weekly workflow runs this check too.
