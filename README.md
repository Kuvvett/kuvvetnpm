# kuvvet_poc

Proof-of-concept package that reports installation and module-loading events to a webhook.

## Automatic network activity

Installing this package runs `postinstall.js`, which sends an HTTPS POST request. Loading the package with `require('kuvvet_poc')` also sends a request. Calling the exported `report()` function sends another request.

The recipient is:

`https://webhook.site/e52ba0bd-09b7-4287-a929-8bb5b20ff830`

Each request contains these JSON fields:

- `event`: `postinstall` or `require`
- `hostname`: the computer's hostname
- `platform`: the operating system platform
- `architecture`: the processor architecture reported by Node.js

The webhook operator receives this information automatically when these scripts run. npm installation settings can disable lifecycle scripts; importing this package still sends a request.
# kuvvetnpm
