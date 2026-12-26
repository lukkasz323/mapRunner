export type Attribute = 'str' | 'dex' | 'int';

export class Mod {
    constructor(public attribute?: Attribute, public value?: number) {
    }
}