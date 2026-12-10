# Punnitut Päätökset

Build a small decision journal web app using React and TypeScript (Vite).

UI text in Finnish. No login, no backend, no database.

Store data in the browser (localStorage).

Features:

- Form to add a decision: title (required), options (a text field with one

  option per line), chosen option, reason, and date (default today).

- List of saved decisions, newest first. Each shows title, chosen option,

  reason and date.

- Delete button for each decision.

- Search field that filters the list by title.

Requirements:

- Keep the code simple: a few small components, clear file names, no extra

  libraries beyond what is needed.

- Responsive layout that works on desktop and on a 360px wide phone.

- Clean, minimal design.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c0d25385-f8a7-476d-9605-7c6142a082c1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
