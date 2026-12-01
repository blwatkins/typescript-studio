/*
 * Copyright (c) 2024-2026 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';

import { getPort } from './port.mjs';

/**
 * Builds the webpack configuration for a sketch.
 *
 * @param {string} sketchDir
 * @param {number} [port] - Optional port number for the webpack dev server configuration.
 * Should be an integer between 3000 and 9999.
 * @param {object} [overrides] - Optional overrides for the webpack configuration.
 *
 * @returns {object} The webpack configuration object.
 */
export function buildSketchConfig(sketchDir, port, overrides) {
    return {
        entry: path.join(sketchDir, 'src/main.ts'),
        module: {
            rules: [
                {
                    test: /\.tsx?$/,
                    use: 'ts-loader',
                    exclude: /node_modules/
                },
                {
                    test: /\.css$/i,
                    use: [
                        MiniCssExtractPlugin.loader,
                        'css-loader'
                    ]
                }
            ]
        },
        resolve: {
            extensions: ['.js', '.jsx', '.ts', '.tsx']
        },
        plugins: [
            new HtmlWebpackPlugin({
                inject: 'body',
                favicon: path.join(sketchDir, '/assets/icon/favicon.ico'),
                template: path.join(sketchDir, 'webpack/index.html')
            }),
            new MiniCssExtractPlugin({
                filename: '[name].[contenthash:6].css',
                chunkFilename: '[name].[contenthash:6].css'
            })
        ],
        optimization: {
            emitOnErrors: false
        },
        output: {
            path: path.join(sketchDir, '_dist'),
            filename: '[name].[contenthash:6].js',
            chunkFilename: '[name].[contenthash:6].js',
            clean: true
        },
        devServer: {
            static: {
                directory: path.join(sketchDir, '_dist')
            },
            client: {
                overlay: true
            },
            compress: true,
            host: '127.0.0.1',
            port: getPort(port),
            hot: true,
            watchFiles: [
                path.join(sketchDir, 'src/**/*.ts')
            ],
            liveReload: true,
            open: true,
            webSocketServer: 'ws'
        },
        ...overrides
    };
}
