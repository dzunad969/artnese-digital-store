// Integration scaffold only.
// Implement using ToyyibPay's current official API specification after merchant approval.
// Keep credentials in Netlify environment variables; never expose them to the browser.
exports.handler = async () => ({
  statusCode: 501,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    error: "ToyyibPay checkout is not configured yet.",
    nextStep: "Configure merchant credentials and implement server-side bill creation and callback verification."
  })
});
