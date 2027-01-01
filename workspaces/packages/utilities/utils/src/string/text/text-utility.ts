/*
 * Copyright (c) 2026-2027 Brittni Watkins. All rights reserved.
 */

import { StaticInstanceError, StringFormatError, throwError } from '../../error';

import { StringUtility } from '../string-utility';

const regularExpressions = {
    textCharacters: /^(?:[\t\n\r\u0020-\u007E\u00A1-\u024F\u2022]|\p{RGI_Emoji})+$/v,
    rejectedTextCharacters: /[\u00A1\u00A4\u00A6-\u00A8\u00AA-\u00AD\u00AF\u00B1-\u00BF\u00C6\u00D0\u00D7\u00D8\u00DE\u00DF\u00E6\u00F0\u00F7\u00F8\u00FE\u0110-\u0111\u0126-\u0127\u0131-\u0133\u0138\u013F-\u0142\u0149-\u014B\u0152-\u0153\u0166-\u0167\u017F-\u019F\u01A2-\u01AE\u01B1-\u01CC\u01DD\u01E2-\u01E5\u01EE-\u01EF\u01F1-\u01F3\u01F6-\u01F7\u01FC-\u01FF\u021C-\u021D\u0220-\u0225\u0234-\u024F]|\r(?!\n)/
};

/**
 * Static properties and methods for validating text strings.
 *
 * This class is static and cannot be instantiated.
 */
export class TextUtility {
    /**
     * Private constructor.
     *
     * @throws {StaticInstanceError} When the class is instantiated.
     * {@link TextUtility} is a static class and cannot be instantiated.
     *
     * @private
     */
    private constructor() {
        throw new StaticInstanceError('TextUtility is a static class and cannot be instantiated.');
    }

    /**
     * Gets the regular expression for accepted text characters.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get textCharacters(): RegExp {
        return regularExpressions.textCharacters;
    }

    /**
     * Gets the regular expression for rejected text characters.
     *
     * @returns {RegExp}
     *
     * @public
     */
    public static get rejectedTextCharacters(): RegExp {
        return regularExpressions.rejectedTextCharacters;
    }

    /**
     * Is `input` a well-formed text string?
     *
     * @remarks A well-formed text string must fulfill the following requirements:
     * - Must be a string with at least one non-whitespace character.
     * - Must contain only tabs, line feeds, carriage returns, printable Basic Latin (U+0020 to U+007E), printable Latin-1 Supplement (U+00A1 to U+00FF), Latin Extended-A (U+0100 to U+017F), Latin Extended-B (U+0180 to U+024F), the bullet `•` (U+2022), or parts of emoji sequences recommended for general interchange (RGI).
     * - Must follow every carriage return with a line feed.
     * - Must not contain any of the following Latin-1 Supplement characters: the soft hyphen (U+00AD), or `¡ ¤ ¦ § ¨ ª « ¬ ¯ ± ² ³ ´ µ ¶ · ¸ ¹ º » ¼ ½ ¾ ¿ × Æ Ð Ø Þ ß æ ð ÷ ø þ`.
     * - Must not contain any Latin Extended-A or Latin Extended-B character that does not reduce to a single Basic Latin letter once its diacritics are removed, such as `Đ ı Ĳ ł ŉ Œ ſ ƒ Ǆ ǝ`.
     *
     * @see {@link StringUtility.isWhitespaceOnly}
     * @see {@link TextUtility.textCharacters}
     * @see {@link TextUtility.rejectedTextCharacters}
     *
     * @param {string} input
     *
     * @returns {boolean}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     *
     * @public
     */
    public static isText(input: string): boolean {
        return !StringUtility.isWhitespaceOnly(input)
            && TextUtility.textCharacters.test(input)
            && !TextUtility.rejectedTextCharacters.test(input);
    }

    /**
     * Asserts that `input` is a well-formed text string.
     *
     * @see {@link TextUtility.isText}
     *
     * @param {string} input
     * @param {string} [message]
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed text string.
     *
     * @public
     */
    public static assertText(input: string, message?: string): void {
        if (!TextUtility.isText(input)) {
            throwError(StringFormatError, 'Expected a well-formed text string.', message);
        }
    }
}
