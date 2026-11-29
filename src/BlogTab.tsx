import { blogPosts } from "./SiteData";

export default function BlogTab() {
  return <main className="blog-page"><section className="section"><div className="section-head"><p className="overline">FROM THE SILOTI KITCHEN</p><h2>Siloti Blog</h2><p>Stories, spice knowledge and everyday cooking inspiration.</p></div>{blogPosts.map(post => <article className="blog-post" key={post.title}><p className="blog-date">{post.date}</p><h3>{post.title}</h3><p><em>{post.subtitle}</em></p>{post.sections.map(([heading, text], index) => <div key={`${post.title}-${index}`}>{heading && <h4>{heading}</h4>}<p>{text}</p></div>)}<p><strong>Siloti — हर चुटकी में शुद्धता</strong></p></article>)}</section></main>;
}
