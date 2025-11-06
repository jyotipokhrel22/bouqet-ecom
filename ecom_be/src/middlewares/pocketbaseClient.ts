// pocketbaseClient.ts
import PocketBase from 'pocketbase';

export const pb = new PocketBase(process.env.POCKERBASE_BASE_URL);
