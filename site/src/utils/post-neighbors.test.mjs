import assert from 'node:assert/strict';
import { test } from 'node:test';

import { neighbourPosts, postPageProps, relatedPosts } from './post-neighbors.mjs';

const post = (id, day) => ({ id, data: { publishDate: new Date(`2026-03-${day}`) } });

const category = [post('first', '01'), post('second', '10'), post('third', '20')];

test('previous is older and next is newer within the category', () => {
  const { previous, next } = neighbourPosts(category, 'second');
  assert.equal(previous.id, 'first');
  assert.equal(next.id, 'third');
});

test('the cycle wraps at both ends', () => {
  assert.equal(neighbourPosts(category, 'first').previous.id, 'third');
  assert.equal(neighbourPosts(category, 'third').next.id, 'first');
});

test('a lone post gets no self-referential neighbours', () => {
  assert.deepEqual(neighbourPosts([post('only', '01')], 'only'), { previous: null, next: null });
});

test('an id outside the category has no neighbours', () => {
  assert.deepEqual(neighbourPosts(category, 'stranger'), { previous: null, next: null });
});

test('two posts give each other as the only neighbour, never as previous and next at once', () => {
  const pair = [post('older', '01'), post('newer', '10')];

  const first = neighbourPosts(pair, 'older');
  assert.equal(first.previous, null);
  assert.equal(first.next.id, 'newer');

  const second = neighbourPosts(pair, 'newer');
  assert.equal(second.previous.id, 'older');
  assert.equal(second.next, null);
});

test('previous and next are never the same post, at any category size', () => {
  for (const size of [2, 3, 4, 7]) {
    const posts = Array.from({ length: size }, (_, index) => post(`post-${index}`, String(index + 1).padStart(2, '0')));
    for (const { id } of posts) {
      const { previous, next } = neighbourPosts(posts, id);
      assert.ok(previous === null || next === null || previous.id !== next.id, `${id} of ${size}`);
      assert.notEqual(previous?.id, id);
      assert.notEqual(next?.id, id);
    }
  }
});

test('posts published on the same day are ordered by id, whatever order they arrive in', () => {
  const alpha = post('alpha', '08');
  const bravo = post('bravo', '08');

  for (const arrival of [
    [alpha, bravo],
    [bravo, alpha],
  ]) {
    const first = neighbourPosts(arrival, 'alpha');
    assert.equal(first.previous, null);
    assert.equal(first.next.id, 'bravo');

    const second = neighbourPosts(arrival, 'bravo');
    assert.equal(second.previous.id, 'alpha');
    assert.equal(second.next, null);
  }
});

const ids = (posts) => posts.map((entry) => entry.id);

const crowded = (size) =>
  Array.from({ length: size }, (_, index) => post(`p${index}`, String(index + 1).padStart(2, '0')));

const sized = (size, noindexed = []) =>
  Array.from({ length: size }, (_, index) => ({
    id: `p${String(index).padStart(2, '0')}`,
    data: { publishDate: new Date(Date.UTC(2026, 2, 1 + index)), noindex: noindexed.includes(index) },
  }));

const shuffled = (posts, seed) => {
  const order = [...posts];
  let state = seed;
  for (let index = order.length - 1; index > 0; index -= 1) {
    state = (state * 1103515245 + 12345) % 2147483648;
    const swap = state % (index + 1);
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  return order;
};

const arrivals = (posts) => [posts, [...posts].reverse(), shuffled(posts, 7), shuffled(posts, 1234)];

const listersOf = (posts, limit) => {
  const listers = new Map(posts.map(({ id }) => [id, []]));
  for (const { id } of posts) for (const other of relatedPosts(posts, id, limit)) listers.get(other.id).push(id);
  return listers;
};

test('related posts exclude the current post and cap at eight, newest first', () => {
  assert.deepEqual(ids(relatedPosts(crowded(12), 'p5')), ['p11', 'p10', 'p9', 'p8', 'p7', 'p6', 'p4', 'p3']);
  assert.deepEqual(ids(relatedPosts(crowded(9), 'p4')), ['p8', 'p7', 'p6', 'p5', 'p3', 'p2', 'p1', 'p0']);
});

test('the post that follows in the category takes the last slot when the newest eight leave it out', () => {
  assert.deepEqual(ids(relatedPosts(crowded(12), 'p0')), ['p11', 'p10', 'p9', 'p8', 'p7', 'p6', 'p5', 'p1']);
  assert.deepEqual(ids(relatedPosts(crowded(12), 'p11')), ['p10', 'p9', 'p8', 'p7', 'p6', 'p5', 'p4', 'p0']);
});

test('every post of a category is listed in the block of another post, at every category size and arrival order', () => {
  for (let size = 2; size <= 40; size += 1) {
    for (const arrival of arrivals(sized(size))) {
      for (const [id, listers] of listersOf(arrival)) assert.ok(listers.length > 0, `${id} of ${size}`);
    }
  }
});

test('coverage does not depend on the size of the block: one slot or eight, every post is still listed', () => {
  for (const limit of [1, 2, 3, 8]) {
    for (let size = 2; size <= 20; size += 1) {
      for (const [id, listers] of listersOf(sized(size), limit))
        assert.ok(listers.length > 0, `${id} of ${size} at ${limit}`);
    }
  }
});

test('a block holds the eight newest others at most, never its own post, never a post twice', () => {
  for (let size = 2; size <= 40; size += 1) {
    const posts = sized(size);
    for (const { id } of posts) {
      const block = ids(relatedPosts(posts, id));
      assert.equal(block.length, Math.min(8, size - 1), `${id} of ${size}`);
      assert.equal(new Set(block).size, block.length, `${id} of ${size}`);
      assert.equal(block.includes(id), false, `${id} of ${size}`);
    }
  }
});

test('a block runs newest first whatever slot the following post took', () => {
  const posts = sized(30);
  for (const { id } of posts) {
    const days = relatedPosts(posts, id).map((entry) => entry.data.publishDate.getTime());
    assert.deepEqual(
      days,
      [...days].sort((a, b) => b - a),
      id
    );
  }
});

test('a category of up to nine posts lists every other post in every block, so nothing is displaced', () => {
  for (let size = 2; size <= 9; size += 1) {
    const posts = sized(size);
    for (const { id } of posts) {
      const others = posts.filter((entry) => entry.id !== id).reverse();
      assert.deepEqual(ids(relatedPosts(posts, id)), ids(others), `${id} of ${size}`);
    }
  }
});

test('a block keeps seven of the newest eight and gives the last slot to the post that follows, no more', () => {
  const posts = sized(25);
  posts.forEach(({ id }, index) => {
    const newest = ids(
      posts
        .filter((entry) => entry.id !== id)
        .reverse()
        .slice(0, 8)
    );
    const block = ids(relatedPosts(posts, id));
    assert.equal(block.length, 8, id);
    assert.deepEqual(block.slice(0, 7), newest.slice(0, 7), id);
    assert.ok(block.includes(posts[(index + 1) % posts.length].id), id);
  });
});

test('the newest post is followed by the oldest, so the ring closes', () => {
  const posts = sized(20);
  assert.equal(ids(relatedPosts(posts, 'p19')).at(-1), 'p00');
  assert.equal(ids(relatedPosts(posts, 'p00')).at(-1), 'p01');
});

test('posts published on the same day follow one another by id, whatever order they arrive in', () => {
  const earlier = post('earlier', '01');
  const alpha = post('alpha', '08');
  const bravo = post('bravo', '08');

  for (const arrival of [
    [alpha, bravo, earlier],
    [earlier, bravo, alpha],
    [bravo, earlier, alpha],
  ]) {
    assert.deepEqual(ids(relatedPosts(arrival, 'earlier')), ['bravo', 'alpha']);
    assert.deepEqual(ids(relatedPosts(arrival, 'earlier', 1)), ['alpha']);
    assert.deepEqual(ids(relatedPosts(arrival, 'alpha', 1)), ['bravo']);
    assert.deepEqual(ids(relatedPosts(arrival, 'bravo', 1)), ['earlier']);
  }
});

test('a post marked noindex is not owed a link and does not carry one, because the gate counts only indexable sources', () => {
  for (const noindexed of [[3], [0, 11], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]]) {
    const posts = sized(12, noindexed);
    const indexable = new Set(posts.filter((entry) => !entry.data.noindex).map((entry) => entry.id));
    for (const arrival of arrivals(posts)) {
      const listers = listersOf(arrival);
      for (const id of indexable)
        assert.ok(
          listers.get(id).some((lister) => indexable.has(lister)),
          `${id} with ${noindexed} noindexed`
        );
    }
  }
});

test('a category with fewer than eight other posts lists all of them and pads nothing', () => {
  assert.deepEqual(ids(relatedPosts(category, 'second')), ['third', 'first']);
  assert.deepEqual(ids(relatedPosts(crowded(8), 'p3')), ['p7', 'p6', 'p5', 'p4', 'p2', 'p1', 'p0']);

  const pair = [post('older', '01'), post('newer', '10')];
  assert.deepEqual(ids(relatedPosts(pair, 'older')), ['newer']);
  assert.deepEqual(ids(relatedPosts(pair, 'newer')), ['older']);
});

test('a lone post, an empty category and a block of no slots have no related posts', () => {
  assert.deepEqual(relatedPosts([post('only', '01')], 'only'), []);
  assert.deepEqual(relatedPosts([], 'only'), []);
  assert.deepEqual(relatedPosts(crowded(5), 'p2', 0), []);
});

test('an id outside the category is given the newest eight, because it has no place in the ring', () => {
  assert.deepEqual(ids(relatedPosts(crowded(12), 'stranger')), ['p11', 'p10', 'p9', 'p8', 'p7', 'p6', 'p5', 'p4']);
});

const inCategory = (posts, category) => posts.map((entry) => ({ ...entry, data: { ...entry.data, category } }));

test('every page is given the neighbours and the block of its own category and of no other', () => {
  const governance = inCategory(sized(12), 'governance');
  const executive = inCategory(sized(12), 'executive').map((entry) => ({ ...entry, id: `e${entry.id}` }));
  const props = postPageProps([...governance.slice(0, 6), ...executive, ...governance.slice(6)]);

  assert.equal(props.length, 24);
  for (const { post, previous, next, related } of props) {
    const own = post.data.category;
    assert.equal(previous.data.category, own, post.id);
    assert.equal(next.data.category, own, post.id);
    for (const other of related) assert.equal(other.data.category, own, post.id);
  }
});

test('a page keeps the order the posts arrived in, and a lone post of a category has neither neighbours nor a block', () => {
  const props = postPageProps([
    ...inCategory(sized(3), 'governance'),
    ...inCategory([post('only', '01')], 'executive'),
  ]);

  assert.deepEqual(
    props.map(({ post }) => post.id),
    ['p00', 'p01', 'p02', 'only']
  );
  assert.deepEqual(props.at(-1), { post: props.at(-1).post, previous: null, next: null, related: [] });
});

test('a page lists every post of a growing category in some other page, at every size and arrival order', () => {
  for (let size = 2; size <= 40; size += 1) {
    const posts = inCategory(sized(size), 'governance');
    for (const arrival of arrivals(posts)) {
      const listed = new Set(postPageProps(arrival).flatMap(({ related }) => related.map((entry) => entry.id)));
      for (const { id } of posts) assert.ok(listed.has(id), `${id} of ${size}`);
    }
  }
});
