import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// In-memory storage for demo (replace with database in production)
const apiKeys: Map<string, { userId: string; plan: string; createdAt: Date; usage: number }> = new Map();

// Generate a random API key
function generateApiKey(): string {
  return `og_${crypto.randomBytes(32).toString("hex")}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, plan = "free" } = body;

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    // Check if user already has an API key
    for (const [key, value] of apiKeys.entries()) {
      if (value.userId === userId) {
        return NextResponse.json({
          apiKey: key,
          plan: value.plan,
          usage: value.usage,
        });
      }
    }

    // Generate new API key
    const apiKey = generateApiKey();
    apiKeys.set(apiKey, {
      userId,
      plan,
      createdAt: new Date(),
      usage: 0,
    });

    return NextResponse.json({
      apiKey,
      plan,
      usage: 0,
    });
  } catch (error) {
    console.error("API key creation error:", error);
    return NextResponse.json(
      { error: "Failed to create API key" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get("key");

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is required" },
        { status: 400 }
      );
    }

    const keyData = apiKeys.get(apiKey);
    if (!keyData) {
      return NextResponse.json(
        { error: "Invalid API key" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      valid: true,
      plan: keyData.plan,
      usage: keyData.usage,
      createdAt: keyData.createdAt,
    });
  } catch (error) {
    console.error("API key validation error:", error);
    return NextResponse.json(
      { error: "Failed to validate API key" },
      { status: 500 }
    );
  }
}
