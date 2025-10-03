
import React from 'react';
import { blogPosts } from '../constants/data';
import type { BlogPost } from '../types';

const BlogCard: React.FC<{ post: BlogPost }> = ({ post }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
        <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
        <div className="p-6">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{post.date} &bull; by {post.author}</p>
            <h3 className="text-xl font-bold mb-3">{post.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
            <a href="#" className="font-semibold text-sky-500 hover:text-sky-600 transition-colors">Read More &rarr;</a>
        </div>
    </div>
);

const Blog: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-forest-green to-lime-500">Travel Stories & Tips</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">Inspiration and advice from our team of seasoned travelers.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map(post => (
                    <BlogCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};

export default Blog;
