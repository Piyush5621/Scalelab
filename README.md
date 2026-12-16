# ScaleLab · System Design

An interactive React classroom with 20 guided lessons and exercises across 48 chapters. Notes and progress stay in the visitor's browser and are specific to each domain.

## Local build

Run `npm ci`, then `npm run build`. Serve the output with `python3 -m http.server 8080 --directory dist`.

## Publish

Push this folder to a GitHub repository with main as its default branch. In [Vercel](https://vercel.com/new), import the repository and deploy from the repository root. The build configuration is in vercel.json. No API keys are required.

Verify that main is the production branch. Push or merge changes there to publish them. Check the Vercel deployment log against the GitHub commit hash. Test the production address while signed out to confirm public access.
