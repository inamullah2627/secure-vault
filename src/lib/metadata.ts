import type { Metadata } from "next";

const defaultSocialImage = {
  url: "/images/blog/securevault-password-manager-update-2026.webp",
  width: 1672,
  height: 941,
  alt: "SecureVault private offline password manager",
};

type SocialMetadataOptions = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: typeof defaultSocialImage;
};

export function createSocialMetadata({
  title,
  description,
  path,
  type = "website",
  image = defaultSocialImage,
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: "SecureVault",
      locale: "en_US",
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
