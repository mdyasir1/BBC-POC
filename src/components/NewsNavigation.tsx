"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { NavigationData } from "@/types";


export default function NewsNavigation() {
  const pathname = usePathname();
  const [navigationData, setNavigationData] = useState<NavigationData>({
    primaryNav: [],
    secondaryNav: [],
  });

  const isNewsPage = pathname.startsWith("/news");

  
  useEffect(() => {
    async function fetchNavigation() {
      try {
        const res = await fetch("/api/newsNavigation");
        if (!res.ok) throw new Error("Failed to fetch navigation data");
        const data = await res.json();
        setNavigationData(data);
      } catch (error) {
        console.error("Error fetching navigation:", error);
      }
    }

    fetchNavigation();
  }, []);

  return (
    <nav aria-label="News navigation" className="bbc-news-nav">
      
      <div className="bbc-primary-nav">
        <div className="container">
          <ul className="bbc-nav-list">
            {navigationData.primaryNav.map((item) => {
              const isActive =
                item.href === "/news"
                  ? pathname === "/news"
                  : pathname === item.href;

              return (
                <li key={item.id} className="bbc-nav-item">
                  <Link
                    href={item.href ?? "#"}
                    className={`bbc-nav-link ${isActive ? "active" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      
      {isNewsPage && (
        <div className="bbc-secondary-nav">
          <div className="container">
            <ul className="bbc-subnav-list">
              {navigationData.secondaryNav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.id} className="bbc-subnav-item">
                    <Link
                      href={item.href ?? "#"}
                      className={`bbc-subnav-link ${isActive ? "active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
}
