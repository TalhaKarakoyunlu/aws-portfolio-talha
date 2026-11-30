# CloudFront setup for prerendered pages

`pnpm build` writes one HTML file per route (`dist/about/index.html`,
`dist/projects/<slug>/index.html`, ...) plus `dist/404.html`. Two one-time
CloudFront changes let the site serve them. Until both are done the site keeps
working exactly as before (every path falls back to `/index.html` and React
renders the right page), it just doesn't get per-page HTML or real 404s yet.

Do them in this order:

1. **Attach the URL rewrite function.**
   CloudFront console → Functions → Create function → paste
   `cloudfront-rewrite.js` → Publish. Then open the distribution →
   Behaviors → Default (`*`) → Edit → Function associations →
   Viewer request → CloudFront Functions → pick the function → Save.

2. **Serve a real 404.**
   Distribution → Error pages. Edit the existing custom error responses for
   403 and 404 (they currently return `/index.html` with 200) so both return
   `/404.html` with HTTP response code **404**.

3. Invalidate `/*` once, or just push to `main`.

Check: `curl -I https://portfolio.talhakarakoyunlu.com/projects/pixie`
should be 200, and `curl -I https://portfolio.talhakarakoyunlu.com/nope`
should be 404.
