declare module 'mydefined:package3hl16smu1p/itf-sn3qxkhktg' {
  export function fDez5edj(a0: string): string;
  export function fCph90o7(a0: Varnl7r84, a1: Array<Varnl7r84 | undefined>): Res0;
  /**
   * # Variants
   * 
   * ## `"e0"`
   * 
   * ## `"e1"`
   * 
   * ## `"e2"`
   * 
   * ## `"e3"`
   * 
   * ## `"e4"`
   */
  export type Enma05g1x = 'e0' | 'e1' | 'e2' | 'e3' | 'e4';
  export type Varnl7r84 = Varnl7r84C0 | Varnl7r84C1 | Varnl7r84C2;
  export interface Varnl7r84C0 {
    tag: 'c0',
    val: number,
  }
  export interface Varnl7r84C1 {
    tag: 'c1',
    val: Array<Res0>,
  }
  export interface Varnl7r84C2 {
    tag: 'c2',
    val: Res0 | undefined,
  }
  export type Result<T, E> = { tag: 'ok', val: T } | { tag: 'err', val: E };
  
  export class Res0 {
    constructor(name: string, p0: number)
    getName(): string;
    mPul5nwq(a0: Result<Varnl7r84 | undefined, string>, a1: [[Res0, string], string]): Varnl7r84;
    static sX9vw3rt(a0: Res0, a1: Res0): Varnl7r84;
    static sBd9si5g(a0: Result<Res0, string>): string;
  }
}
