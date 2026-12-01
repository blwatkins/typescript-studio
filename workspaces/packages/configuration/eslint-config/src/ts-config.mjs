/*
 * Copyright (c) 2026 Brittni Watkins.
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

import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import esX from 'eslint-plugin-es-x';
import jsdoc from 'eslint-plugin-jsdoc';
import globals from 'globals';
import tsEslint from 'typescript-eslint';

import { defineConfig, globalIgnores } from 'eslint/config';

import { eslintRules } from './rules/eslint.mjs';
import { jsdocRules } from './rules/jsdoc.mjs';
import { stylisticRules } from './rules/stylistic.mjs';
import { typescriptRules } from './rules/typescript.mjs';

/**
 * Builds the ESLint configuration for TypeScript files.
 *
 * @returns {object}
 */
export function buildTypeScriptConfig() {
    return defineConfig([
        globalIgnores([
            '_compiled/**',
            '_coverage/**',
            '_dist/**',
            '_doc/**',
            '**/*.js',
            '**/*.cjs',
            '**/*.mjs',
            '**/*.jsx'
        ]),
        {
            files: [
                '**/*.ts',
                '**/*.d.ts',
                '**/*.mts',
                '**/*.d.mts',
                '**/*.cts',
                '**/*.d.cts',
                '**/*.tsx'
            ],
            plugins: {
                'es-x': esX,
                '@stylistic': stylistic
            },
            extends: [
                eslint.configs.recommended,
                stylistic.configs.recommended,
                esX.configs['flat/restrict-to-es2024'],
                ...tsEslint.configs.recommendedTypeChecked,
                ...tsEslint.configs.strictTypeChecked,
                ...tsEslint.configs.stylisticTypeChecked
            ],
            languageOptions: {
                ecmaVersion: 2024,
                sourceType: 'module',
                parserOptions: {
                    projectService: true
                },
                globals: {
                    ...globals.node
                }
            },
            rules: {
                ...eslintRules,
                ...stylisticRules,
                ...typescriptRules
            }
        },
        {
            files: ['src/**/*.ts'],
            plugins: {
                jsdoc
            },
            extends: [
                jsdoc.configs['flat/recommended-typescript']
            ],
            rules: {
                ...jsdocRules
            }
        }
    ]);
}
