import type { Actions } from './$types';
import { addInvoice, getSuppliers, getItems } from '#lib/server/itemsDataFetcher.ts';

export const load = async () => {
  const suppliers = await getSuppliers();
  const items = await getItems();
  return { suppliers, items };
}

export const actions = {
    default: async ({ request }) => {
      const data = await request.formData();
      const invoiceDate = data.get('date');
      const supplierId = data.get('supplier_id');
      const items = data.get('items');

      // console.log('we\'re about to add the following');
      // console.log(invoiceDate);
      // console.log(supplierId);
      // console.log(items);
      // console.log('end');

      const invoiceResult = await addInvoice({
        received_at: typeof invoiceDate === 'string' ? new Date(invoiceDate) : undefined,
        supplierId: supplierId,
        items: JSON.parse(<string>items)
      });
      return invoiceResult;
    }
} satisfies Actions;
