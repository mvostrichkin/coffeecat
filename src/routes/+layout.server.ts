import { getLastUpdateTime } from '#lib/server/itemsDataFetcher.ts';


export const load = async () => {
  const lastUpdatedUTC = await getLastUpdateTime();

  return { lastUpdatedUTC };
}
