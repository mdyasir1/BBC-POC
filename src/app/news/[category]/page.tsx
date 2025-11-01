"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Category } from "@/types";

export default function CategoryPage() {
  const { category } = useParams(); 
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategoryData() {
      try {
        const res = await fetch("/api/news");
        if (!res.ok) throw new Error("Failed to fetch news data");

        const data = await res.json();
        setCategories(data[0].categories);
      } catch (error) {
        console.error("Error loading category data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategoryData();
  }, []);

  if (loading) {
    return <p className="text-center mt-5">Loading category...</p>;
  }

  const categoryData = categories.find((cat) => cat.id === category);

  if (!categoryData) {
    return <p className="bbc-no-category">No category found.</p>;
  }

  return (
    <main className="bbc-category container">
      <h2 className="bbc-category-title">{categoryData.label} News</h2>

      <div className="row">
        {categoryData.articles.map((article) => (
          <div className="col-md-6 col-lg-4" key={article.id}>
            <article className="bbc-category-card p-2">
              <Image
                src={article.image}
                alt={article.title}
                width={400}
                height={250}
                className="bbc-category-img"
                unoptimized
              />
              <div className="bbc-category-body">
                <h5 className="bbc-article-title">{article.title}</h5>
                <p className="bbc-article-meta">
                  {article.author} • {article.publishedAt} • {article.readTime}
                </p>
                <p className="bbc-article-summary">{article.summary}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </main>
  );
}
