import { NextResponse } from "next/server";

export async function GET() {
  const data = [
    {
      categories: [
        {
          id: "world",
          label: "World",
          articles: [
            {
              id: "w1",
              title: "World leaders meet to discuss global peace efforts",
              summary:
                "Diplomats gather in Geneva to renew international peace agreements and strengthen alliances.",
              image:
                "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800&auto=format&fit=crop&q=60",
              author: "Sarah Collins",
              publishedAt: "2025-10-28",
              readTime: "4 min read",
            },
            {
              id: "w2",
              title: "Rising climate impact sparks emergency UN summit",
              summary:
                "UN calls an emergency session after record-breaking floods across multiple countries.",
              image:
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60",
              author: "John Lee",
              publishedAt: "2025-10-29",
              readTime: "3 min read",
            },
          ],
        },
        {
          id: "technology",
          label: "Technology",
          articles: [
            {
              id: "t1",
              title: "AI drives innovation in renewable energy systems",
              summary:
                "Researchers develop advanced AI to optimize clean energy efficiency.",
              image:
                "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60",
              author: "Kevin Brown",
              publishedAt: "2025-10-27",
              readTime: "5 min read",
            },
            {
              id: "t2",
              title:
                "Tech giants collaborate to set new cybersecurity standards",
              summary:
                "Major companies join hands to strengthen global cybersecurity protocols.",
              image:
                "https://images.unsplash.com/photo-1581091012184-5c8af3b59b6f?w=800&auto=format&fit=crop&q=60",
              author: "Lisa Green",
              publishedAt: "2025-10-30",
              readTime: "2 min read",
            },
          ],
        },
        {
          id: "business",
          label: "Business",
          articles: [
            {
              id: "b1",
              title: "Stock markets stabilize after volatile trading week",
              summary:
                "Markets regain strength following strong earnings reports from key sectors.",
              image:
                "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop&q=60",
              author: "James Wright",
              publishedAt: "2025-10-29",
              readTime: "4 min read",
            },
            {
              id: "b2",
              title: "Small businesses embrace AI for operational growth",
              summary:
                "New startups are leveraging automation tools to scale faster than ever.",
              image:
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=60",
              author: "Nina Patel",
              publishedAt: "2025-10-30",
              readTime: "3 min read",
            },
          ],
        },
        {
          id: "health",
          label: "Health",
          articles: [
            {
              id: "h1",
              title: "Experts warn of rising global mental health crisis",
              summary:
                "Healthcare organizations urge governments to invest in early intervention programs.",
              image:
                "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&auto=format&fit=crop&q=60",
              author: "Emily Carter",
              publishedAt: "2025-10-26",
              readTime: "3 min read",
            },
            {
              id: "h2",
              title: "Breakthrough vaccine shows promise against seasonal flu",
              summary:
                "New formula cuts infection rates by 70% in recent clinical trials.",
              image:
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=60",
              author: "Dr. Mark Allen",
              publishedAt: "2025-10-29",
              readTime: "2 min read",
            },
          ],
        },
        {
          id: "sports",
          label: "Sports",
          articles: [
            {
              id: "s1",
              title: "Underdog team secures dramatic championship victory",
              summary:
                "Fans celebrate as the team makes a historic comeback in overtime.",
              image:
                "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=800&auto=format&fit=crop&q=60",
              author: "Alex Morgan",
              publishedAt: "2025-10-30",
              readTime: "4 min read",
            },
            {
              id: "s2",
              title: "Olympic committee introduces new youth sports programs",
              summary:
                "Initiative aims to encourage fitness and inclusivity worldwide.",
              image:
                "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=800&auto=format&fit=crop&q=60",
              author: "Chris Patel",
              publishedAt: "2025-10-28",
              readTime: "3 min read",
            },
          ],
        },
        {
          id: "entertainment",
          label: "Entertainment",
          articles: [
            {
              id: "e1",
              title: "New global film festival celebrates independent creators",
              summary:
                "Directors and artists from over 40 countries gather to showcase new cinema.",
              image:
                "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=800&auto=format&fit=crop&q=60",
              author: "Anna Roberts",
              publishedAt: "2025-10-29",
              readTime: "5 min read",
            },
            {
              id: "e2",
              title: "Streaming platforms expand to emerging markets",
              summary:
                "Companies compete to reach millions of new viewers worldwide.",
              image:
                "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=800&auto=format&fit=crop&q=60",
              author: "Michael Kim",
              publishedAt: "2025-10-30",
              readTime: "3 min read",
            },
          ],
        },
      ],
    },
  ];

  return NextResponse.json(data)
}
