import { HOME_DATA } from "@/data/home";
import type { HomeData } from "@/types/home";

/**
 * Async server-side data loader for the InvestoXpert homepage.
 * Keeps data fetching isolated from UI components so it can later be backed
 * by a CMS or API without refactoring page or section components.
 */
export async function getHomeData(): Promise<HomeData> {
  return Promise.resolve(HOME_DATA);
}
