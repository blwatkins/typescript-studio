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
 * Rules from `@stylistic/eslint-plugin`.
 *
 * @see {@link https://eslint.style/rules#rules ESLint Stylistic - Rules}
 *
 * @type {object}
 */
export const stylisticRules = {
    '@stylistic/brace-style': ['error', '1tbs'],

    '@stylistic/no-extra-semi': 'error',

    '@stylistic/function-call-spacing': ['error', 'never'],

    '@stylistic/comma-dangle': ['error', 'never'],

    '@stylistic/indent': ['error', 4, {
        SwitchCase: 1,
        FunctionDeclaration: {
            parameters: 'first'
        },
        FunctionExpression: {
            parameters: 'first'
        }
    }],

    '@stylistic/indent-binary-ops': ['error', 4],

    '@stylistic/list-style': ['error', {
        singleLine: {
            maxItems: 5
        },
        overrides: {
            '{}': {
                singleLine: {
                    spacing: 'always',
                    maxItems: 5
                }
            }
        }
    }],

    '@stylistic/member-delimiter-style': ['error', {
        multiline: {
            delimiter: 'semi',
            requireLast: true
        },
        singleline: {
            delimiter: 'semi',
            requireLast: true
        }
    }],

    '@stylistic/operator-linebreak': ['error', 'before'],

    '@stylistic/quotes': ['error', 'single', {
        avoidEscape: true,
        allowTemplateLiterals: 'always'
    }],

    '@stylistic/semi': ['error', 'always']
};
