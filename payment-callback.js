// Payment callback endpoint scaffold.
// Before issuing a download, verify the transaction with ToyyibPay server-side,
// validate the bill/order mapping and amount, and make delivery idempotent.
exports.handler = async () => ({
  statusCode: 501,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    error: "Payment callback verification is not configured yet."
  })
});
