# Photography Portfolio

A responsive one-page portfolio with my travel photography: landscapes from northern Norway and
cities around Europe. It's built with HTML, CSS, JavaScript, jQuery and jQuery UI.

**Live site:** <https://joeldin.github.io/photography-portfolio/>

> 🎓 **University project.** This was built for a client-side web development course.
> The layout is based on the free [Strata](https://html5up.net/strata) template
> by HTML5 UP. My work was adapting it and adding the interactive features listed below. All
> photos are my own.

![Screenshot](docs/screenshot.jpg)

## What I built on top of the template

| Requirement | Implementation | Where |
|---|---|---|
| **Web Storage API** | Dark mode preference saved in `localStorage` and restored on the next visit | `assets/js/main.js` |
| **DOM manipulation** | The dark-mode toggle button is created with `createElement()` and `appendChild()` | `assets/js/main.js` |
| **Changing CSS from JS** | Theme switching with `classList.add()` / `classList.remove()`, plus a full dark theme | `assets/js/main.js`, `assets/css/main.css` |
| **jQuery plugin** | [Poptrox](https://github.com/ajlkn/jquery.poptrox) lightbox for the "Recent Work" gallery | `assets/js/main.js` |
| **jQuery UI widgets** | **Dialog** ("About me", "Full portfolio" gallery and image viewer) and **Datepicker** in the contact form | `assets/js/main.js` |
| **HTTP** | Contact form using the `GET` method | `index.html` |
| **No-JavaScript fallback** | A `<noscript>` notice that lists the features that need JavaScript | `index.html` |

Other details:

- All images are **WebP**, with separate thumbnails and full-size versions to keep the page light.
- Responsive layout down to mobile, and the dialogs resize to the viewport.
- The site is static, so the contact form has no backend. When you submit it, a dialog shows the
  `GET` request the form would send.

## Project structure

```
├── index.html
├── assets/
│   ├── css/main.css        # Template styles + dark mode and dialog styles
│   ├── js/main.js          # Template scripts + dark mode, dialogs, datepicker, form demo
│   └── webfonts/           # Font Awesome
└── images/
    ├── thumbs/             # Gallery thumbnails
    └── fulls/              # Full-size photos
```

## Running it locally

No build step is needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Credits

- Layout: [Strata](https://html5up.net/strata) by [HTML5 UP](https://html5up.net), licensed under
  [CC BY 3.0](https://html5up.net/license)
- Icons: [Font Awesome](https://fontawesome.com) · Libraries: [jQuery](https://jquery.com),
  [jQuery UI](https://jqueryui.com), [Poptrox](https://github.com/ajlkn/jquery.poptrox)
- Photos: © Joel MC. Please don't reuse them without asking.
