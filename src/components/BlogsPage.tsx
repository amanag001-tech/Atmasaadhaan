import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Clock,
  ExternalLink,
  MessageCircle,
  PenLine,
  RefreshCw,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { BloggerPartner, BlogPost, PagePath } from '../types';
import {
  getBlogCategoryVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import {
  groupBlogLinesIntoBlocks,
  tokenizeRichInlineText,
} from '../utils/blogFormatting';

interface BlogsPageProps {
  blogs: BlogPost[];
  bloggers: BloggerPartner[];
  lastBlogSyncAt?: string;
  selectedSlug?: string;
  onSelectArticle?: (slug?: string) => void;
  onNavigate?: (path: PagePath, preselectId?: string) => void;
  onPublishBlog: (payload: {
    title: string;
    category: string;
    author: string;
    summary: string;
    keyTakeaway: string;
    content: string[];
  }) => Promise<void>;
  onDeleteBlog: (id: string) => Promise<void>;
  onConnectBlogger: (payload: {
    name: string;
    role: string;
    feedUrl?: string;
    websiteUrl?: string;
  }) => Promise<void>;
  onSyncBloggerFeeds: () => Promise<number>;
}

const BlogArticleCover: React.FC<{
  post: BlogPost;
  className?: string;
}> = ({ post, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (post.coverImage && !failed) {
    return (
      <img
        src={post.coverImage}
        alt={`${post.title} — ${post.author}`}
        onError={() => setFailed(true)}
        className={`w-full object-cover ${className}`}
      />
    );
  }

  return (
    <MasterPracticeVisual
      variant={getBlogCategoryVisualVariant(post.category)}
      compact
      className={className}
    />
  );
};

const renderRichInlineContent = (
  text: string,
  keyPrefix: string,
  depth = 0
): React.ReactNode =>
  tokenizeRichInlineText(text).map((token, idx) => {
    const key = `${keyPrefix}-${depth}-${idx}`;
    switch (token.type) {
      case 'bold':
        return (
          <strong key={key} className="font-semibold text-on-surface">
            {depth < 2
              ? renderRichInlineContent(token.text, key, depth + 1)
              : token.text}
          </strong>
        );
      case 'highlight':
        return (
          <mark
            key={key}
            className="bg-primary/20 text-on-surface border-b border-primary/50 px-1.5 py-0.5 rounded-sm font-medium"
          >
            {depth < 2
              ? renderRichInlineContent(token.text, key, depth + 1)
              : token.text}
          </mark>
        );
      case 'italic':
        return (
          <em key={key} className="italic text-on-surface">
            {depth < 2
              ? renderRichInlineContent(token.text, key, depth + 1)
              : token.text}
          </em>
        );
      case 'link':
        return (
          <a
            key={key}
            href={token.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:text-secondary transition-colors font-medium"
          >
            {token.text}
          </a>
        );
      case 'text':
      default:
        return <React.Fragment key={key}>{token.text}</React.Fragment>;
    }
  });

const renderBlogContentBlocks = (lines: string[]) => {
  const blocks = groupBlogLinesIntoBlocks(lines);
  return blocks.map((block, idx) => {
    const key = `block-${idx}`;
    switch (block.type) {
      case 'hr':
        return (
          <hr
            key={key}
            className="border-t border-outline-variant/20 my-3"
          />
        );
      case 'h2':
        return (
          <h2
            key={key}
            className="font-serif text-2xl md:text-3xl font-semibold text-primary leading-snug pt-6 border-t border-outline-variant/15 first:border-t-0 first:pt-0 text-left"
          >
            {renderRichInlineContent(block.text, key)}
          </h2>
        );
      case 'h3':
        return (
          <h3
            key={key}
            className="font-serif text-xl md:text-2xl font-semibold text-on-surface leading-snug pt-3 text-left"
          >
            {renderRichInlineContent(block.text, key)}
          </h3>
        );
      case 'ul':
        return (
          <ul
            key={key}
            className="flex flex-col gap-3 pl-6 list-disc marker:text-primary text-[18px] text-on-surface-variant leading-[1.8] text-left"
          >
            {block.items.map((item, itemIdx) => (
              <li key={`${key}-li-${itemIdx}`} className="pl-1">
                {renderRichInlineContent(item, `${key}-li-${itemIdx}`)}
              </li>
            ))}
          </ul>
        );
      case 'ol':
        return (
          <ol
            key={key}
            className="flex flex-col gap-3 pl-6 list-decimal marker:text-primary marker:font-semibold text-[18px] text-on-surface-variant leading-[1.8] text-left"
          >
            {block.items.map((item, itemIdx) => (
              <li key={`${key}-oli-${itemIdx}`} className="pl-1">
                {renderRichInlineContent(item, `${key}-oli-${itemIdx}`)}
              </li>
            ))}
          </ol>
        );
      case 'blockquote':
        return (
          <blockquote
            key={key}
            className="border-l-2 border-primary/60 pl-5 py-1.5 text-[18px] italic text-on-surface leading-[1.8] text-left bg-surface-container-low/50 rounded-r-xl"
          >
            {renderRichInlineContent(block.text, key)}
          </blockquote>
        );
      case 'p':
      default:
        return (
          <p
            key={key}
            className="text-[18px] text-on-surface-variant leading-[1.8] text-left"
          >
            {renderRichInlineContent(block.text, key)}
          </p>
        );
    }
  });
};

export const BlogsPage: React.FC<BlogsPageProps> = ({
  blogs,
  bloggers,
  lastBlogSyncAt,
  selectedSlug,
  onSelectArticle,
  onNavigate,
  onPublishBlog,
  onDeleteBlog,
  onConnectBlogger,
  onSyncBloggerFeeds,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [localSlug, setLocalSlug] = useState<string | undefined>(undefined);
  const [studioTab, setStudioTab] = useState<'closed' | 'write' | 'connect'>(
    'closed'
  );

  // Live blog composer fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Online Yoga TTC');
  const [author, setAuthor] = useState('Chandra Prakash Kediya');
  const [summary, setSummary] = useState('');
  const [keyTakeaway, setKeyTakeaway] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [composerError, setComposerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Connect guest blogger / RSS feed fields
  const [bloggerName, setBloggerName] = useState('');
  const [bloggerRole, setBloggerRole] = useState('Yogic Teacher & Writer');
  const [feedUrl, setFeedUrl] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [bloggerError, setBloggerError] = useState('');
  const [syncNotice, setSyncNotice] = useState('');

  const effectiveSlug = selectedSlug ?? localSlug;
  const selectedPost = useMemo(() => {
    if (!effectiveSlug) return null;
    return (
      blogs.find((b) => b.slug === effectiveSlug || b.id === effectiveSlug) ||
      null
    );
  }, [blogs, effectiveSlug]);

  const openArticle = (post: BlogPost) => {
    const slug = post.slug || post.id;
    if (onSelectArticle) {
      onSelectArticle(slug);
    } else {
      setLocalSlug(slug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeArticle = () => {
    if (onSelectArticle) {
      onSelectArticle(undefined);
    } else {
      setLocalSlug(undefined);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const dynamicCategories = Array.from(
    new Set([
      'Online Yoga TTC',
      'Kundalini & Pranayama',
      'Energy Healing',
      ...blogs.map((b) => b.category),
    ])
  );
  const categories = ['All', ...dynamicCategories];

  const visiblePosts =
    activeCategory === 'All'
      ? blogs
      : blogs.filter((post) => post.category === activeCategory);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setComposerError('');
    if (!title.trim() || !summary.trim() || !author.trim()) {
      setComposerError('Please enter article title, author name, and summary.');
      return;
    }

    setSubmitting(true);
    try {
      const paragraphs = (bodyText || summary)
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      await onPublishBlog({
        title: title.trim(),
        category,
        author: author.trim(),
        summary: summary.trim(),
        keyTakeaway:
          keyTakeaway.trim() ||
          'Explore Within. Awaken Within. Transform Within.',
        content: paragraphs,
      });

      setTitle('');
      setSummary('');
      setKeyTakeaway('');
      setBodyText('');
      setStudioTab('closed');
      setSyncNotice('Published live to AtmaSaadhaan Blog.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setBloggerError('');
    if (!bloggerName.trim()) {
      setBloggerError('Please enter the blogger name.');
      return;
    }

    setSubmitting(true);
    try {
      await onConnectBlogger({
        name: bloggerName.trim(),
        role: bloggerRole.trim() || 'Guest Spiritual Blogger',
        feedUrl: feedUrl.trim() || undefined,
        websiteUrl: websiteUrl.trim() || undefined,
      });

      setBloggerName('');
      setFeedUrl('');
      setWebsiteUrl('');
      setStudioTab('closed');
      setSyncNotice('Connected blogger profile saved & synced.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSyncFeeds = async () => {
    setSubmitting(true);
    try {
      const added = await onSyncBloggerFeeds();
      setSyncNotice(
        added > 0
          ? `Live-synced ${added} new article(s) from connected bloggers.`
          : 'All connected blogger feeds are already up to date.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // DEDICATED SEO ARTICLE READER VIEW (/blog/<slug>)
  if (selectedPost) {
    const relatedPosts = blogs.filter((b) => b.id !== selectedPost.id).slice(0, 2);

    return (
      <div className="max-w-4xl mx-auto px-5 lg:px-10 py-10 lg:py-16 flex flex-col gap-10">
        <div className="max-w-3xl mx-auto w-full flex items-center justify-between gap-4 border-b border-outline-variant/15 pb-4">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              closeArticle();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary hover:text-primary transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Blog Articles</span>
          </a>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
            <Clock className="w-3.5 h-3.5 text-primary" />
            <span>{selectedPost.readTime}</span>
          </span>
        </div>

        <article className="max-w-3xl mx-auto w-full flex flex-col gap-8">
          <header className="flex flex-col gap-4 w-full text-left">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary">
              <span>{selectedPost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.readTime}</span>
            </div>

            <h1 className="font-serif text-3xl md:text-5xl font-semibold text-on-surface leading-[1.15]">
              {selectedPost.title}
            </h1>

            <p className="text-[18px] text-on-surface-variant leading-[1.75]">
              {renderRichInlineContent(selectedPost.summary, 'article-summary')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-on-surface-variant">
              <span>
                Written by{' '}
                <strong className="text-on-surface font-semibold">
                  {selectedPost.author}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>AtmaSaadhaan — Kolkata &amp; Live Online Worldwide</span>
            </div>
          </header>

          <div className="rounded-2xl overflow-hidden border border-outline-variant/20 shadow-lg w-full">
            <BlogArticleCover post={selectedPost} className="h-56 md:h-72 w-full" />
          </div>

          <div className="rounded-2xl bg-surface-container-low p-5 md:p-6 border border-primary/25 flex items-start gap-3.5 w-full text-left">
            <Sparkles className="w-5 h-5 text-primary shrink-0 mt-1" />
            <p className="text-[17px] text-on-surface leading-relaxed">
              <strong className="text-primary font-semibold">Core Essence:</strong>{' '}
              {renderRichInlineContent(selectedPost.keyTakeaway, 'article-takeaway')}
            </p>
          </div>

          {/* Intro & Structured H2 / H3 Sections */}
          <div className="flex flex-col gap-6 w-full text-left">
            {selectedPost.sections && selectedPost.sections.length > 0 ? (
              <>
                <div className="flex flex-col gap-4">
                  {renderBlogContentBlocks(selectedPost.content)}
                </div>

                {selectedPost.sections.map((section, secIdx) => (
                  <section
                    key={section.heading}
                    className="flex flex-col gap-4 pt-5 border-t border-outline-variant/15"
                  >
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary leading-snug">
                      {renderRichInlineContent(section.heading, `sec-${secIdx}-h2`)}
                    </h2>

                    {section.paragraphs.map((p, pIdx) => (
                      <p
                        key={`sec-${secIdx}-p-${pIdx}`}
                        className="text-[18px] text-on-surface-variant leading-[1.8]"
                      >
                        {renderRichInlineContent(p, `sec-${secIdx}-p-${pIdx}`)}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="flex flex-col gap-2.5 pl-6 list-disc marker:text-primary text-[18px] text-on-surface-variant leading-[1.8]">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={`sec-${secIdx}-b-${bIdx}`} className="pl-1">
                            {renderRichInlineContent(bullet, `sec-${secIdx}-b-${bIdx}`)}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.subheadings?.map((sub, subIdx) => (
                      <div key={sub.title} className="flex flex-col gap-3 pt-2">
                        <h3 className="font-serif text-xl md:text-2xl font-semibold text-on-surface leading-snug">
                          {renderRichInlineContent(sub.title, `sub-${secIdx}-${subIdx}-h3`)}
                        </h3>
                        {sub.paragraphs.map((sp, spIdx) => (
                          <p
                            key={`sub-${secIdx}-${subIdx}-p-${spIdx}`}
                            className="text-[18px] text-on-surface-variant leading-[1.8]"
                          >
                            {renderRichInlineContent(sp, `sub-${secIdx}-${subIdx}-p-${spIdx}`)}
                          </p>
                        ))}
                        {sub.bullets && sub.bullets.length > 0 && (
                          <ul className="flex flex-col gap-2.5 pl-6 list-disc marker:text-primary text-[18px] text-on-surface-variant leading-[1.8] pt-1">
                            {sub.bullets.map((bullet, sbIdx) => (
                              <li key={`sub-${secIdx}-${subIdx}-b-${sbIdx}`} className="pl-1">
                                {renderRichInlineContent(bullet, `sub-${secIdx}-${subIdx}-b-${sbIdx}`)}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </section>
                ))}
              </>
            ) : (
              <div className="flex flex-col gap-4">
                {renderBlogContentBlocks(selectedPost.content)}
              </div>
            )}
          </div>

          {/* Mandatory End-of-Article Discovery Call Banner */}
          <aside
            aria-label="Book a Free Discovery Call"
            className="mt-4 rounded-3xl bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low border border-primary/35 p-7 md:p-9 shadow-xl flex flex-col gap-5 w-full"
          >
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                15-Minute Clarity Consultation · USA · UK · Europe · Australia
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary leading-tight">
                Book a Free Discovery Call
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
                Unsure whether to begin with an Online Yoga Teacher Training cohort, Live Online Pranayama Classes, or a 1-on-1 Spiritual Energy Healing session? Speak directly with Chandra Prakash Kediya across EST, GMT, CET, AEST, or IST before enrolling.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/contact-us"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('contact-us');
                  }
                }}
                className="px-6 py-3 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Free Discovery Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={OFFICIAL_LINKS.whatsappInternationalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 min-h-[44px] rounded-full bg-surface-container-lowest border border-tertiary/35 text-tertiary text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Discovery Inquiry</span>
              </a>

              <a
                href="/session-booking"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('session-booking');
                  }
                }}
                className="px-4 py-3 min-h-[44px] rounded-full text-secondary text-xs font-semibold hover:text-primary transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Or Book a $32 Healing Session</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </article>

        {/* Continue Reading Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="max-w-3xl mx-auto w-full pt-6 border-t border-outline-variant/15 flex flex-col gap-5">
            <h2 className="font-serif text-2xl font-semibold text-on-surface">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedPosts.map((related) => {
                const relatedHref = `/blog/${encodeURIComponent(
                  related.slug || related.id
                )}`;
                return (
                  <article
                    key={related.id}
                    className="bg-surface-container rounded-2xl p-5 border border-outline-variant/20 hover:border-primary/40 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-secondary uppercase tracking-wider">
                        <span>{related.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{related.readTime}</span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-on-surface leading-snug">
                        <a
                          href={relatedHref}
                          onClick={(e) => {
                            e.preventDefault();
                            openArticle(related);
                          }}
                          className="hover:text-primary transition-colors"
                        >
                          {related.title}
                        </a>
                      </h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                        {related.summary}
                      </p>
                    </div>
                    <a
                      href={relatedHref}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(related);
                      }}
                      className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary transition-colors py-1"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  // DIRECTORY VIEW (/blog)
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl flex flex-col gap-2.5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
            AtmaSaadhaan Journal · Guides for Global Seekers
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            Yoga, Pranayama &amp; Healing Blog
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            In-depth, practical guides on Online Yoga Teacher Training from India, safe Kundalini &amp; Pranayama practice, and what to expect in live Spiritual Energy Healing across USA, UK, Europe, and Australia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              setStudioTab((prev) => (prev === 'write' ? 'closed' : 'write'))
            }
            className="px-4 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <PenLine className="w-3.5 h-3.5" />
            <span>Post Live Blog</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setStudioTab((prev) => (prev === 'connect' ? 'closed' : 'connect'))
            }
            className="px-4 py-2.5 rounded-full bg-surface-container-high border border-secondary/30 text-secondary text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Connect Bloggers</span>
          </button>
          <button
            type="button"
            onClick={handleSyncFeeds}
            disabled={submitting}
            className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5 text-tertiary" />
            <span>Sync Feeds</span>
          </button>
        </div>
      </div>

      {syncNotice && (
        <div className="rounded-xl bg-surface-container-low border border-tertiary/30 px-4 py-3 text-xs text-tertiary flex items-center justify-between gap-2">
          <span>{syncNotice}</span>
          <button
            type="button"
            onClick={() => setSyncNotice('')}
            aria-label="Dismiss notice"
            className="text-on-surface-variant hover:text-on-surface"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Live Blog Publisher Panel */}
      {studioTab === 'write' && (
        <form
          onSubmit={handlePublish}
          className="bg-surface-container rounded-3xl p-6 lg:p-8 border border-primary/30 shadow-xl flex flex-col gap-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-primary">
              Publish New Article Live
            </h2>
            <button
              type="button"
              onClick={() => setStudioTab('closed')}
              aria-label="Close blog publisher"
              className="p-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label htmlFor="blog-title" className="text-xs font-semibold text-on-surface">
                Article Title *
              </label>
              <input
                id="blog-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Structuring Morning Pranayama for EST Time Zones"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="blog-category" className="text-xs font-semibold text-on-surface">
                Topic Category
              </label>
              <select
                id="blog-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="Online Yoga TTC">Online Yoga TTC</option>
                <option value="Kundalini & Pranayama">Kundalini &amp; Pranayama</option>
                <option value="Energy Healing">Energy Healing</option>
                <option value="Swar Vigyan">Swar Vigyan</option>
                <option value="Guest Bloggers">Guest Bloggers</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="blog-author" className="text-xs font-semibold text-on-surface">
                Author Name *
              </label>
              <input
                id="blog-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="blog-takeaway" className="text-xs font-semibold text-on-surface">
                Core Essence / Key Takeaway
              </label>
              <input
                id="blog-takeaway"
                type="text"
                value={keyTakeaway}
                onChange={(e) => setKeyTakeaway(e.target.value)}
                placeholder="One-sentence spiritual insight..."
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="blog-summary" className="text-xs font-semibold text-on-surface">
              Short Summary *
            </label>
            <input
              id="blog-summary"
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief preview shown on the /blog directory card..."
              className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="blog-body" className="text-xs font-semibold text-on-surface">
              Full Article Body (Use ## for H2 headings and ### for H3 subheadings)
            </label>
            <textarea
              id="blog-body"
              rows={6}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              placeholder="## Section Heading&#10;Write clear guidance here...&#10;### Subheading&#10;Practical takeaway..."
              className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          {composerError && <p className="text-xs text-error">{composerError}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container transition-colors"
            >
              Publish Live Now
            </button>
          </div>
        </form>
      )}

      {/* Connect Guest Blogger & RSS Feed Panel */}
      {studioTab === 'connect' && (
        <form
          onSubmit={handleConnect}
          className="bg-surface-container rounded-3xl p-6 lg:p-8 border border-secondary/30 shadow-xl flex flex-col gap-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-secondary">
              Connect a Spiritual Blogger or RSS Feed
            </h2>
            <button
              type="button"
              onClick={() => setStudioTab('closed')}
              aria-label="Close connect blogger form"
              className="p-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="blogger-name" className="text-xs font-semibold text-on-surface">
                Blogger Name *
              </label>
              <input
                id="blogger-name"
                type="text"
                value={bloggerName}
                onChange={(e) => setBloggerName(e.target.value)}
                placeholder="e.g., Meera Devi / Yoga Sadhaka"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="blogger-role" className="text-xs font-semibold text-on-surface">
                Tradition / Specialty
              </label>
              <input
                id="blogger-role"
                type="text"
                value={bloggerRole}
                onChange={(e) => setBloggerRole(e.target.value)}
                placeholder="e.g., Breathwork & Meditation Writer"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="blogger-feed" className="text-xs font-semibold text-on-surface">
                Blogger / Blogspot URL or RSS/Atom Feed (Optional)
              </label>
              <input
                id="blogger-feed"
                type="url"
                value={feedUrl}
                onChange={(e) => setFeedUrl(e.target.value)}
                placeholder="https://atmasaadhaan.blogspot.com or .../feeds/posts/default"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="blogger-site" className="text-xs font-semibold text-on-surface">
                Blogger Profile / Website URL (Optional)
              </label>
              <input
                id="blogger-site"
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://www.blogger.com/profile/..."
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {bloggerError && <p className="text-xs text-error">{bloggerError}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider hover:bg-primary-container hover:text-on-primary transition-colors"
            >
              Connect &amp; Sync Blogger
            </button>
          </div>
        </form>
      )}

      {/* Connected Bloggers Strip & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-y border-outline-variant/15 py-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-secondary mr-1">
              <Users className="w-3.5 h-3.5" /> Connected Bloggers:
            </span>
            {bloggers.map((b) => (
              <span
                key={b.id}
                className="px-3 py-1 rounded-lg bg-surface-container border border-outline-variant/20 text-on-surface inline-flex items-center gap-1.5"
              >
                <span>{b.name}</span>
                {b.websiteUrl && (
                  <a
                    href={b.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${b.name} profile`}
                    className="text-primary hover:text-secondary"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-on-surface-variant flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              Auto-syncing live from{' '}
              <a
                href={OFFICIAL_LINKS.bloggerBlog}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                atmasaadhaan.blogspot.com
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={OFFICIAL_LINKS.bloggerProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:underline font-medium inline-flex items-center gap-1"
            >
              <span>Blogger Profile</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            {lastBlogSyncAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Synced{' '}
                  {new Date(lastBlogSyncAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-container rounded-xl border border-outline-variant/20 self-start">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePosts.map((post) => {
          const postHref = `/blog/${encodeURIComponent(post.slug || post.id)}`;
          return (
            <article
              key={post.id}
              className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-md"
            >
              <div>
                <a
                  href={postHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openArticle(post);
                  }}
                  aria-label={`Open article ${post.title}`}
                  className="block"
                >
                  <BlogArticleCover post={post} className="h-44 w-full" />
                </a>

                <div className="p-6 pb-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-secondary">
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-primary" />
                        {post.readTime}
                      </span>
                    </div>
                    {post.id.startsWith('blog-') && (
                      <button
                        type="button"
                        aria-label={`Delete '${post.title}'`}
                        onClick={() => onDeleteBlog(post.id)}
                        className="p-1.5 rounded bg-surface-container-low text-on-surface-variant hover:text-error transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <h2 className="font-serif text-2xl font-semibold text-on-surface leading-snug">
                    <a
                      href={postHref}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(post);
                      }}
                      className="text-left hover:text-primary transition-colors"
                    >
                      {post.title}
                    </a>
                  </h2>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {renderRichInlineContent(post.summary, `card-summary-${post.id}`)}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                <span className="text-xs text-on-surface-variant font-medium">
                  By {post.author}
                </span>
                <div className="flex items-center gap-2">
                  {post.sourceUrl && (
                    <a
                      href={post.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-surface-container-low text-xs font-semibold text-secondary hover:text-primary transition-colors"
                    >
                      <span>Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={postHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openArticle(post);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-surface-container-high hover:bg-primary-container hover:text-on-primary text-on-surface text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
