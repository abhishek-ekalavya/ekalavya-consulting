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

