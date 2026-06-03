import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Verify Lemon Squeezy webhook signature
function verifySignature(payload: string, signature: string, secret: string): boolean {
  const hmac = crypto.createHmac("sha256", secret);
  const digest = hmac.update(payload).digest("hex");
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  );
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.text();
    const signature = request.headers.get("x-signature") || "";
    const webhookSecret = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET;

    // Verify webhook signature in production
    if (webhookSecret && !verifySignature(payload, signature, webhookSecret)) {
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 401 }
      );
    }

    const event = JSON.parse(payload);
    const { meta, data } = event;

    // Handle different event types
    switch (meta.event_name) {
      case "order_created":
        // Payment successful
        console.log("Order created:", data.id);
        // Here you would:
        // 1. Save the order to your database
        // 2. Generate an API key for the user
        // 3. Send a welcome email
        break;

      case "subscription_created":
        // New subscription
        console.log("Subscription created:", data.id);
        // Save subscription to database
        break;

      case "subscription_updated":
        // Subscription updated (plan change, etc.)
        console.log("Subscription updated:", data.id);
        break;

      case "subscription_cancelled":
        // Subscription cancelled
        console.log("Subscription cancelled:", data.id);
        // Update user's subscription status
        break;

      case "subscription_resumed":
        // Subscription resumed
        console.log("Subscription resumed:", data.id);
        break;

      case "subscription_expired":
        // Subscription expired
        console.log("Subscription expired:", data.id);
        // Revoke API key access
        break;

      default:
        console.log("Unhandled event:", meta.event_name);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
