// GROQ queries shared by the pages and the build-time prerender (src/entry-server.jsx),
// so the data inlined into prerendered HTML matches what the client would fetch.

export const POSTS_LIST_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  _id, title, slug, excerpt, mainImage, readTime, category, publishedAt
}`;

export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0]`;

export const postKey = (slug) => `post:${slug}`;
export const POSTS_KEY = 'posts';
