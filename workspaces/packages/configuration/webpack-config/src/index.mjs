/*
 * Copyright (c) 2024-2027 Brittni Watkins. All rights reserved.
 */

import path from 'path';

import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';

import { getPort } from '@blwatkins/port-helper';

/**
 * Builds the webpack configuration for a sketch.
 *
 * @param {string} sketchDir
 * @param {number} [port] - Port number for the webpack dev server configuration.
 * Should be an integer between 1024 and 65535.
 *
 * @returns {object} The webpack configuration object.
 */
export function buildSketchConfig(sketchDir, port) {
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
            port: getPort(port) ?? getPort(process.env.WEBPACK_DEV_SERVER_PORT) ?? 'auto',
            hot: true,
            watchFiles: [
                path.join(sketchDir, 'src/**/*.ts')
            ],
            liveReload: true,
            open: true,
            webSocketServer: 'ws'
        }
    };
}
