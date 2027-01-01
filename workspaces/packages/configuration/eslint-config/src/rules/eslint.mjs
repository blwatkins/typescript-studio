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
 * Rules from `eslint`.
 *
 * @see {@link https://eslint.org/docs/latest/rules/ ESLint - Rules Reference}
 *
 * @type {object}
 */
export const eslintRules = {
    'array-callback-return': ['error', {
        checkForEach: true
    }],

    'no-await-in-loop': 'error',

    'no-cond-assign': ['error', 'always'],

    'no-constant-condition': ['error', {
        checkLoops: 'all'
    }],

    'no-constructor-return': 'error',

    'no-duplicate-imports': ['error', {
        includeExports: true
    }],

    'no-inner-declarations': ['error', 'both'],

    'no-promise-executor-return': 'error',

    'no-self-compare': 'error',

    'no-template-curly-in-string': 'error',

    'no-unmodified-loop-condition': 'error',

    'no-unreachable-loop': 'error',

    'no-unsafe-negation': ['error', {
        enforceForOrderingRelations: true
    }],

    'no-unsafe-optional-chaining': ['error', {
        disallowArithmeticOperators: true
    }],

    'no-useless-assignment': 'error',

    'require-atomic-updates': 'error',

    'require-await': 'error',

    'use-isnan': ['error', {
        enforceForSwitchCase: true,
        enforceForIndexOf: true
    }],

    'valid-typeof': ['error', {
        requireStringLiterals: true
    }],

    'one-var': ['error', 'never']
};
