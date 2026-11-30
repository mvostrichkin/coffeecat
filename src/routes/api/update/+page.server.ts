import { fetchOFD } from "#lib/server/itemsDataFetcher.ts";
import { redirect } from "@sveltejs/kit";

export const load = async () => {
    const result = await fetchOFD();
    redirect(300, '/');
}
