# 特殊選才資源網

A static resource website served by Caddy.

## Run locally

Install Caddy, then run this command from the project root.

```sh
caddy run --config Caddyfile
```

Open http://localhost:8080. Pages live in `src/html` and folders serve their
`index.html` automatically, such as `/experience/`.

To stop the server, press Ctrl+C.

## Project layout

- `Caddyfile` contains the server configuration.
- `src/html/` contains the HTML, CSS, JavaScript, and other site assets.
