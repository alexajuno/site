import { getSortedBookmarks } from '@/lib/bookmarks';
import { getSortedPosts } from '@/lib/posts';
import type { SearchIndex } from '@/lib/search';

export async function GET() {
	const index: SearchIndex = {
		posts: (await getSortedPosts()).map((post) => ({ slug: post.id, title: post.data.title })),
		bookmarks: (await getSortedBookmarks()).map(({ url, title, host, shownDate }) => ({
			url,
			title,
			host,
			date: shownDate,
		})),
	};

	return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
