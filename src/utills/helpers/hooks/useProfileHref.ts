"use client";

import { APP_PROFILE_HREF, APP_QUERY } from "@/utills/helpers/appMode";
import { useMediaQuery } from "./useMediaQuery";

/** Where a login ends: the app has a profile of its own. */
export function useProfileHref(): string {
  return useMediaQuery(APP_QUERY) ? APP_PROFILE_HREF : "/profile";
}
