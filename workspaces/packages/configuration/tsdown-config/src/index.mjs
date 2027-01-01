/*
 * Copyright (c) 2024-2027 Brittni Watkins. All rights reserved.
 */

import { defineConfig } from 'tsdown';

/**
 * Builds the tsdown configuration.
 *
 * @param {boolean} [minify]
 *
 * @returns {object} The tsdown configuration object.
 */
export function buildConfig(minify = false) {
    return defineConfig({
        entry: {
            index: './src/index.ts'
        },
        outDir: './_dist',
        sourcemap: false,
        clean: true,
        dts: true,
        failOnWarn: true,
        minify: minify === true,
        format: ['esm']
    });
}
