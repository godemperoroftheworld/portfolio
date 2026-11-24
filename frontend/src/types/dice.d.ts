declare module "@3d-dice/dice-box" {
  export interface RollResult {
    qty: number;
    sides: number | string;
    modifier: number;
    value: number;
    rolls: { value: number | string; sides: number | string }[];
  }

  export interface DiceBoxConfig {
    id?: string;
    container?: string;
    assetPath: string;
    theme?: string;
    themeColor?: string;
    scale?: number;
    onRollComplete?: (results: RollResult[]) => void;
  }

  export interface RollOptions {
    theme?: string;
    themeColor?: string;
    newStartPoint?: boolean;
  }

  export default class DiceBox {
    constructor(config: DiceBoxConfig);
    init(): Promise<void>;
    roll(
      notation: string | object | unknown[],
      options?: RollOptions,
    ): Promise<RollResult[]>;
    add(
      notation: string | object | unknown[],
      options?: RollOptions,
    ): Promise<RollResult[]>;
    clear(): void;
  }
}
