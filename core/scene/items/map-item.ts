
import { Item } from './item.js';
import { Rarity, IRarity } from './components/rarity.js';
import { Character } from '../character.js';
import { ItemType } from './item-type.js';

export class MapItem extends Item implements IRarity {
    $displayName = 'Map';
    $type: ItemType = 'Map';
    rarity = new Rarity();

    constructor(public tier: number) {
        super();
    }

    getSurvivability(character: Character): number {
        const strFactor = 1 + (0.01 * character.finalStr);
        const formula = 1 * strFactor;
        return formula; // No clamp for now - clamp(formula, 0, 1)
    }
}