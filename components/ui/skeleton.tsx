import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
	return (
		<div
			data-slot='skeleton'
			className={cn('animate-pulse rounded-md bg-muted', className)}
			{...props}
		/>
	);
}

export { Skeleton };

// цей код створює компонент Skeleton — це заглушка під час завантаження (loading placeholder).
// Наприклад, поки дані з API ще не прийшли, замість контенту показується сіра анімація.
