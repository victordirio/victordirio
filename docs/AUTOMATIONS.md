# Automations

## Contribution snake

The workflow in `.github/workflows/snake.yml` generates contribution snake SVGs into the `output`
branch. It only requests write access for repository contents.

Requirements:

- Repository Actions must be enabled.
- The workflow must be allowed to create and update the `output` branch.
- Generated images are referenced from `output/` through the raw GitHub URL.

## Statistics

GitHub statistics are rendered through public read-only services. A service dependency failure
does not prevent the README from loading, but it should be replaced if reliability becomes an issue.

## Secrets

No secrets are currently required. Do not add GitHub tokens to files or workflow variables unless
a specific automation explicitly requires private data.
