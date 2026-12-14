# Security policy

## Reporting a vulnerability

Report a security problem through GitHub private vulnerability reporting:

https://github.com/shinarugrok-a11y/Gutenberg-virtual-library/security/advisories/new

There is no security mailing list and no personal contact address. Please use the form above. The maintainer is [@shinarugrok-a11y](https://github.com/shinarugrok-a11y).

Until that form is enabled in the repository settings, a private report cannot be filed. The maintainer turns it on under **Settings → Code security → Private vulnerability reporting**. Do not open a public issue for an unpublished vulnerability.

Include the commit or version, what you expected, and what happened. Please give the maintainer time to respond before any public write-up.

## Supported versions

No release is tagged yet. The supported line is the default branch, `main`.

## What this app stores

Night Desk keeps reading position, ink, and margin notes in the browser (`localStorage`). Music files the listener chooses stay on the device and are not uploaded. Book text is fetched from Project Gutenberg when a book is opened. Translation models are downloaded by the browser from Hugging Face and jsDelivr.

A flaw that lets a page read another origin's storage, or that sends a reader's notes or files off the device, is in scope. Questions about a Project Gutenberg text's copyright belong in a normal issue, not a vulnerability report.
