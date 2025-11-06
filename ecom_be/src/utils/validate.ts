import { z } from 'zod';

export const validateZod = <T>(data: T, schema: z.Schema<T>) => {
  const { success, data: parsedData, error } = schema.safeParse(data);
  if (!success) {
    return Promise.reject(error);
  } else {
    return Promise.resolve(parsedData);
  }
};
