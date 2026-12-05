/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { PaletteColorUtility, PaletteColor } from '@blwatkins/palette-schemas';
import { HexColorUtility, ValueRangeError, throwError } from '@blwatkins/utils';

/**
 * Map of RGB hex colors to {@link PaletteColor} objects.
 */
export class PaletteColorMap extends Map<string, PaletteColor> {
    public override delete(key: string): boolean {
        if (!HexColorUtility.isHexColorRGB(key)) {
            return false;
        }

        return super.delete(key.toUpperCase());
    }

    public override get(key: string): PaletteColor | undefined {
        if (!HexColorUtility.isHexColorRGB(key)) {
            return undefined;
        }

        return super.get(key.toUpperCase());
    }

    public override has(key: string): boolean {
        if (!HexColorUtility.isHexColorRGB(key)) {
            return false;
        }

        return super.has(key.toUpperCase());
    }

    public override set(key: string, value: PaletteColor): this {
        HexColorUtility.assertHexColorRGB(key, 'key must be a well-formed RGB hex color.');
        PaletteColorUtility.assertPaletteColor(value, 'value must be a well-formed PaletteColor.');

        if (key.toUpperCase() !== value.hex.toUpperCase()) {
            throwError(ValueRangeError, 'key must match value hex color.');
        }

        return super.set(key.toUpperCase(), value);
    }

    public add(color: PaletteColor): this {
        PaletteColorUtility.assertPaletteColor(color, 'color must be a well-formed PaletteColor.');
        return this.set(color.hex, color);
    }
}
