import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Crosshair, HelpCircle, ChevronDown, ChevronUp, Share2, Check, Clock, Calendar } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogs';

interface BlogDetailPageProps {
  onLockTarget: () => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ onLockTarget }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({ 0: true });

  const post: BlogPost | undefined = BLOG_POSTS.find((p) => p.slug === slug);

  // Dynamic SEO and FAQ JSON-LD injection
  useEffect(() => {
    if (!post) return;

    // 1. Set document title
    document.title = post.metaTitle;

    // 2. Set meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', post.metaDesc);

    // 3. Set canonical URL
    const canonicalUrl = `https://www.ekalavyaconsulting.com/blogs/${post.slug}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 4. Inject FAQ JSON-LD
    const scriptId = 'blog-faq-schema';
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = scriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(post.faqJson);

    return () => {
      // Clean up FAQ script on unmount
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [post]);

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0A1931] py-20 px-4 flex items-center justify-center text-center">
        <div className="max-w-md mx
