import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// Беремо всі класи
// Склеюємо їх (clsx)
// Прибираємо конфлікти Tailwind (twMerge)
// Повертаємо готовий className
