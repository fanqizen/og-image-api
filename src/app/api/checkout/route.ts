import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { variantId, email, name } = body;

    if (!variantId) {
      return NextResponse.json(
        { error: "variantId is required" },
        { status: 400 }
      );
    }

    // Lemon Squeezy checkout URL
    // In production, you would use the Lemon Squeezy API to create a checkout
    // For now, we'll redirect to a demo checkout page
    
    const checkoutUrl = `https://store.lemonsqueezy.com/checkout/buy/${variantId}`;
    
    // Add custom data to the checkout
    const url = new URL(checkoutUrl);
    if (email) url.searchParams.set("checkout[email]", email);
    if (name) url.searchParams.set("checkout[name]", name);
    url.searchParams.set("checkout[custom][user_id]", "demo-user");

    return NextResponse.json({ url: url.toString() });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout" },
      { status: 500 }
    );
  }
}
