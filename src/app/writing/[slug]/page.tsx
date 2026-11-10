import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { ArticleDocument } from "@/components/writing/article-document";
import { getWritingArticle, getWritingArticles } from "@/content/writing";

type WritingArticleProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getWritingArticles().map(({ slug }) => ({ slug }));
}

async function readArticle(params: WritingArticleProps["params"]) {
  const { slug } = await params;
  const article = getWritingArticle(slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: WritingArticleProps): Promise<Metadata> {
  const article = await readArticle(params);
  return { title: article.title, description: article.summary };
}

export default async function WritingArticlePage({ params }: WritingArticleProps) {
  const article = await readArticle(params);
  return <div className="interior-page"><Container><ArticleDocument article={article} /></Container></div>;
}
