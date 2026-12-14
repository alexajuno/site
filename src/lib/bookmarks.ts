import { getCollection } from 'astro:content';
import { formatDayMonth, getYear } from '@/lib/posts';

export type Bookmark = {
	url: string;
	title: string;
	note?: string;
	host: string;
	added: Date;
	shownDate: string;
};

export type BookmarkYear = { year: number; bookmarks: Bookmark[] };

export async function getSortedBookmarks(): Promise<Bookmark[]> {
	const entries = await getCollection('bookmarks');
	return entries
		.sort((a, b) => b.data.added.valueOf() - a.data.added.valueOf())
		.map(({ data: { url, title, note, added } }) => ({
			url,
			title,
			note,
			added,
			host: new URL(url).hostname.replace(/^www\./, ''),
			shownDate: formatDayMonth(added),
		}));
}

export async function getBookmarksByYear(): Promise<BookmarkYear[]> {
	return [...Map.groupBy(await getSortedBookmarks(), (bookmark) => getYear(bookmark.added))].map(([year, bookmarks]) => ({
		year,
		bookmarks,
	}));
}
