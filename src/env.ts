import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  PUBLIC_API_ENDPOINT: { public: true, static: true },
  ROBOTS_TXT: { static: true },
});
