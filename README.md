# Morath

Morath is a static website about Moroccan cultural and historical heritage. It introduces zellige, architecture and living traditions, then helps visitors choose a historical monument to visit.

Morocco has many different places to explore. Morath helps visitors narrow the choice by asking what interests them, what kind of place they want to see and how much they plan to spend.

## Features

- Three heritage stories and a collection of six Moroccan monuments.
- Monument profiles with photographs, historical sources, map links and estimated visit costs.
- A three-question quiz that recommends one monument and explains the result.
- Responsive pages for desktop and mobile.

## How recommendations work

The quiz runs in the browser. For each monument, it checks the lowest estimated visit cost against the selected budget. The first option allows costs below 100 MAD, the second allows costs up to 250 MAD, and the third has no limit.

For each eligible monument, the site adds points for the visitor’s interest (0–3) and preferred type of monument (0–4). The highest score wins. A tie goes to the monument with the lower minimum cost. If both costs are equal, the first monument in the data list wins.

The site opens the matching monument and displays a short explanation. The scoring table and budget rules are in [monument-data.js](assets/js/monument-data.js).

## Run locally

Morath uses HTML, CSS and plain JavaScript. Open `index.html` directly in a browser, or run the following from the project root if you have Python 3 installed.

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## Deploy on Vercel

Use the project root, select the **Other** framework preset and leave the build command empty. Vercel can serve the files directly from the root. [Vercel static build instructions](https://vercel.com/docs/builds#skipping-the-build-step)

## Demo and contributors

- [Competition demo on Netlify](https://resplendent-zuccutto-0e56d4.netlify.app/)
- Vercel demo · Add the public URL after deployment.
- Contributors · Add names and GitHub profiles here.

## Project documents

- [Recommendation algorithm handout](docs/recommendation-algorithm.pdf)
- Competition presentation ([PDF](docs/competition-presentation.pdf), [PowerPoint](docs/competition-presentation.pptx))
- [Photo credits and licenses](docs/photo-credits.md)

