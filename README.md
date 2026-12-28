# chloealigianni.com

The personal website of Chloe Aligianni, in English and Greek. It always opens in English; the EN / ΕΛ switch changes the language for that visit.

- `content.js`: all project, about, news and credit texts. In every pair, English comes first and Greek second.
- `site.js`: menu, layout of each page and short interface words. `site.css`: the look.
- `<project>/index.html`: one page per project. Its title and description (used by Google and shared links) are inside.
- `img/full`: photos. `img/thumb`: 240 x 240 gallery thumbnails with the same file name. `img/cover`: pictures in the Projects list. `img/share`: pictures for shared links.
- `home.mp4`: the home page video. `video/`: videos that play on project pages.

To add a photo: put it in `img/full`, a small square copy in `img/thumb`, then add its name to the project's `gal` list in `content.js` and its width and height to `dims`.

The company website (thirdplanetarts.com) lives in a different repository.
