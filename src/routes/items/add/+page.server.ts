import type { Actions } from './$types';
import { addItem } from '#lib/server/itemsDataFetcher.ts';

export const actions = {
    default: async ({ request }) => {
      const data = await request.formData();
      const id = data.get('id');
      const name = data.get('name');
      const price = data.get('price');
      const shelfLife = Number(data.get('shelflife'));

      const result = await addItem({
        external_id: Number(id),
        name: String(name),
        sellingPrice: String(price),
        shelfLife: shelfLife > 0 ? shelfLife : null
      });
      console.log(result);
      return { success: true, id: result.insertedId, name: result.name };
    }
} satisfies Actions;
