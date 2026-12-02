import type { BlogPost } from "@/content/blog-posts";

const siteUrl = "https://secure-vault-password-notes.vercel.app";
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

export function faqStructuredData(
  faqs: ReadonlyArray<ReadonlyArray<string> | { question: string; answer: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => {
      const question = "question" in faq ? faq.question : faq[0];
      const answer = "answer" in faq ? faq.answer : faq[1];

      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      };
    }),
  };
}

export function homeStructuredData(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "SecureVault",
        url: siteUrl,
        logo: `${siteUrl}/icons/icon-512.png`,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "SecureVault",
        url: siteUrl,
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        name: "SecureVault",
        url: `${siteUrl}/app`,
        applicationCategory: "SecurityApplication",
        applicationSubCategory: "Password manager",
        operatingSystem: "Any operating system with a modern web browser",
        description: "A private, local-first password manager that encrypts passwords and private information on your device.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function blogStructuredData(posts: BlogPost[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/blog#webpage`,
        url: `${siteUrl}/blog`,
        name: "Password Security Guides | SecureVault Blog",
        description: "Clear, practical guides about strong passwords, password managers, online privacy and staying safe online.",
        isPartOf: { "@id": websiteId },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        ],
      },
      {
        "@type": "ItemList",
        name: "SecureVault password security guides",
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    ],
  };
}

export function articleStructuredData(post: BlogPost): Record<string, unknown> {
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: post.title,
        description: post.summary,
        url: articleUrl,
        mainEntityOfPage: { "@id": articleUrl },
        image: post.featuredImage ? `${siteUrl}${post.featuredImage.src}` : undefined,
        dateModified: "2026-11-24",
        author: {
          "@type": "Person",
          name: post.author.name,
        },
        publisher: { "@id": organizationId },
        articleSection: post.category,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
        ],
      },
    ],
  };
}
