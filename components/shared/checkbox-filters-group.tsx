'use client';

import React from 'react';
import type { FilterCheckboxProps } from './filter-checkbox';
import { FilterCheckbox } from './filter-checkbox';
import { Input } from '../ui';

type Item = FilterCheckboxProps;

interface Props {
	title: string;
	items: Item[];
	defaultItems?: Item[];
	limit?: number;
	searchInputPlaceholder?: string;
	onChange?: (values: string[]) => void;
	defaultValue?: string[];
	className?: string;
}

export const CheckboxFiltersGroup: React.FC<Props> = ({
	title,
	items,
	defaultItems,
	limit = 5,
	searchInputPlaceholder = 'Пошук...',
	className,
	onChange,
	defaultValue,
}) => {
	const [showAll, setShowAll] = React.useState(false);

	const [searchValue, setSearchValue] = React.useState('');

	const onChangeSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchValue(e.target.value);
	};

	const list = showAll
		? items.filter((item) =>
				item.text.toLowerCase().includes(searchValue.toLowerCase()),
			)
		: defaultItems.slice(0, limit);

	return (
		<div className={className}>
			<p className='font-bold mb-3'>{title}</p>

			{showAll && (
				<div className='mb-5'>
					<Input
						onChange={onChangeSearchInput}
						placeholder={searchInputPlaceholder}
						className='bg-gray-50 border-none'
					/>
				</div>
			)}

			<div className='scrollbar flex max-h-96 flex-col gap-4 overflow-auto pr-2'>
				{list.map((item, index) => (
					<FilterCheckbox
						key={index}
						text={item.text}
						value={item.value}
						endAdornment={item.endAdornment}
						checked={false}
						onCheckedChange={(checked) => console.log(checked)}
					/>
				))}
			</div>

			{items.length > limit && (
				<div
					className={
						showAll ? 'mt-4 border-t border-t-neutral-100' : ''
					}
				>
					<button
						onClick={() => setShowAll(!showAll)}
						className='mt-3 text-[var(--primary-orange)]'
					>
						{showAll ? 'Сховати' : '+ Показати всі'}
					</button>
				</div>
			)}
		</div>
	);
};
