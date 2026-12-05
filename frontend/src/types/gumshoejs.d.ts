declare module "gumshoejs" {
  export interface GumshoeOptions {
    navClass?: string;
    contentClass?: string;
    nested?: boolean;
    nestedClass?: string;
    offset?: number | (() => number);
    reflow?: boolean;
    events?: boolean;
  }

  export default class Gumshoe {
    constructor(
      selector: string | Element[] | NodeListOf<Element>,
      options?: GumshoeOptions,
    );
    setup(): void;
    detect(): void;
    destroy(): void;
  }
}
