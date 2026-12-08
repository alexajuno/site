export type SearchIndex = {
	posts: { slug: string; title: string }[];
	bookmarks: { url: string; title: string; host: string; date: string }[];
};
