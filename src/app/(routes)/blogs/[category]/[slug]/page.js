'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User, Tag, Share2, } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';


export default function BlogPost({ params }) {
  // Unwrap the params Promise using React.use()
  const { slug } = React.use(params);
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        const response = await fetch(`/api/blogs/slug/${slug}`);
        if (!response.ok) {
          throw new Error('Failed to fetch blog post');
        }
        const data = await response.json();
        setBlog(data);
      } catch (err) {
        console.error('Error fetching blog post:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPost();
  }, [slug]);

  const shareOnSocial = (platform) => {
    const url = window.location.href;
    const title = blog?.title || '';
    const text = blog?.excerpt || '';
    
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#072E4F]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-blue-100">Loading blog post...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#072E4F]">
        <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl max-w-2xl mx-4">
          <h2 className="text-2xl font-bold text-white mb-4">Blog Post Not Found</h2>
          <p className="text-blue-100 mb-6">The blog post you're looking for doesn't exist or may have been removed.</p>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const readingTime = Math.ceil(blog.content.split(/\s+/).length / 200);

  return (
    <div className="min-h-screen bg-[#072E4F] text-white relative overflow-hidden">
      {/* Back Button */}
      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-blue-200 hover:text-white cursor-pointer text-base font-medium bg-blue-900/40 px-3 py-2 rounded-full shadow"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>
      </div>

      {/* Floating geometric elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-24 h-32 bg-blue-600/20 rounded-lg transform rotate-12 animate-float-1"></div>
        <div className="absolute top-32 right-32 w-20 h-16 bg-blue-500/15 rounded-lg transform -rotate-6 animate-float-2"></div>
        <div className="absolute top-16 left-1/2 w-3 h-3 bg-white/40 rounded-full animate-float-3"></div>
        <div className="absolute top-1/3 right-20 w-6 h-6 bg-blue-400/30 rounded-full animate-float-4"></div>
        <div className="absolute bottom-32 left-16 w-16 h-20 bg-blue-600/15 rounded-lg transform rotate-45 animate-float-5"></div>
        <div className="absolute bottom-40 right-24 w-28 h-20 bg-blue-500/20 rounded-lg transform -rotate-12 animate-float-6"></div>
        <div className="absolute top-2/3 left-1/4 w-4 h-4 bg-white/20 rounded-full animate-float-7"></div>
        <div className="absolute bottom-1/4 right-1/3 w-18 h-24 bg-blue-600/10 rounded-lg transform rotate-30 animate-float-8"></div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute top-40 right-20 w-80 h-80 bg-slate-300 rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute bottom-20 left-40 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl"></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Article Header */}
        <motion.header 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm shadow-lg border border-blue-400/30 rounded-full px-6 py-3 mb-8">
            <Tag className="w-5 h-5 text-blue-300" />
            <span className="text-blue-100 font-semibold">{blog.category || 'Blog Post'}</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            {blog.title}
            <br />
            <span className="bg-gradient-to-r from-blue-300 to-blue-400 bg-clip-text text-transparent">
              {blog.subtitle || ''}
            </span>
          </h1>
           {/* Featured Image */}
        {blog.featuredImage && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-4xl mx-auto h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden mb-12 shadow-xl border border-blue-400/20"
          >
            <Image
              src={blog.featuredImage}
              alt={blog.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 90vw, 80vw"
            />
          </motion.div>
        )}
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-blue-100 mt-8">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>By {blog.author || 'Admin'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{readingTime} min read</span>
            </div>
          </div>
        </motion.header>

       
        {/* Article Content */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="prose prose-invert max-w-4xl mx-auto px-4"
        >
          <div 
            className="prose-lg leading-relaxed"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </motion.article>

        {/* Share Buttons */}
       
        
      </div>

      {/* Global styles for animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0) rotate(0deg); 
          }
          50% { 
            transform: translateY(-20px) rotate(5deg); 
          }
        }
        .animate-float-1 { animation: float 8s ease-in-out infinite; }
        .animate-float-2 { animation: float 10s ease-in-out infinite 1s; }
        .animate-float-3 { animation: float 12s ease-in-out infinite 2s; }
        .animate-float-4 { animation: float 9s ease-in-out infinite 1.5s; }
        
        /* Customize prose styles */
        .prose-invert {
          --tw-prose-body: #e2e8f0;
          --tw-prose-headings: #ffffff;
          --tw-prose-links: #60a5fa;
          --tw-prose-links-hover: #3b82f6;
          --tw-prose-underline: rgba(56, 182, 255, 0.2);
          --tw-prose-underline-hover: #3b82f6;
          --tw-prose-bold: #ffffff;
          --tw-prose-counters: #9ca3af;
          --tw-prose-bullets: #4b5563;
          --tw-prose-hr: #374151;
          --tw-prose-quote: #f3f4f6;
          --tw-prose-quote-borders: #4b5563;
          --tw-prose-captions: #9ca3af;
          --tw-prose-code: #f3f4f6;
          --tw-prose-pre-code: #d1d5db;
          --tw-prose-pre-bg: #1f2937;
          --tw-prose-th-borders: #4b5563;
          --tw-prose-td-borders: #374151;
        }
        
        .prose-invert a {
          text-decoration: none;
          font-weight: 500;
          border-bottom: 2px solid var(--tw-prose-underline);
          transition: all 0.2s ease;
        }
        
        .prose-invert a:hover {
          color: var(--tw-prose-links-hover);
          border-bottom-color: var(--tw-prose-links-hover);
        }
        
        .prose-invert h1, 
        .prose-invert h2, 
        .prose-invert h3, 
        .prose-invert h4 {
          margin-top: 2em;
          margin-bottom: 0.75em;
          font-weight: 700;
          line-height: 1.3;
        }
        
        .prose-invert h1 { font-size: 2.25em; }
        .prose-invert h2 { font-size: 1.75em; }
        .prose-invert h3 { font-size: 1.5em; }
        .prose-invert h4 { font-size: 1.25em; }
        
        .prose-invert p {
          margin-top: 1.25em;
          margin-bottom: 1.25em;
          line-height: 1.7;
        }
        
        .prose-invert img {
          border-radius: 0.75rem;
          margin-top: 2em;
          margin-bottom: 2em;
        }
      `}</style>
    </div>
  );
}