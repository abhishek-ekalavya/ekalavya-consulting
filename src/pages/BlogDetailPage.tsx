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
        <div className="max-w-md mx-auto border border-[#1E293B] bg-[#0F172A] p-8 rounded-lg">
          <h1 className="font-cinzel text-2xl font-bold text-white mb-4">DISPATCH NOT FOUND</h1>
          <p className="text-sm text-white/70 mb-6 font-mono">
            The requested dossier does not exist in the field intelligence archive.
          </p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 rounded bg-[#00FF88] px-6 py-3 font-mono text-xs font-bold text-[#0A1931] hover:bg-[#00ba76] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>RETURN TO FIELD DISPATCHES</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[#0A1931] text-white py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Navigation: Back to Blogs */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/blogs"
            className="group inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider
