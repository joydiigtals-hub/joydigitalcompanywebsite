import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteConfig";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getPostBySlug, getAllPosts, getPublishedPostSummaries, BlogPostSummary } from "@/lib/blog";
import { notFound } from "next/navigation";
import { marked } from "marked";
import BlogArticleContainer from "@/components/sections/BlogArticleContainer";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);
  if (!post) return {};

  const rawTitle = (post.seoTitle || post.title || "")
    .replace(/\s*\|\s*Joy\s*Digital.*$/i, "")
    .trim();
  const title = rawTitle.length > 42 ? rawTitle.slice(0, 42).trim() : rawTitle;
  const fullTitle = `${title} | Joy Digital`;
  const description = post.metaDescription || post.description;
  const canonical = post.canonicalUrl ? post.canonicalUrl.replace(/https?:\/\/(?!www\.)joydigital\.in/g, SITE_URL) : `${SITE_URL}/blog/${resolvedParams.slug}`;
  const isNoindex = post.robots?.toLowerCase().includes("noindex");
  const isNofollow = post.robots?.toLowerCase().includes("nofollow");

  const rawKeywords: (string | undefined)[] = [
    post.focusKeyword,
    ...(post.tags || []),
    ...(post.secondaryKeywords ? post.secondaryKeywords.split(',').map((k: string) => k.trim()) : [])
  ];
  const blogKeywords: string[] = rawKeywords.filter((k): k is string => Boolean(k));

  return {
    title: title,
    description: description,
    alternates: {
      canonical: canonical,
    },
    keywords: blogKeywords.length > 0 ? blogKeywords : ["Web Development", "SEO Services", "Joy Digital"],
    robots: {
      index: !isNoindex,
      follow: !isNofollow,
    },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "Joy Digital Agency",
      title: post.ogTitle ? (post.ogTitle.includes("Joy Digital") ? post.ogTitle : `${post.ogTitle} | Joy Digital`) : fullTitle,
      description: post.ogDescription || description,
      images: [
        {
          url: post.ogImage || post.image || `${SITE_URL}/assets/images/hero-banner.webp`,
          width: 1200,
          height: 630,
          alt: post.imageAlt || rawTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.twitterTitle ? (post.twitterTitle.includes("Joy Digital") ? post.twitterTitle : `${post.twitterTitle} | Joy Digital`) : fullTitle,
      description: post.twitterDescription || post.ogDescription || description,
      images: [post.twitterImage || post.ogImage || post.image || `${SITE_URL}/assets/images/hero-banner.webp`],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.slug);

  if (!post || post.status === "Draft" || post.status === "Archived") {
    notFound();
  }

  // Compile markdown content to HTML string on the server side
  let rawHtml = await marked(post.content);
  // Ensure tables have responsive overflow wrapper
  rawHtml = rawHtml.replace(/<table(\b[^>]*)>/gi, '<div class="table-responsive-wrapper"><table$1>');
  rawHtml = rawHtml.replace(/<\/table>/gi, '</table></div>');
  const htmlContent = rawHtml;

  // Retrieve lightweight post summaries for related selection (strips heavy markdown content)
  const allPosts = await getPublishedPostSummaries();
  let relatedPosts: BlogPostSummary[] = [];

  if (post.manualRelatedSlugs && post.manualRelatedSlugs.length > 0) {
    const manualMatches = post.manualRelatedSlugs
      .map((s) => allPosts.find((p) => p.slug === s))
      .filter((p): p is BlogPostSummary => Boolean(p) && Boolean(p?.slug && p.slug !== resolvedParams.slug));
    relatedPosts = manualMatches;
  }

  // If autoSuggestRelated is true or not enough manual picks exist, fill remaining up to 3-4 posts
  if (post.autoSuggestRelated !== false && relatedPosts.length < 3) {
    const existingSlugs = new Set([resolvedParams.slug, ...relatedPosts.map((p) => p.slug)]);
    const candidates = allPosts.filter((p) => !existingSlugs.has(p.slug) && p.status !== "Draft" && p.status !== "Archived");

    const scored = candidates.map((c) => {
      let score = 0;
      if (c.category === post.category) score += 5;

      const commonTags = (c.tags || []).filter((t) => (post.tags || []).includes(t));
      score += commonTags.length * 3;

      if (post.focusKeyword && (c.title.toLowerCase().includes(post.focusKeyword.toLowerCase()) || c.description.toLowerCase().includes(post.focusKeyword.toLowerCase()))) {
        score += 4;
      }
      return { post: c, score };
    });

    scored.sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime());
    const suggested = scored.slice(0, 3 - relatedPosts.length).map((s) => s.post);
    relatedPosts = [...relatedPosts, ...suggested];
  }

  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-20 min-w-0 w-full overflow-x-hidden">
        
        {/* Animated layout wrapper holding article details */}
        <BlogArticleContainer 
          post={post} 
          htmlContent={htmlContent} 
          relatedPosts={relatedPosts}
          slug={resolvedParams.slug}
        />

      </main>
      <Footer />
    </>
  );
}
