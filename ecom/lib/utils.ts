import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const buildQuery = (
  params: Record<string, string | string[] | undefined>
) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      if (Array.isArray(value)) {
        // join array into comma-separated string
        query.append(key, value.join(','));
      } else {
        query.append(key, value);
      }
    }
  });

  return query.toString();
};
