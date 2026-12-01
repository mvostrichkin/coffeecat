import { getInvoiceById, postInvoice, unpostInvoice } from '#lib/server/itemsDataFetcher.ts';
import type { Actions } from './$types';
import { redirect } from '@sveltejs/kit';

export const load = async ({ params }) => {
  console.log(`Invoice ID: ${params.slug}`);
  const invoice = await getInvoiceById(params.slug);
  return { invoice };
}

export const actions = {
  post: async({ params }) => {
    const result = await postInvoice(<number><unknown>params.slug);
    return result;
  },
  unpost: async ({ params }) => {
    const result = await unpostInvoice(<number><unknown>params.slug);
    return result;
  },
  archive: async ({ params }) => {
    return { success: true }
  }
} satisfies Actions;
