// Only files listed here can be requested, so nobody else can use your bot token.
const FILES = {
  "40v1_vial.bin":
    "https://cdn.discordapp.com/attachments/486809044946911234/1014814131154587739/40v1_vial.bin",
};

const cache = new Map();

export default {
  async fetch(request, env) {
    const name = new URL(request.url).pathname.slice(1);
    if (!Object.hasOwn(FILES, name)) return new Response("Not found", { status: 404 });

    let hit = cache.get(name);
    if (!hit || hit.expires - Date.now() < 3600_000) {
      const response = await fetch("https://discord.com/api/v10/attachments/refresh-urls", {
        method: "POST",
        headers: {
          Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`,
          "Content-Type": "application/json",
          "User-Agent": "DiscordBot (https://github.com, 1.0)",
        },
        body: JSON.stringify({ attachment_urls: [FILES[name]] }),
      });
      if (!response.ok) return new Response(`Discord error ${response.status}`, { status: 502 });

      const url = (await response.json()).refreshed_urls?.[0]?.refreshed;
      if (!url) return new Response("Discord returned no link", { status: 502 });

      const expires = parseInt(new URL(url).searchParams.get("ex"), 16) * 1000;
      hit = { url, expires };
      cache.set(name, hit);
    }
    return Response.redirect(hit.url, 302);
  },
};
