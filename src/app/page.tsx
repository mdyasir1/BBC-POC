"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NewsItem } from "@/types";



export default function HomePage() {
  const [featured, setFeatured] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/HomePageData"); 
        const data = await res.json();
        setFeatured(data.featured);
      } catch (error) {
        console.error("Error fetching homepage data:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p className="text-center my-5">Loading...</p>;

  return (
    <main className="bbc-home">
      
      <section className="bbc-featured container">
        <div className="row g-3">
          <div className="col-lg-6 col-12">
            {featured?.[0] && (
              <article className="bbc-featured-main">
                <Image
                  src={featured[0].image}
                  alt={featured[0].title}
                  width={800}
                  height={450}
                  className="bbc-featured-img"
                  loading="lazy"
                  unoptimized
                />
                <div className="bbc-featured-body">
                  <p className="bbc-category">{featured[0].category}</p>
                  <h3 className="bbc-featured-title">{featured[0].title}</h3>
                  <p className="bbc-summary">{featured[0].summary}</p>
                </div>
              </article>
            )}
          </div>

          <div className="col-lg-6 col-12">
            <div className="row g-3">
              {featured?.slice(1).map((item) => (
                <div key={item.id} className="col-md-6 col-12">
                  <article className="bbc-featured-card h-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={250}
                      className="bbc-featured-img"
                      loading="lazy"
                      unoptimized
                    />
                    <div className="bbc-featured-body">
                      <p className="bbc-category">{item.category}</p>
                      <h6 className="bbc-featured-subtitle">{item.title}</h6>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
