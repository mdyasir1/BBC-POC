"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { NavigationData } from "@/types";

export default function FooterNewsNavigation() {
  const pathname = usePathname();
  const [navigationData, setNavigationData] = useState<NavigationData>({
    primaryNav: [],
    secondaryNav: [],
  });

  useEffect(() => {
    async function fetchNavigation() {
      try {
        const res = await fetch("/api/newsNavigation"); 
        if (!res.ok) throw new Error("Failed to load navigation");
        const data = await res.json();
        setNavigationData(data);
      } catch (error) {
        console.error("Error fetching navigation:", error);
      }
    }

    fetchNavigation();
  }, []);

  return (
    <nav aria-label="Footer news navigation" className="bbc-footer-nav">
      <ul className="bbc-footer-nav-list d-flex flex-wrap justify-content-start gap-3 list-unstyled">
        {navigationData.primaryNav.map((item) => {
          const isActive =
            item.href === "/news"
              ? pathname === "/news"
              : pathname === item.href;

          return (
            <li key={item.id}>
              <Link
                href={item.href ?? "#"}
                className={`bbc-footer-nav-link ${
                  isActive ? "active" : ""
                } text-decoration-none fw-semibold`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
