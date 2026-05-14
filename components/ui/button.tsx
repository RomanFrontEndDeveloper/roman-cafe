import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
	'group/button inline-flex shrink-0 items-center justify-center border border-transparent whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
	{
		variants: {
			variant: {
				default: 'bg-[#FE5F00] text-white hover:bg-[#E65600] shadow-sm',

				outline:
					'border-[#FE5F00] text-[#FE5F00] bg-transparent hover:bg-[#FE5F00]/10 hover:text-[#FE5F00]',

				secondary: 'bg-[#FFF4EE] text-[#FE5F00] hover:bg-[#FFE8DB]',

				ghost: 'text-[#FE5F00] hover:bg-[#FE5F00]/10 hover:text-[#FE5F00]',

				destructive: 'bg-red-500 text-white hover:bg-red-600 shadow-sm',

				link: 'text-[#FE5F00] underline-offset-4 hover:underline',
			},

			size: {
				default:
					'h-[50px] px-[18px] gap-2 rounded-full text-[16px] font-semibold',

				xs: 'h-[32px] px-3 rounded-full text-xs font-medium',

				sm: 'h-[40px] px-4 rounded-full text-sm font-medium',

				lg: 'h-[56px] px-6 rounded-full text-[18px] font-semibold',

				icon: 'size-[50px] rounded-full',

				'icon-xs': 'size-[32px] rounded-full',

				'icon-sm': 'size-[40px] rounded-full',

				'icon-lg': 'size-[56px] rounded-full',
			},
		},

		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	},
);

function Button({
	className,
	variant = 'default',
	size = 'default',
	asChild = false,
	...props
}: React.ComponentProps<'button'> &
	VariantProps<typeof buttonVariants> & {
		asChild?: boolean;
	}) {
	const Comp = asChild ? Slot.Root : 'button';

	return (
		<Comp
			data-slot='button'
			data-variant={variant}
			data-size={size}
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
