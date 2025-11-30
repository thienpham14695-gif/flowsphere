import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';
import blogs from "@/utils/constants/blogs.json";

interface Props {
    params: {
        slug: string
    }
}

const BlogPage = ({ params }: Props) => {
    const blog = blogs.find((blog) => blog.slug === params.slug);
    
    if (!blog) {
        return (
            <div className="flex flex-col items-center justify-center max-w-6xl mx-auto px-4 md:px-0 py-20">
                <h1 className="text-2xl font-semibold">Blog post not found</h1>
                <Link href="/resources/blog" className="text-primary hover:underline mt-4">
                    Back to blog
                </Link>
            </div>
        );
    }

    const formattedDate = new Date(blog.date_published).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const content = blog.content || blog.description;
    const sections = content.split('\n\n');

    return (
        <div className="flex flex-col items-center justify-center max-w-4xl mx-auto px-4 md:px-0 py-12">
            {/* Back Button */}
            <div className="w-full mb-8">
                <Link href="/resources/blog" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back to blog
                </Link>
            </div>

            {/* Header */}
            <article className="w-full">
                {/* Title */}
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold font-heading !leading-tight mb-6">
                    {blog.title}
                </h1>

                {/* Meta Information */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-8 border-b border-border/40">
                    <div className="flex items-center gap-3">
                        {blog.author_image && (
                            <Image
                                src={blog.author_image}
                                alt={blog.author_name}
                                width={48}
                                height={48}
                                className="w-12 h-12 rounded-full"
                            />
                        )}
                        <div>
                            <p className="font-medium text-foreground">{blog.author_name}</p>
                            <p className="text-sm text-muted-foreground">{formattedDate}</p>
                        </div>
                    </div>
                </div>

                {/* Featured Image */}
                {blog.image && (
                    <div className="w-full my-8 rounded-lg overflow-hidden">
                        <Image
                            src={blog.image}
                            alt={blog.title}
                            width={1024}
                            height={576}
                            className="w-full h-auto object-cover"
                            priority
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-invert max-w-none my-8">
                    {sections.map((section, idx) => {
                        if (section.startsWith('##')) {
                            // Heading 2
                            const headingText = section.replace(/^##\s*/, '').trim();
                            return (
                                <h2 key={idx} className="text-2xl md:text-3xl font-semibold font-heading mt-8 mb-4">
                                    {headingText}
                                </h2>
                            );
                        } else if (section.startsWith('###')) {
                            // Heading 3
                            const headingText = section.replace(/^###\s*/, '').trim();
                            return (
                                <h3 key={idx} className="text-xl md:text-2xl font-semibold font-heading mt-6 mb-3">
                                    {headingText}
                                </h3>
                            );
                        } else if (section.startsWith('-')) {
                            // List items
                            const listItems = section.split('\n').filter(item => item.trim().startsWith('-'));
                            return (
                                <ul key={idx} className="list-disc list-inside space-y-2 my-4 text-muted-foreground">
                                    {listItems.map((item, itemIdx) => (
                                        <li key={itemIdx} className="ml-2">
                                            {item.replace(/^-\s*/, '')}
                                        </li>
                                    ))}
                                </ul>
                            );
                        } else if (section.trim().match(/^\d+\./)) {
                            // Numbered list
                            const listItems = section.split('\n').filter(item => item.trim().match(/^\d+\./));
                            return (
                                <ol key={idx} className="list-decimal list-inside space-y-2 my-4 text-muted-foreground">
                                    {listItems.map((item, itemIdx) => (
                                        <li key={itemIdx} className="ml-2">
                                            {item.replace(/^\d+\.\s*/, '')}
                                        </li>
                                    ))}
                                </ol>
                            );
                        } else if (section.trim()) {
                            // Regular paragraph
                            return (
                                <p key={idx} className="text-base md:text-lg text-muted-foreground leading-relaxed my-4">
                                    {section.trim()}
                                </p>
                            );
                        }
                        return null;
                    })}
                </div>
            </article>

            {/* Related Posts or CTA */}
            <div className="w-full mt-16 pt-8 border-t border-border/40">
                <h3 className="text-xl font-semibold mb-4">Continue reading</h3>
                <Link href="/resources/blog" className="text-primary hover:underline">
                    View all blog posts
                </Link>
            </div>
        </div>
    )
};

export default BlogPage
