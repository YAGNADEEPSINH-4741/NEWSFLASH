import NewsFeed from '@/components/news-feed';
import prisma from '@/lib/prisma';
import { Article } from '@prisma/client';

async function getArticles(): Promise<Article[]> {
  try {
    // This attempts to fetch all articles from the database.
    const articles = await prisma.article.findMany({
      orderBy: {
        createdAt: 'desc', // Show the newest articles first
      },
    });
    return articles;
  } catch (error) {
    // If there's ANY error connecting to or querying the database,
    // it will be caught here.
    console.error("Failed to fetch articles:", error);
    // Instead of crashing, we return an empty array.
    // This allows the page to still render, and the NewsFeed component
    // will correctly show the "No News Published" message.
    return [];
  }
}

export default async function Home() {
  // We call the safe, error-handled function to get the articles.
  const articles = await getArticles();
  
  // We pass the articles (either the data or an empty array) to the component.
  return <NewsFeed articles={articles} />;
}