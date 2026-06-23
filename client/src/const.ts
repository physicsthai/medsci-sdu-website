export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Standalone build: send unauthenticated users to the local login page.
export const getLoginUrl = () => "/login";
