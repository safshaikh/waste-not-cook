# Waste Not, Cook

Waste Not, Cook is an interactive recipe finder that turns ingredients already in
your kitchen into meal ideas. Add ingredients one at a time, search the included
recipe collection, and open a recipe to see preparation details, ingredients you
have, and ingredients you may still need.

The current version is a front-end demonstration. Recipe results and recipe
details are mock data stored in the app; no external recipe API or backend is
required to run it locally.

## Features

- Add ingredients with the input, **Add** button, or Enter key
- Remove ingredients from the ingredient list
- Filter the included recipe collection by matching ingredients
- View loading, empty, and no-result states
- Open a recipe detail dialog with timing, servings, ingredient lists, and instructions
- Responsive layout for desktop and mobile screens

## Tech stack

- [React](https://react.dev/) 18
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) 5
- [Tailwind CSS](https://tailwindcss.com/) 3
- [shadcn/ui](https://ui.shadcn.com/) and Radix UI primitives
- [Lucide React](https://lucide.dev/) for icons
- [TanStack Query](https://tanstack.com/query) for client-side query infrastructure

## Requirements

Install the following before starting:

- Node.js 18 or newer
- npm 9 or newer (or Bun, pnpm, or Yarn if you prefer)
- Git, if cloning the repository from GitHub

You can check your installed versions with:

```sh
node --version
npm --version
```

## Local setup

1. Clone the repository and move into the project directory:

   ```sh
   git clone https://github.com/<your-github-username>/waste-not-cook.git
   cd waste-not-cook
   ```

   Replace `<your-github-username>` with the GitHub account or organization
   that owns the repository.

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite. By default, the project runs at
   [http://localhost:8080](http://localhost:8080).

The development server supports hot module replacement, so edits to the source
files appear in the browser automatically.

## Environment variables

### Current version

No environment variables are required. The current app does not read a `.env`
file, call an external recipe service, or connect to a database.

You can start the project immediately after `npm install` without creating any
additional configuration files.

### Future API integration

The app was structured so the mock data in `src/pages/Index.tsx` can later be
replaced with a recipe provider such as Spoonacular or Edamam. If an API is
added, use Vite's client-side variable convention and keep local values in an
untracked `.env.local` file, for example:

```dotenv
VITE_RECIPE_API_KEY=your_api_key_here
```

This variable is documentation for a future integration and is **not currently
used by the app**. Do not commit real API keys. Vite exposes variables prefixed
with `VITE_` to browser code, so a client-side key should only be used with an
API provider that explicitly supports browser-side use and appropriate key
restrictions. For production secrets, use a server-side or managed backend
integration instead.

## Available scripts

Run these commands from the project root:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:dev` | Create a development-mode production build |
| `npm run preview` | Serve the production build locally for review |
| `npm run lint` | Run ESLint across the project |

To verify a production build locally:

```sh
npm run build
npm run preview
```

## Project structure

```text
.
├── public/                  # Static public files and favicon
├── src/
│   ├── assets/              # Bundled images used by the UI
│   ├── components/          # Ingredient input, recipe card, and detail dialog
│   ├── hooks/               # Reusable React hooks
│   ├── lib/                 # Shared utilities
│   ├── pages/               # Route-level page components
│   ├── App.tsx              # Providers and application routes
│   ├── App.css              # App-level styles
│   └── index.css            # Global styles and design tokens
├── index.html               # Vite HTML entry point and metadata
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript project configuration
└── vite.config.ts           # Vite configuration
```

## Editing recipe data

Until an external API is connected, update the `mockRecipes` collection in
`src/pages/Index.tsx`. Each recipe currently includes:

- `id`, `title`, and `image`
- `readyInMinutes` and `servings`
- `usedIngredientCount` and `missedIngredientCount`
- `usedIngredients` and `missedIngredients`

The detail dialog currently generates illustrative instructions and ingredient
details in `src/components/RecipeModal.tsx`.

## Troubleshooting

- **Port 8080 is already in use:** stop the process using that port, or start
  Vite with another port, such as `npm run dev -- --port 5173`.
- **Dependencies appear out of date:** remove `node_modules` and run
  `npm install` again.
- **The page is blank after a change:** check the browser console and run
  `npm run lint` to catch common source errors.
- **Recipe results are empty:** enter ingredients that match the mock data,
  such as `chicken`, `tomatoes`, `garlic`, or `bell peppers`.

## Deployment

Build the app with `npm run build`, then deploy the generated `dist/` directory
to any static hosting provider that supports single-page applications. Configure
the host to redirect unknown routes to `index.html` if additional client-side
routes are added later.

For Lovable projects, the app can also be published from the project's Share /
Publish flow.

## License

No license has been selected for this project yet. Add a `LICENSE` file before
distributing the code publicly.