# Contributing to Synoptic

Thanks for considering a contribution.

## Development setup

1. Fork and clone the repository.
2. Install dependencies with `npm install`.
3. Start the development server with `npm run dev`.
4. Open `http://localhost:3000`.

Use a Node.js version compatible with the Next.js version declared in `package.json`.

## Before submitting a change

Run the checks relevant to your change:

```bash
npm run lint
npm run build
```

Please include a clear description of the user-visible behavior that changed. Keep pull requests focused and avoid unrelated formatting or dependency updates.

## Weather data and UI

The current application uses a local demonstration dataset, not a live weather service. Do not describe sample values as real-time observations. If adding a weather provider in the future, document its source, units, update behavior, attribution requirements, and error states. Keep private API credentials out of client-side code and the repository.

## Reporting bugs

When opening an issue, include the browser, operating system, steps to reproduce, expected behavior, and actual behavior. Remove personal information and secrets from screenshots and logs.
