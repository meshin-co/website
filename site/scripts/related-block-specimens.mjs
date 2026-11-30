import { join } from 'node:path';

const GATE = 'test:related';
const MODULE = 'src/utils/post-neighbors.mjs';
const DOT_REPORTER = { NODE_OPTIONS: '--test-reporter=dot' };

export const relatedBlockSpecimens = ({ editFile }) => {
  const plantInModule = (from, to) => (copySite) =>
    editFile(join(copySite, MODULE), (text) => text.replace(from, () => to));

  return {
    relatedBlockDropsTheSuccessor: {
      gate: GATE,
      env: DOT_REPORTER,
      token:
        'every post of a category is listed in the block of another post, at every category size and arrival order',
      plant: plantInModule('const successor = ringSuccessor(categoryPosts, id);', 'const successor = null;'),
    },
    relatedBlockRingKeepsNoindexPosts: {
      gate: GATE,
      env: DOT_REPORTER,
      token:
        'a post marked noindex is not owed a link and does not carry one, because the gate counts only indexable sources',
      plant: plantInModule('categoryPosts.filter(isIndexable)', 'categoryPosts.filter(() => true)'),
    },
    relatedPagesShareOneCategory: {
      gate: GATE,
      env: DOT_REPORTER,
      token: 'every page is given the neighbours and the block of its own category and of no other',
      plant: plantInModule('const categoryPosts = byCategory.get(post.data.category);', 'const categoryPosts = posts;'),
    },
  };
};
