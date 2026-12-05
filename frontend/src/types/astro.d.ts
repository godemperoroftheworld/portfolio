declare module "*.astro" {
  import type { AstroComponentFactory } from "@astrojs/runtime/types";

  const component: AstroComponentFactory;
  export default component;
}
