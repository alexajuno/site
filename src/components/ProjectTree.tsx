import { ChevronRight, File, Folder } from 'lucide-react';
import { useRef, useState, type ReactElement } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

export type OpenFile =
	| { kind: 'readme' }
	| { kind: 'scratches' }
	| { kind: 'post'; slug: string; year: number }
	| { kind: 'missing' };

type Props = {
	years: { year: number; slugs: string[] }[];
	file: OpenFile;
};

const row =
	'flex h-[34px] shrink-0 items-center gap-1.5 rounded-row pr-[9px] text-[13px] text-ink-2 outline-none select-none hover:bg-raised focus-visible:ring-2 focus-visible:ring-ring md:h-[26px]';
const selected = 'bg-selection text-on-selection hover:bg-selection [&>svg]:text-selection-icon';
const indent = ['pl-[14px]', 'pl-[30px]', 'pl-[46px]'];

function Chevron({ className }: { className: string }) {
	return <ChevronRight className={cn('size-2.5 shrink-0 text-ink-3', className)} aria-hidden="true" />;
}

const Spacer = () => <span className="size-2.5 shrink-0" aria-hidden="true" />;

const icon = 'size-3.5 shrink-0 text-ink-3';

function FileLink({
	href,
	name,
	depth,
	current,
}: {
	href: string;
	name: string;
	depth: number;
	current: boolean;
}) {
	const label = useRef<HTMLSpanElement>(null);
	const [open, setOpen] = useState(false);
	const link: ReactElement = (
		<a href={href} aria-current={current ? 'page' : undefined} className={cn(row, indent[depth], current && selected)} />
	);

	return (
		<Tooltip
			open={open}
			onOpenChange={(next) => {
				const el = label.current;
				setOpen(next && !!el && el.scrollWidth > el.clientWidth);
			}}
		>
			<TooltipTrigger render={link}>
				<Spacer />
				<File className={icon} aria-hidden="true" />
				<span ref={label} className="min-w-0 truncate">
					{name}
				</span>
			</TooltipTrigger>
			<TooltipContent
				side="bottom"
				align="start"
				alignOffset={40}
				sideOffset={2}
				className="h-7 max-w-none rounded-row border border-line-tip bg-tip px-2.5 text-xs whitespace-nowrap text-ink shadow-pop [&>div]:hidden"
			>
				{name}
			</TooltipContent>
		</Tooltip>
	);
}

export function ProjectTree({ years, file }: Props) {
	const openYear = file.kind === 'post' ? file.year : years[0]?.year;
	const total = years.reduce((sum, { slugs }) => sum + slugs.length, 0);

	return (
		<TooltipProvider delay={300}>
			<nav aria-label="Project" className="flex flex-col">
				<details open className="group/root">
					<summary
						className={cn(row, indent[0], 'cursor-pointer list-none', file.kind === 'scratches' && selected)}
					>
						<Chevron className="group-open/root:rotate-90" />
						<Folder className={icon} aria-hidden="true" />
						<a href="/scratches" aria-current={file.kind === 'scratches' ? 'page' : undefined}>
							scratches
						</a>
						<span className="ml-auto text-[11px] text-ink-4">{total}</span>
					</summary>

					{years.map(({ year, slugs }) => (
						<details key={year} open={year === openYear} className="group/year">
							<summary className={cn(row, indent[1], 'cursor-pointer list-none')}>
								<Chevron className="group-open/year:rotate-90" />
								<Folder className={icon} aria-hidden="true" />
								<span>{year}</span>
								<span className="ml-auto text-[11px] text-ink-4">{slugs.length}</span>
							</summary>
							<div className="flex flex-col">
								{slugs.map((slug) => (
									<FileLink
										key={slug}
										href={`/scratches/${slug}`}
										name={`${slug}.md`}
										depth={2}
										current={file.kind === 'post' && file.slug === slug}
									/>
								))}
							</div>
						</details>
					))}
				</details>

				<FileLink href="/" name="README.md" depth={0} current={file.kind === 'readme'} />
			</nav>
		</TooltipProvider>
	);
}
