export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
  category: string;
  publishedAt: string;
}

export interface RawArticle {
  id: string;
  title: string;
  summary: string;
  image: string;
  author: string;
  publishedAt: string;
  readTime: string;
}

export interface Article extends RawArticle {
  category: string;
}

export interface Category {
  id: string;
  label: string;
  articles: RawArticle[];
}


export interface NavItem {
  id: string;
  label: string;
  href?: string;
}

export interface NavigationData {
  primaryNav: NavItem[];
  secondaryNav: NavItem[];
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
}

export interface NavigationData {
  primaryNav: NavItem[];
  secondaryNav: NavItem[];
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
}

export interface NavigationData {
  primaryNav: NavItem[];
  secondaryNav: NavItem[];
}
