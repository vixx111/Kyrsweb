import React from 'react';
import './BlogSection.scss';

const blogPosts = [
  {
    id: 1,
    type: 'ARTICLE',
    title: 'Exactly What To Wear To Every Type Of Wedding This Summer',
    excerpt: 'A large part of the business here is building up the "experience". Double-page spreads in magazines. Ads on TV. Product placement and sponsorship in golf tournaments, tennis matches and sailing competitions. All of this builds up your perception of the brand - and additionally, it costs money.',
    date: '21 January 2018',
    author: 'guids'
  },
  {
    id: 2,
    type: 'TIPS',
    title: 'Exactly What To Wear To Every Type Of Wedding This Summer',
    excerpt: 'When selling 70% fewer shirts, however, there are fewer shirts on the market, making it more exclusive, and therefore worth the money, for those to whom it matters.',
    date: '21 January 2018',
    author: 'guids'
  },
  {
    id: 3,
    type: 'TIPS',
    title: 'Exactly What To Wear To Every Type Of Wedding This Summer',
    excerpt: 'A large part of the business here is building up the "experience". Double-page spreads in magazines. Ads on TV. Product placement and sponsorship in golf tournaments, tennis matches and sailing competitions.',
    date: '21 January 2018',
    author: 'guids'
  },
  {
    id: 4,
    type: 'ARTICLE',
    title: 'Exactly What To Wear To Every Type Of Wedding This Summer',
    excerpt: 'When selling 70% fewer shirts, however, there are fewer shirts on the market, making it more exclusive, and therefore worth the money, for those to whom it matters.',
    date: '21 January 2018',
    author: 'guids'
  }
];

const BlogSection = () => {
  return (
    <section className="blog container">
      <h2 className="blog__title">Blog</h2>
      
      <div className="blog__grid">
        {blogPosts.map(post => (
          <article key={post.id} className="blog-post">
            <span className="blog-post__type">{post.type}</span>
            <h3 className="blog-post__title">{post.title}</h3>
            <p className="blog-post__excerpt">{post.excerpt}</p>
            <div className="blog-post__meta">
              <span>{post.date}</span>
              <span>by {post.author}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;