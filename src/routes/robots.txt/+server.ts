import { ROBOTS_TXT } from "$app/env/private";

export const prerender = true;

/**
 * Enable or disable indexing of the site.
 *
 * @link https://www.robotstxt.org/robotstxt.html
 */
export const GET = () => {
  let allow = true;

  if (ROBOTS_TXT === "noindex") {
    allow = false;
  } else if (ROBOTS_TXT !== "index") {
    console.warn("Invalid ROBOTS_TXT env, expecting 'noindex' or 'index'");
  }

  return new Response(`User-agent: *
Disallow:${allow ? "" : " /"}
`);
};
