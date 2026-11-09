async function triggerHook(env) {
  const response = await fetch(env.CLOUDFLARE_HOOK, { method: "POST" });

  if (!response.ok) {
    throw new Error(`Deploy hook responded ${response.status}`);
  }
}

function isAuthorized(request, env) {
  if (!env.WEBHOOK_SECRET) {
    return true;
  }

  return request.headers.get("authorization") === `Bearer ${env.WEBHOOK_SECRET}`;
}

export default {
  async fetch(request, env) {
    if (!isAuthorized(request, env)) {
      return new Response("Unauthorized", { status: 401 });
    }

    await triggerHook(env);

    return new Response("Triggered", { status: 202 });
  },

  async scheduled(_controller, env) {
    await triggerHook(env);
  },
};
