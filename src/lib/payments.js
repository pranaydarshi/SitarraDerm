/**
 * payments.js — Demo-safe version
 * Backend is not running; all API calls are mocked locally so the
 * booking flow works end-to-end for the client demo.
 */

// Stub – no real backend in demo
export const paymentsApi = {
  config: () =>
    Promise.resolve({
      deposit_amount: 50000, // ₹500 in paise
      currency: "INR",
      demo_mode: true,
      key_id: "",
    }),
  createOrder: () =>
    Promise.resolve({
      order_id: `order_demo_${Math.random().toString(36).slice(2, 14)}`,
      amount: 50000,
      currency: "INR",
      demo_mode: true,
    }),
  verify: (payload) =>
    Promise.resolve({ success: true, ...payload }),
};

/**
 * Opens Razorpay Checkout and resolves with verification response.
 * In demo_mode (no live keys) it skips the real checkout and
 * simulates a successful payment so the booking flow completes.
 */
export async function startRazorpayCheckout({
  order,
  customer,
  onSuccess,
  onDismiss,
  onError,
}) {
  // Always demo path for now (no backend)
  if (order?.demo_mode !== false) {
    try {
      const verified = await paymentsApi.verify({
        razorpay_order_id: order?.order_id || `order_demo_${Date.now()}`,
        razorpay_payment_id: `pay_demo_${Math.random().toString(36).slice(2, 14)}`,
        razorpay_signature: "demo_signature",
      });
      onSuccess?.(verified);
    } catch (err) {
      onError?.(err);
    }
    return;
  }

  if (typeof window === "undefined" || !window.Razorpay) {
    onError?.(new Error("Razorpay checkout script not loaded"));
    return;
  }

  const rzp = new window.Razorpay({
    key: order.key_id,
    amount: order.amount,
    currency: order.currency,
    name: "Lumière Dermatology",
    description: "Consultation deposit",
    order_id: order.order_id,
    prefill: {
      name: customer?.name || "",
      email: customer?.email || "",
      contact: customer?.phone || "",
    },
    theme: { color: "#1F211F" },
    modal: {
      ondismiss: () => onDismiss?.(),
    },
    handler: async (response) => {
      try {
        const verified = await paymentsApi.verify({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });
        onSuccess?.(verified);
      } catch (err) {
        onError?.(err);
      }
    },
  });

  rzp.on("payment.failed", (resp) => {
    onError?.(new Error(resp?.error?.description || "Payment failed"));
  });

  rzp.open();
}
