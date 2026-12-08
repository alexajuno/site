import { Bookmark, CornerDownLeft, ExternalLink, File, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/ui/command';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import type { SearchIndex } from '@/lib/search';

const DOUBLE_SHIFT_MS = 400;

const item =
	'min-h-[46px] cursor-pointer gap-2.5 rounded-row! px-2.5 py-1 data-selected:bg-selection data-selected:text-on-selection data-selected:[&_*]:text-on-selection! [&>.lucide-check]:hidden';
const group =
	'p-0 px-2 **:[[cmdk-group-heading]]:flex **:[[cmdk-group-heading]]:h-[26px] **:[[cmdk-group-heading]]:items-center **:[[cmdk-group-heading]]:px-2.5 **:[[cmdk-group-heading]]:py-0 **:[[cmdk-group-heading]]:text-[11px] **:[[cmdk-group-heading]]:font-semibold **:[[cmdk-group-heading]]:text-ink-4';

function Marked({ text, query }: { text: string; query: string }) {
	const at = query ? text.toLowerCase().indexOf(query) : -1;
	if (at < 0) return text;
	return (
		<>
			{text.slice(0, at)}
			<b className="font-extrabold text-heading">{text.slice(at, at + query.length)}</b>
			{text.slice(at + query.length)}
		</>
	);
}

function find(index: SearchIndex | null, query: string) {
	const has = (...texts: string[]) => texts.some((text) => text.toLowerCase().includes(query));
	return {
		posts: index?.posts.filter(({ title, slug }) => has(title, slug)) ?? [],
		bookmarks: index?.bookmarks.filter(({ title, host }) => has(title, host)) ?? [],
	};
}

const firstValue = ({ posts, bookmarks }: ReturnType<typeof find>) => posts[0]?.slug ?? bookmarks[0]?.url ?? '';

export function SearchEverywhere() {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState('');
	const [value, setValue] = useState('');
	const [index, setIndex] = useState<SearchIndex | null>(null);
	const input = useRef<HTMLInputElement>(null);

	const needle = query.trim().toLowerCase();
	const results = find(index, needle);

	useEffect(() => {
		let lastShift = 0;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Shift' || event.ctrlKey || event.altKey || event.metaKey) {
				lastShift = 0;
				return;
			}
			if (event.repeat) return;
			if (event.timeStamp - lastShift < DOUBLE_SHIFT_MS) {
				lastShift = 0;
				setOpen(true);
			} else {
				lastShift = event.timeStamp;
			}
		};
		const onPointerDown = () => (lastShift = 0);
		const onClick = (event: MouseEvent) => {
			if ((event.target as Element).closest('[data-open-search]')) setOpen(true);
		};

		window.addEventListener('keydown', onKeyDown, true);
		window.addEventListener('pointerdown', onPointerDown, true);
		document.addEventListener('click', onClick);
		return () => {
			window.removeEventListener('keydown', onKeyDown, true);
			window.removeEventListener('pointerdown', onPointerDown, true);
			document.removeEventListener('click', onClick);
		};
	}, []);

	useEffect(() => {
		for (const opener of document.querySelectorAll('[data-open-search]')) {
			opener.setAttribute('aria-expanded', String(open));
		}
		if (!open) {
			setQuery('');
			return;
		}
		if (index) return;
		fetch('/search.json')
			.then((response) => response.json())
			.then((loaded: SearchIndex) => {
				setIndex(loaded);
				setValue(firstValue(find(loaded, '')));
			});
	}, [open, index]);

	function search(next: string) {
		setQuery(next);
		setValue(firstValue(find(index, next.trim().toLowerCase())));
	}

	function openPost(slug: string) {
		setOpen(false);
		window.location.assign(`/scratches/${slug}`);
	}

	function openBookmark(url: string) {
		setOpen(false);
		window.open(url, '_blank', 'noopener');
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent
				showCloseButton={false}
				initialFocus={input}
				aria-describedby={undefined}
				className="top-14 flex w-[calc(100%-16px)] max-w-none translate-y-0 flex-col gap-0 overflow-hidden rounded-panel border border-line-pop bg-pop p-0 shadow-pop ring-0 sm:max-w-[640px] md:top-[130px]"
			>
				<div className="flex h-[38px] items-center justify-between pr-2 pl-4">
					<DialogTitle className="text-xs font-semibold text-heading">Search Everywhere</DialogTitle>
					<DialogClose
						render={<Button variant="ghost" size="icon-xs" className="text-ink-3 md:hidden" />}
						aria-label="Close"
					>
						<X />
					</DialogClose>
				</div>

				<Command
					shouldFilter={false}
					value={value}
					onValueChange={setValue}
					label="Search Everywhere"
					className="rounded-none! bg-transparent p-0"
				>
					<div className="relative border-b border-line-pop [&_[data-slot=command-input-wrapper]]:p-0 [&_[data-slot=input-group]]:h-11! [&_[data-slot=input-group]]:rounded-none! [&_[data-slot=input-group]]:border-0 [&_[data-slot=input-group]]:bg-transparent [&_[data-slot=input-group]]:ring-0! [&_[data-slot=input-group-addon]]:hidden">
						<Search
							className="pointer-events-none absolute top-1/2 left-4 size-3.5 -translate-y-1/2 text-ink-3"
							aria-hidden="true"
						/>
						<CommandInput
							ref={input}
							value={query}
							onValueChange={search}
							className="h-11 pr-4! pl-11! text-[15px]! caret-brand"
						/>
					</div>

					<CommandList className="max-h-[min(420px,60dvh)] py-2">
						{index && <CommandEmpty className="px-4 py-1 text-left text-[13px] text-ink-4">Nothing found.</CommandEmpty>}
						{results.posts.length > 0 && (
							<CommandGroup heading="Scratches" className={group}>
								{results.posts.map(({ slug, title }) => (
									<CommandItem key={slug} value={slug} onSelect={() => openPost(slug)} className={item}>
										<File className="size-3.5! text-ink-4" aria-hidden="true" />
										<span className="flex min-w-0 flex-1 flex-col gap-0.5">
											<span className="truncate text-[13px] text-ink">
												<Marked text={title} query={needle} />
											</span>
											<span className="truncate text-[11.5px] text-ink-4">
												<Marked text={`${slug}.md`} query={needle} />
											</span>
										</span>
									</CommandItem>
								))}
							</CommandGroup>
						)}
						{results.bookmarks.length > 0 && (
							<CommandGroup heading="Bookmarks" className={group}>
								{results.bookmarks.map(({ url, title, host, date }) => (
									<CommandItem key={url} value={url} onSelect={() => openBookmark(url)} className={item}>
										<Bookmark className="size-3.5! text-warning" aria-hidden="true" />
										<span className="flex min-w-0 flex-1 flex-col gap-0.5">
											<span className="truncate text-[13px] text-ink">
												<Marked text={title} query={needle} />
											</span>
											<span className="truncate text-[11.5px] text-ink-4">
												<Marked text={host} query={needle} /> · {date}
											</span>
										</span>
										<ExternalLink className="size-3.5! text-ink-3" aria-hidden="true" />
									</CommandItem>
								))}
							</CommandGroup>
						)}
					</CommandList>
				</Command>

				<p className="hidden h-[34px] items-center gap-1 border-t border-line-pop px-4 text-[11px] text-ink-4 md:flex">
					↑↓ move · <CornerDownLeft className="size-3" aria-label="enter" /> open · esc close
				</p>
			</DialogContent>
		</Dialog>
	);
}
