import { ImageResponse } from "next/og";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

// Simple API key validation (will be replaced with database)
function validateApiKey(apiKey: string | null): boolean {
  // For demo, accept any non-empty key
  // In production, validate against database
  return !!apiKey && apiKey.length > 0;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const apiKey = request.headers.get("x-api-key") || searchParams.get("api_key");

  // Check API key for non-demo usage
  const isDemo = searchParams.get("demo") === "true";
  if (!isDemo && !validateApiKey(apiKey)) {
    return NextResponse.json(
      {
        error: "Invalid or missing API key",
        message: "Please provide a valid API key in the x-api-key header or api_key parameter",
        docs: "/docs",
      },
      { status: 401 }
    );
  }

  const title = searchParams.get("title") || "Hello World";
  const description = searchParams.get("description") || "";
  const bg = searchParams.get("bg") || "#6366f1";
  const color = searchParams.get("color") || "#ffffff";
  const width = parseInt(searchParams.get("width") || "1200");
  const height = parseInt(searchParams.get("height") || "630");
  const fontSize = searchParams.get("fontSize") || "64px";
  const author = searchParams.get("author") || "";
  const logo = searchParams.get("logo") || "";
  const template = searchParams.get("template") || "default";

  // Validate dimensions
  if (width > 2000 || height > 2000) {
    return NextResponse.json(
      { error: "Maximum dimensions are 2000x2000" },
      { status: 400 }
    );
  }

  // Template-based generation
  let templateStyles: React.CSSProperties = {};
  let templateContent: { title: string; description: string } = { title: "", description: "" };

  switch (template) {
    case "blog":
      templateStyles = {
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "60px",
      };
      templateContent = {
        title: title || "Blog Post Title",
        description: description || "A brief description of your blog post",
      };
      break;
    case "product":
      templateStyles = {
        background: "#f8fafc",
        color: "#1e293b",
        padding: "40px",
      };
      templateContent = {
        title: title || "Product Name",
        description: description || "Product description and key features",
      };
      break;
    case "social":
      templateStyles = {
        background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        padding: "40px",
      };
      templateContent = {
        title: title || "Check this out!",
        description: description || "Share on social media",
      };
      break;
    default:
      templateStyles = { background: bg, padding: "40px" };
      templateContent = { title, description };
  }

  return new ImageResponse(
    (
      <div
        style={{
          ...templateStyles,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          boxSizing: "border-box",
        }}
      >
        {logo && (
          <img
            src={logo}
            alt="logo"
            style={{
              width: "80px",
              height: "80px",
              marginBottom: "20px",
              borderRadius: "16px",
            }}
          />
        )}
        <h1
          style={{
            color: color,
            fontSize: fontSize,
            textAlign: "center",
            margin: 0,
            lineHeight: 1.2,
            maxWidth: "90%",
            wordWrap: "break-word",
          }}
        >
          {templateContent.title}
        </h1>
        {templateContent.description && (
          <p
            style={{
              color: color,
              fontSize: "24px",
              textAlign: "center",
              margin: "20px 0 0 0",
              opacity: 0.8,
              maxWidth: "80%",
            }}
          >
            {templateContent.description}
          </p>
        )}
        {author && (
          <p
            style={{
              color: color,
              fontSize: "18px",
              position: "absolute",
              bottom: "40px",
              right: "40px",
              margin: 0,
              opacity: 0.6,
            }}
          >
            {author}
          </p>
        )}
      </div>
    ),
    {
      width,
      height,
    }
  );
}
