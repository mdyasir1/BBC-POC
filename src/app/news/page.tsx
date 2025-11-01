"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Article, Category } from "@/types";



export default function NewsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch("/api/news");
        if (!res.ok) throw new Error("Failed to fetch news data");

        const data = await res.json();
        setCategories(data[0].categories);
      } catch (error) {
        console.error("Error fetching news data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, []);

  if (loading) {
    return <p className="text-center mt-5">Loading news...</p>;
  }

  if (!categories.length) {
    return <p className="text-center mt-5 text-muted">No news available.</p>;
  }


  const latest: Article[] = categories.flatMap((cat) =>
    cat.articles.map((a) => ({ ...a, category: cat.label }))
  );

  return (
    <main className="bbc-news">
      
      <section className="bbc-section container">
        <h4 className="bbc-section-title">Top Stories</h4>
        <div className="row g-4">
          {categories.slice(0, 3).map((category) =>
            category.articles.slice(0, 1).map((article) => (
              <div key={article.id} className="col-md-4">
                <article className="bbc-article-card">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={500}
                    height={300}
                    className="bbc-article-img"
                    unoptimized
                  />
                  <div className="bbc-article-body">
                    <p className="bbc-category">{category.label}</p>
                    <h6 className="bbc-article-title">{article.title}</h6>
                    <p className="bbc-summary">{article.summary}</p>
                  </div>
                </article>
              </div>
            ))
          )}
        </div>
      </section>

      
      <section className="bbc-section container">
        <h4 className="bbc-section-title">Latest Updates</h4>
        <div className="row g-4">
          {latest.slice(0, 6).map((article) => (
            <div key={article.id} className="col-md-4 col-sm-6">
              <article className="bbc-article-card h-100">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={400}
                  height={250}
                  className="bbc-article-img"
                  unoptimized
                />
                <div className="bbc-article-body">
                  <p className="bbc-category">{article.category}</p>
                  <h6 className="bbc-article-title">{article.title}</h6>
                  <p className="bbc-summary">{article.summary}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
