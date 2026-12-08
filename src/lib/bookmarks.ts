import { getCollection } from 'astro:content';
import { formatDayMonth, formatDayMonthYear, getYear } from '@/lib/posts';

export type Bookmark = {
	url: string;
	title: string;
	note?: string;
	host: string;
	added: Date;
	shownDate: string;
};

export async function getSortedBookmarks(): Promise<Bookmark[]> {
	const thisYear = getYear(new Date());
	const entries = await getCollection('bookmarks');
	return entries
		.sort((a, b) => b.data.added.valueOf() - a.data.added.valueOf())
		.map(({ data: { url, title, note, added } }) => ({
			url,
			title,
			note,
			added,
			host: new URL(url).hostname.replace(/^www\./, ''),
			shownDate: getYear(added) === thisYear ? formatDayMonth(added) : formatDayMonthYear(added),
		}));
}
