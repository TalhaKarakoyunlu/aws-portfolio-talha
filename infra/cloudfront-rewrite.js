// CloudFront Function (viewer request, runtime cloudfront-js-2.0).
// Maps clean URLs to the prerendered files that `pnpm build` writes:
//   /projects/pixie   -> /projects/pixie/index.html
//   /about/           -> /about/index.html
// Requests for real files (anything with an extension) pass through untouched.
// eslint-disable-next-line no-unused-vars -- invoked by the CloudFront runtime
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  } else if (!uri.split('/').pop().includes('.')) {
    request.uri = uri + '/index.html';
  }

  return request;
}
