import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    primaryNav: [
      { id: "home", label: "Home", href: "/" },
      { id: "news", label: "News", href: "/news" },
      { id: "sport", label: "Sport" },
      { id: "business", label: "Business" },
      { id: "innovation", label: "Innovation" },
      { id: "culture", label: "Culture" },
      { id: "arts", label: "Arts" },
      { id: "travel", label: "Travel" },
      { id: "earth", label: "Earth" },
      { id: "audio", label: "Audio" },
      { id: "video", label: "Video" },
      { id: "live", label: "Live" },
    ],
    secondaryNav: [
      { id: "world", label: "World", href: "/news/world" },
      { id: "technology", label: "Technology", href: "/news/technology" },
      { id: "business", label: "Business", href: "/news/business" },
      { id: "health", label: "Health", href: "/news/health" },
      { id: "sports", label: "Sports", href: "/news/sports" },
      {
        id: "entertainment",
        label: "Entertainment",
        href: "/news/entertainment",
      },
    ],
  };

  return NextResponse.json(data);
}
