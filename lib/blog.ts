import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getDb } from "./mongodb";
import { optimizeImageSrc } from "./imageUtils";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface InternalLinkItem {
  anchorText: string;
  targetUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  lastUpdatedDate?: string;
  category: string;
  author: string;
  image?: string;
  cardImage?: string;
  imageAlt?: string;
  imageCaption?: string;
  tags?: string[];
  content: string;
  views?: number;

  // Display Toggles
  showTableOfContents?: boolean;
  showAuthorInfo?: boolean;
  showFeaturedImage?: boolean;

  // SEO Settings
  seoTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  secondaryKeywords?: string;
  canonicalUrl?: string;
  robots?: string; // "Index, Follow" | "Noindex, Follow" | "Index, Nofollow" | "Noindex, Nofollow"

  // Internal Links & Related
  internalLinks?: InternalLinkItem[];
  autoSuggestRelated?: boolean;
  manualRelatedSlugs?: string[];

  // Author E-E-A-T Information
  authorName?: string;
  authorRole?: string;
  authorBio?: string;
  authorImage?: string;
  authorProfileUrl?: string;

  // FAQ Section
  faqs?: FaqItem[];

  // Social / Open Graph Settings
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;

  // Publishing & Status Settings
  status?: "Published" | "Draft" | "Scheduled" | "Archived";
  scheduledPublishDate?: string;
  seoScore?: number;
  readingTimeMinutes?: number;
}

export type BlogPostSummary = Omit<
  BlogPost,
  | "content"
  | "faqs"
  | "internalLinks"
  | "manualRelatedSlugs"
  | "authorBio"
  | "ogTitle"
  | "ogDescription"
  | "twitterTitle"
  | "twitterDescription"
> & {
  content?: string;
};

// Helper to normalize parsed frontmatter data into BlogPost interface
function normalizePostData(slug: string, data: any, content: string): BlogPost {
  let tags: string[] = [];
  if (Array.isArray(data.tags)) {
    tags = data.tags;
  } else if (typeof data.tags === "string" && data.tags.trim()) {
    tags = data.tags.split(",").map((t: string) => t.trim());
  }

  let internalLinks: InternalLinkItem[] = [];
  if (Array.isArray(data.internalLinks)) {
    internalLinks = data.internalLinks;
  }

  let faqs: FaqItem[] = [];
  if (Array.isArray(data.faqs)) {
    faqs = data.faqs;
  }

  let manualRelatedSlugs: string[] = [];
  if (Array.isArray(data.manualRelatedSlugs)) {
    manualRelatedSlugs = data.manualRelatedSlugs;
  } else if (typeof data.manualRelatedSlugs === "string" && data.manualRelatedSlugs.trim()) {
    manualRelatedSlugs = data.manualRelatedSlugs.split(",").map((s: string) => s.trim());
  }

  const normalizedImage = optimizeImageSrc(data.image || "", 1200);
  const normalizedCardImage = optimizeImageSrc(data.image || "", 600);
  const normalizedOgImage = optimizeImageSrc(data.ogImage || data.image || "", 1200);
  const normalizedTwitterImage = optimizeImageSrc(data.twitterImage || data.ogImage || data.image || "", 1200);
  const normalizedAuthorImage = optimizeImageSrc(data.authorImage || "/assets/images/logo.webp", 200);

  return {
    slug,
    title: data.title || "Untitled",
    description: data.description || "",
    date: data.date || new Date().toISOString().split("T")[0],
    lastUpdatedDate: data.lastUpdatedDate || data.date || "",
    category: data.category || "General",
    author: data.author || data.authorName || "Saravanan L",
    image: normalizedImage,
    cardImage: normalizedCardImage,
    imageAlt: data.imageAlt || data.title || "",
    imageCaption: data.imageCaption || "",
    tags,
    content,

    showTableOfContents: data.showTableOfContents !== false,
    showAuthorInfo: data.showAuthorInfo !== false,
    showFeaturedImage: data.showFeaturedImage !== false,

    seoTitle: data.seoTitle || data.title || "",
    metaDescription: data.metaDescription || data.description || "",
    focusKeyword: data.focusKeyword || "",
    secondaryKeywords: data.secondaryKeywords || "",
    canonicalUrl: data.canonicalUrl || `https://www.joydigital.in/blog/${slug}`,
    robots: data.robots || "Index, Follow",

    internalLinks,
    autoSuggestRelated: data.autoSuggestRelated !== false,
    manualRelatedSlugs,

    authorName: data.authorName || data.author || "Saravanan L",
    authorRole: data.authorRole || "Technical Web Specialist",
    authorBio: data.authorBio || "Digital marketing strategist and Next.js web developer focusing on search optimization and conversion rate growth.",
    authorImage: normalizedAuthorImage,
    authorProfileUrl: data.authorProfileUrl || "https://www.joydigital.in/about",

    faqs,

    ogTitle: data.ogTitle || data.seoTitle || data.title || "",
    ogDescription: data.ogDescription || data.metaDescription || data.description || "",
    ogImage: normalizedOgImage,
    twitterTitle: data.twitterTitle || data.ogTitle || data.seoTitle || data.title || "",
    twitterDescription: data.twitterDescription || data.ogDescription || data.metaDescription || data.description || "",
    twitterImage: normalizedTwitterImage,

    status: data.status || "Published",
    scheduledPublishDate: data.scheduledPublishDate || "",
    seoScore: typeof data.seoScore === "number" ? data.seoScore : undefined,
    readingTimeMinutes: content
      ? Math.max(2, Math.ceil(content.trim().split(/\s+/).length / 220))
      : undefined,
  };
}

function getLocalPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  try {
    const files = fs.readdirSync(BLOG_DIR);

    const posts = files
      .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
      .map((file) => {
        try {
          const slug = file.replace(/\.mdx?$/, "");
          const filePath = path.join(BLOG_DIR, file);
          const fileContent = fs.readFileSync(filePath, "utf-8");
          const { data, content } = matter(fileContent);

          return normalizePostData(slug, data, content);
        } catch (err) {
          console.error(`Error reading or parsing local post file ${file}:`, err);
          return null;
        }
      });
      
    return posts.filter((post): post is BlogPost => post !== null);
  } catch (err) {
    console.error("Error reading local post directory:", err);
    return [];
  }
}

// Helper to get local post by slug
function getLocalPostBySlug(slug: string): BlogPost | null {
  try {
    const normalPath = path.join(BLOG_DIR, `${slug}.md`);
    const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);

    let filePath = "";
    if (fs.existsSync(normalPath)) {
      filePath = normalPath;
    } else if (fs.existsSync(mdxPath)) {
      filePath = mdxPath;
    } else {
      return null;
    }

    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);

    return normalizePostData(slug, data, content);
  } catch (error) {
    console.error(`Error reading local post with slug ${slug}:`, error);
    return null;
  }
}

function withTimeout<T>(promise: Promise<T>, timeoutMs = 1500): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("MongoDB query timeout")), timeoutMs)
    ),
  ]);
}

// GET all posts: Merge MongoDB posts and local posts
export async function getAllPosts(): Promise<BlogPost[]> {
  const localPosts = getLocalPosts();
  let dbPosts: BlogPost[] = [];
  let deletedSlugs: Set<string> = new Set();

  if (process.env.MONGODB_URI) {
    try {
      const db = await withTimeout(getDb(), 1500);
      const blogsCol = db.collection("blogs");

      const dbRecords = await withTimeout(blogsCol.find({ isDeleted: { $ne: true } }).toArray(), 1500);
      dbPosts = dbRecords.map((r) => normalizePostData(r.slug, r, r.content));

      const deletedRecords = await withTimeout(blogsCol.find({ isDeleted: true }, { projection: { slug: 1 } }).toArray(), 1500);
      deletedSlugs = new Set(deletedRecords.map((r) => r.slug));
    } catch (err) {
      console.error("Failed to fetch blog posts from MongoDB within timeout, falling back to local files:", err);
    }
  }

  const mergedMap = new Map<string, BlogPost>();

  for (const post of localPosts) {
    if (!deletedSlugs.has(post.slug)) {
      mergedMap.set(post.slug, post);
    }
  }

  for (const post of dbPosts) {
    mergedMap.set(post.slug, post);
  }

  const posts = Array.from(mergedMap.values());

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// GET post by slug: Check MongoDB first, fallback to local
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (process.env.MONGODB_URI) {
    try {
      const db = await withTimeout(getDb(), 1500);
      const blogsCol = db.collection("blogs");

      const dbRecord = await withTimeout(blogsCol.findOne({ slug }), 1500);
      if (dbRecord) {
        if (dbRecord.isDeleted === true) {
          return null;
        }
        return normalizePostData(dbRecord.slug, dbRecord, dbRecord.content);
      }
    } catch (err) {
      console.error(`Failed to fetch post ${slug} from MongoDB, falling back to local:`, err);
    }
  }

  return getLocalPostBySlug(slug);
}

export function slugifyBlogTerm(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getAllCategories(): Promise<{ name: string; slug: string; count: number }[]> {
  const posts = await getAllPosts();
  const published = posts.filter((p) => p.status !== "Draft" && p.status !== "Archived");
  const catMap = new Map<string, { name: string; slug: string; count: number }>();

  for (const post of published) {
    if (post.category) {
      const slug = slugifyBlogTerm(post.category);
      if (!catMap.has(slug)) {
        catMap.set(slug, { name: post.category, slug, count: 0 });
      }
      catMap.get(slug)!.count++;
    }
  }

  return Array.from(catMap.values()).sort((a, b) => b.count - a.count);
}

export async function getAllTags(): Promise<{ name: string; slug: string; count: number }[]> {
  const posts = await getAllPosts();
  const published = posts.filter((p) => p.status !== "Draft" && p.status !== "Archived");
  const tagMap = new Map<string, { name: string; slug: string; count: number }>();

  for (const post of published) {
    const tags = post.tags || [];
    for (const tag of tags) {
      if (tag && tag.trim()) {
        const trimmed = tag.trim();
        const slug = slugifyBlogTerm(trimmed);
        if (!tagMap.has(slug)) {
          tagMap.set(slug, { name: trimmed, slug, count: 0 });
        }
        tagMap.get(slug)!.count++;
      }
    }
  }

  return Array.from(tagMap.values()).sort((a, b) => b.count - a.count);
}

export async function getPostsByCategory(categorySlug: string): Promise<{ name: string; slug: string; posts: BlogPost[] } | null> {
  const posts = await getAllPosts();
  const published = posts.filter((p) => p.status !== "Draft" && p.status !== "Archived");

  let matchedName = "";
  for (const post of published) {
    if (post.category && slugifyBlogTerm(post.category) === categorySlug) {
      matchedName = post.category;
      break;
    }
  }

  if (!matchedName) return null;

  const filtered = published.filter((p) => slugifyBlogTerm(p.category || "") === categorySlug);
  return { name: matchedName, slug: categorySlug, posts: filtered };
}

export async function getPostsByTag(tagSlug: string): Promise<{ name: string; slug: string; posts: BlogPost[] } | null> {
  const posts = await getAllPosts();
  const published = posts.filter((p) => p.status !== "Draft" && p.status !== "Archived");

  let matchedName = "";
  for (const post of published) {
    const tags = post.tags || [];
    for (const tag of tags) {
      if (slugifyBlogTerm(tag) === tagSlug) {
        matchedName = tag;
        break;
      }
    }
    if (matchedName) break;
  }

  if (!matchedName) return null;

  const filtered = published.filter((p) => (p.tags || []).some((t) => slugifyBlogTerm(t) === tagSlug));
  return { name: matchedName, slug: tagSlug, posts: filtered };
}

/**
 * Strips heavy markdown content and secondary fields for lightweight listing payloads.
 */
export function toPostSummary(post: BlogPost): BlogPostSummary {
  const clone: Partial<BlogPost> = { ...post };
  delete clone.content;
  delete clone.faqs;
  delete clone.internalLinks;
  delete clone.manualRelatedSlugs;
  delete clone.authorBio;
  delete clone.ogTitle;
  delete clone.ogDescription;
  delete clone.twitterTitle;
  delete clone.twitterDescription;
  return clone as BlogPostSummary;
}

export async function getAllPostSummaries(): Promise<BlogPostSummary[]> {
  const posts = await getAllPosts();
  return posts.map(toPostSummary);
}

export async function getPublishedPostSummaries(limit?: number): Promise<BlogPostSummary[]> {
  const posts = await getAllPosts();
  const published = posts
    .filter((p) => p.status !== "Draft" && p.status !== "Archived")
    .map(toPostSummary);
  return typeof limit === "number" ? published.slice(0, limit) : published;
}

export async function getPostSummariesByCategory(
  categorySlug: string
): Promise<{ name: string; slug: string; posts: BlogPostSummary[] } | null> {
  const result = await getPostsByCategory(categorySlug);
  if (!result) return null;
  return { ...result, posts: result.posts.map(toPostSummary) };
}

export async function getPostSummariesByTag(
  tagSlug: string
): Promise<{ name: string; slug: string; posts: BlogPostSummary[] } | null> {
  const result = await getPostsByTag(tagSlug);
  if (!result) return null;
  return { ...result, posts: result.posts.map(toPostSummary) };
}
