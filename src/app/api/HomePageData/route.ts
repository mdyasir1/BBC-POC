import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    featured: [
      {
        id: 1,
        title: "China and US leaders hold talks on global cooperation",
        summary:
          "The two powers aim to find common ground on climate and trade as tensions ease.",
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=60",
        category: "World",
        publishedAt: "2025-10-30",
      },
      {
        id: 2,
        title: "Scientists unveil breakthrough in renewable battery design",
        summary:
          "New eco-friendly technology promises longer-lasting storage for solar power.",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=60",
        category: "Technology",
        publishedAt: "2025-10-29",
      },
      {
        id: 3,
        title: "Global art fair celebrates creativity and diversity",
        summary:
          "Artists from over 50 countries showcase innovation through visual expression.",
        image:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&auto=format&fit=crop&q=60",
        category: "Culture",
        publishedAt: "2025-10-29",
      },
    ],
  };

  return NextResponse.json(data);
}
