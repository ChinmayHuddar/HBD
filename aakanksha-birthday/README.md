# AakankshaBirthday

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.31.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Deploying to GitHub Pages

This repository deploys the app at `https://chinmayhuddar.github.io/HBD/` using GitHub Pages' branch-based publishing; it does not use a GitHub Actions workflow.

1. Run `npm run build:pages` from this project directory. It builds the app and copies `index.html`, the JavaScript/CSS bundles, and images to the repository root.
2. Commit and push the generated root files to `main`.
3. In the repository's **Settings → Pages**, select **Deploy from a branch**, choose `main`, and choose `/(root)` as the folder.

GitHub Pages requires `index.html` at the selected publishing root; `index.js` is not an entry point for Pages. The generated `404.html` copy also lets Angular routes load on direct visits. The account-root URL `https://chinmayhuddar.github.io/` is separate and is not served by this `HBD` repository.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
