import { createWalineWorker } from "@waline/worker";
import md5 from "md5";

const gravatar = (
  mail,
  tpl = "https://www.gravatar.com/avatar/{{mail|md5}}",
) =>
  !mail?.trim()
    ? ""
    : tpl.replace("{{mail|md5}}", md5(mail.trim().toLowerCase()));

const app = createWalineWorker({
  services: ({ bindings }) => ({
    avatar: {
      stringify: ({ avatar, mail, email }) =>
        avatar || gravatar(mail ?? email, bindings.GRAVATAR_STR),
    },
  }),
});

export default {
  fetch(request, env, ctx) {
    if (
      typeof env?.JWT_TOKEN !== "string" ||
      env.JWT_TOKEN.trim().length < 32
    ) {
      return new Response(
        "Configure JWT_TOKEN as a Worker secret (at least 32 characters).",
        {
          status: 503,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    const { pathname } = new URL(request.url);
    if (pathname === "/" || pathname === "/index.html") {
      return new Response("Not Found", {
        status: 404,
        headers: { "Cache-Control": "no-store" },
      });
    }

    return app.fetch(request, env, ctx);
  },
};
