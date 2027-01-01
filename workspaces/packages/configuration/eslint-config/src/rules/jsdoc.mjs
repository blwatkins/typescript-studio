/*
 * Copyright (c) 2026-2027 Brittni Watkins.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"),
 * to deal in the Software without restriction, including without limitation
 * the rights to use, copy, modify, merge, publish, distribute, sublicense,
 * and/or sell copies of the Software, and to permit persons to whom
 * the Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included
 * in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
 * INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE
 * AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE
 * FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
 * ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 *
 * SPDX-License-Identifier: MIT
 */

/**
 * Rules from `eslint-plugin-jsdoc`.
 *
 * @see {@link https://github.com/gajus/eslint-plugin-jsdoc#user-content-eslint-plugin-jsdoc-rules GitHub - gajus/eslint-plugin-jsdoc - Rules}
 *
 * @type {object}
 */
export const jsdocRules = {
    'jsdoc/check-access': 'error',

    'jsdoc/check-alignment': 'error',

    'jsdoc/check-param-names': 'error',

    'jsdoc/check-tag-names': ['error', {
        typed: false,
        definedTags: ['since', 'category']
    }],

    'jsdoc/check-types': 'error',

    'jsdoc/empty-tags': 'error',

    'jsdoc/escape-inline-tags': 'error',

    'jsdoc/implements-on-classes': 'error',

    'jsdoc/multiline-blocks': 'error',

    'jsdoc/no-defaults': 'error',

    'jsdoc/no-multi-asterisks': 'error',

    'jsdoc/no-types': 'off',

    'jsdoc/reject-any-type': 'error',

    'jsdoc/reject-function-type': 'error',

    'jsdoc/require-description': 'error',

    'jsdoc/require-jsdoc': 'error',

    'jsdoc/require-param': 'error',

    'jsdoc/require-param-description': 'off',

    'jsdoc/require-param-name': 'error',

    'jsdoc/require-param-type': 'error',

    'jsdoc/require-returns': ['error', {
        forceRequireReturn: true,
        forceReturnsWithAsync: true
    }],

    'jsdoc/require-returns-check': 'error',

    'jsdoc/require-returns-description': 'off',

    'jsdoc/require-returns-type': 'error',

    'jsdoc/require-throws': 'error',

    'jsdoc/require-throws-type': 'error',

    'jsdoc/sort-tags': ['error', {
        tagSequence: [
            { tags: ['remarks'] },
            { tags: ['see'] },
            { tags: ['template'] },
            { tags: ['param'] },
            { tags: ['returns'] },
            { tags: ['throws'] },
            { tags: ['default'] },
            { tags: ['example'] },
            { tags: ['deprecated'] },
            { tags: [
                'type',
                'readonly',
                'private',
                'protected',
                'public',
                'abstract',
                'override',
                'since',
                'category'
            ]}
        ]
    }],

    'jsdoc/tag-lines': ['error', 'any', {
        startLines: null,
        endLines: null
    }],

    'jsdoc/ts-no-empty-object-type': 'error',

    'jsdoc/valid-types': 'error'
};
