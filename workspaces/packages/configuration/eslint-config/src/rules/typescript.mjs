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
 * Rules from `typescript-eslint`.
 *
 * @see {@link https://typescript-eslint.io/rules/#rules typescript-eslint - Rules}
 *
 * @type {object}
 */
export const typescriptRules = {
    'dot-notation': 'off',
    '@typescript-eslint/dot-notation': 'error',

    'no-array-constructor': 'off',
    '@typescript-eslint/no-array-constructor': 'error',

    'no-empty-function': 'off',
    '@typescript-eslint/no-empty-function': ['error', {
        allow: []
    }],

    'no-loop-func': 'off',
    '@typescript-eslint/no-loop-func': 'error',

    'no-loss-of-precision': 'off',
    '@typescript-eslint/no-loss-of-precision': 'error',

    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'error',

    'no-unused-expressions': 'off',
    '@typescript-eslint/no-unused-expressions': ['error', {
        allowShortCircuit: false
    }],

    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_'
    }],

    'no-use-before-define': 'off',
    '@typescript-eslint/no-use-before-define': 'error',

    'no-useless-constructor': 'off',
    '@typescript-eslint/no-useless-constructor': 'error',

    'require-await': 'off',
    '@typescript-eslint/require-await': 'error',

    '@typescript-eslint/class-literal-property-style': ['error', 'getters'],

    '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],

    '@typescript-eslint/no-deprecated': 'warn',

    '@typescript-eslint/no-dynamic-delete': 'error',

    '@typescript-eslint/no-explicit-any': 'error',

    '@typescript-eslint/no-extraneous-class': ['error', {
        allowStaticOnly: true
    }],

    '@typescript-eslint/no-inferrable-types': 'off',

    '@typescript-eslint/no-unnecessary-type-annotations': 'off',

    '@typescript-eslint/no-unsafe-member-access': 'error',

    '@typescript-eslint/prefer-for-of': 'error',

    '@typescript-eslint/restrict-template-expressions': ['error', {
        allowNumber: true,
        allowBoolean: true
    }]
};
