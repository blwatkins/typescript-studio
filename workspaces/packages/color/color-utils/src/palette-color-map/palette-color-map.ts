/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility } from '@blwatkins/utils';

/**
 * Map of RGB hex colors to {@link PaletteColor} objects.
 */
export class PaletteColorMap extends Map<string, PaletteColor> {
    public override set(key: string, value: PaletteColor): this {
        HexColorUtility.assertHexColor(key);
        PaletteColorUtility.assertPaletteColor(value);
        return super.set(key.toUpperCase(), value);
    }

    public override get(key: string): PaletteColor | undefined {
        HexColorUtility.assertHexColor(key);
        return super.get(key.toUpperCase());
    }
}
