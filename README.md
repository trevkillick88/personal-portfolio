# Personal Portfolio

This template is for [trevkillick.dev](https://trevkillick.dev), based on React with Vite and Typescript, react is complete overkill for a personal website but this framework is being used to teach myself something different from AngularJS.

## Features

- Responsive design with a customizable theme (dark/light mode).
- Built with [TailwindCSS](https://tailwindcss.com) for streamlined styling.
- Anonymous analytics powered by [TelemetryDeck](https://telemetrydeck.com).
- Clean and minimalistic layout.
- Error monitoring with [Sentry](https://sentry.io).

## Environment variables

The build reads these from the environment (or a local `.env` file):

| Variable                     | Purpose                                               |
| ---------------------------- | ----------------------------------------------------- |
| `VITE_DATE_STARTED_TECH`     | Start date used for "years in technology"             |
| `VITE_DATE_STARTED_DEV`      | Start date used for "years in development"            |
| `VITE_DATE_STARTED_MANAGING` | Start date used for "years managing a team"           |
| `VITE_APP_ID`                | TelemetryDeck app ID                                  |
| `SENTRY_AUTH_TOKEN`          | Optional, uploads source maps to Sentry at build time |

## Setup

This is not designed as a guide but the following steps were used to get the basics working:

- New React app with Typescript created using `npm create vite@latest`
- Install [TailwindCSS](https://tailwindcss.com/docs/installation/using-vite)
- Run `npm run dev`

Some additional dependencies have been added along the way like image optimizer, react router and FontAwesome.

# License

This repository is licensed under a dual-license structure:

1. **Code License:**  
   The code in this repository is licensed under the [MIT License](./LICENCE). You are free to use, modify, and distribute the code as described in the license.

2. **Content License:**  
   The content of the website (including text, images, and design elements) is © 2024 Trevor Killick and is **not licensed for reuse**. For more details, refer to [CONTENT_LICENCE.txt](./CONTENT_LICENCE.txt).
