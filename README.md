# athunsunilkumar.github.io

My portfolio site, live at **https://athunsunilkumar.github.io**. It's plain HTML and CSS, hosted free on GitHub Pages.

## Updating it

| To change | Edit |
|---|---|
| Projects in the Work section | `projects.js` |
| Project pictures | put images in `assets/` and set `image: "assets/name.jpg"` |
| Text (intro, skills, about) | `index.html` |
| Colours and layout | `style.css` |

If you change `style.css`, `main.js` or `projects.js`, also raise the `?v=` number where `index.html` loads them (for example `?v=3` → `?v=4`). That makes browsers fetch the new file instead of an old saved copy.

Then publish:

```powershell
git add -A
git commit -m "Update portfolio"
git push
```

The live site updates about a minute after you push.
