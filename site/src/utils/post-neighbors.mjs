const RELATED_POSTS_LIMIT = 8;

const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const byOldestFirst = (a, b) => a.data.publishDate.getTime() - b.data.publishDate.getTime() || byId(a, b);
const byNewestFirst = (a, b) => byOldestFirst(b, a);
const isIndexable = (post) => !post.data.noindex;

export function neighbourPosts(categoryPosts, id) {
  const ascending = [...categoryPosts].sort(byOldestFirst);
  const index = ascending.findIndex((post) => post.id === id);
  if (ascending.length < 2 || index === -1) return { previous: null, next: null };

  const closesCycle = ascending.length > 2;
  return {
    previous: ascending[index - 1] ?? (closesCycle ? ascending.at(-1) : null),
    next: ascending[index + 1] ?? (closesCycle ? ascending[0] : null),
  };
}

function ringSuccessor(categoryPosts, id) {
  const ring = categoryPosts.filter(isIndexable).sort(byOldestFirst);
  const index = ring.findIndex((post) => post.id === id);
  return ring.length < 2 || index === -1 ? null : ring[(index + 1) % ring.length];
}

export function relatedPosts(categoryPosts, id, limit = RELATED_POSTS_LIMIT) {
  if (limit < 1) return [];
  const newest = categoryPosts
    .filter((post) => post.id !== id)
    .sort(byNewestFirst)
    .slice(0, limit);
  const successor = ringSuccessor(categoryPosts, id);
  return successor === null || newest.includes(successor) ? newest : [...newest.slice(0, limit - 1), successor];
}

export function postPageProps(posts) {
  const byCategory = Map.groupBy(posts, ({ data }) => data.category);
  return posts.map((post) => {
    const categoryPosts = byCategory.get(post.data.category);
    return { post, ...neighbourPosts(categoryPosts, post.id), related: relatedPosts(categoryPosts, post.id) };
  });
}
