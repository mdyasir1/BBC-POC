"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NewsNavigation from "./NewsNavigation";
import { NavigationData } from "@/types";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSubNav, setShowSubNav] = useState(false);
  const [navigationData, setNavigationData] = useState<NavigationData>({
    primaryNav: [],
    secondaryNav: [],
  });

  const pathname = usePathname();

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const closeSidebar = () => setIsOpen(false);
  const toggleSubNav = (e: React.MouseEvent) => {
    // e.stopPropagation();
    setShowSubNav((prev) => !prev);
  };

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
    <>
      <header className="bbc-header" role="banner">
        <div className="bbc-header-container container-fluid">
          <button
            onClick={toggleSidebar}
            className="bbc-menu-btn"
            aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
          >
            <Image
              src={isOpen ? "/close-icon.svg" : "/sidebar.svg"}
              alt={isOpen ? "Close" : "Menu"}
              width={isOpen ? 22 : 38}
              height={isOpen ? 22 : 30}
            />
          </button>

          <div className="bbc-logo position-absolute start-50">
            <Image
              src="/bbc-logo.svg"
              alt="BBC Logo"
              width={140}
              height={40}
              priority
            />
          </div>

          <div className="bbc-auth-buttons d-none d-md-block">
            <button className="bbc-btn-register me-2">Register</button>
            <button className="bbc-btn-signin me-2">Sign In</button>
          </div>
        </div>
      </header>

      <div className="bbc-header-nav d-none d-md-block">
        <NewsNavigation />
      </div>

      {isOpen && <div className="bbc-overlay" onClick={closeSidebar}></div>}

      <aside
        className={`bbc-sidebar ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
      >
        <div className="bbc-sidebar-search mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search news, topics and more"
          />
        </div>

        <ul className="bbc-sidebar-list">
          {navigationData.primaryNav.map((item) => {
            const isActive = pathname === item.href;
            const isNewsItem = item.id === "news";

            return (
              <li key={item.id} className="bbc-sidebar-item">
                <div
                  className={`bbc-sidebar-link ${
                    isActive ? "active" : ""
                  } d-flex justify-content-between align-items-center`}
                >
                  <Link
                    href={item.href ?? "#"}
                    className="flex-grow-1 text-decoration-none text-dark "
                    onClick={closeSidebar}
                  >
                    {item.label}
                  </Link>

                  {isNewsItem && (
                    <button
                      onClick={toggleSubNav}
                      className="bbc-subnav-toggle"
                      aria-label="Toggle sub-navigation"
                    >
                      <Image
                        src="/down-arrow.svg"
                        alt="Expand"
                        width={15}
                        height={15}
                        className={`bbc-subnav-arrow ${
                          showSubNav ? "rotated" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {isNewsItem && showSubNav && (
                  <ul className="bbc-sidebar-subnav-list">
                    {navigationData.secondaryNav.map((subItem) => {
                      const isSubActive = pathname === subItem.href;
                      return (
                        <li
                          key={subItem.id}
                          className="bbc-sidebar-subnav-item"
                        >
                          <Link
                            href={subItem.href ?? "#"}
                            className={`bbc-sidebar-subnav-link ${
                              isSubActive ? "active" : ""
                            }`}
                            onClick={closeSidebar}
                          >
                            {subItem.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
