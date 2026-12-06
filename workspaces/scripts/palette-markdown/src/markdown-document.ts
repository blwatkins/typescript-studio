/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { writeFileSync } from 'fs';
import { writeFile } from 'fs/promises';

import { Title } from '@blwatkins/base-schemas';
import { StringUtility } from '@blwatkins/utils';

import { LogSettings } from './log-settings';

/**
 * Markdown document frontmatter data.
 */
export interface Frontmatter {
    /**
     * The title of the document.
     *
     * @type {Title}
     * @readonly
     */
    readonly title: Title;

    /**
     * The description of the document.
     *
     * @type {string}
     * @readonly
     */
    readonly description: string;
}

/**
 * Markdown document data.
 */
export interface Markdown {
    /**
     * The frontmatter data of the document.
     *
     * @type {Frontmatter}
     * @readonly
     */
    readonly frontmatter: Frontmatter;
}

/**
 * A Markdown document built from a source.
 *
 * @template SourceType
 * @template MarkdownType
 */
export abstract class MarkdownDocument<SourceType, MarkdownType extends Markdown = Markdown> {
    /**
     * The markdown data of the document.
     *
     * @type {MarkdownType}
     * @readonly
     * @private
     */
    readonly #markdown: MarkdownType;

    /**
     * Protected constructor.
     *
     * @see {@link MarkdownDocument.buildMarkdown}
     *
     * @param {SourceType} source
     *
     * @protected
     */
    protected constructor(source: SourceType) {
        this.#markdown = this.buildMarkdown(source);
    }

    /**
     * Converts the {@link MarkdownDocument} to a string.
     *
     * @returns {string}
     *
     * @public
     */
    public abstract toString(): string;

    /**
     * Builds the file path of the {@link MarkdownDocument}.
     *
     * @param {string} directoryPath
     *
     * @returns {string}
     *
     * @protected
     */
    protected abstract buildFilePath(directoryPath: string): string;

    /**
     * Builds the {@link MarkdownType} of the {@link MarkdownDocument}.
     *
     * @remarks This method is called during the construction of the {@link MarkdownDocument}.
     * Never access instance properties during this method.
     *
     * @param {SourceType} source
     *
     * @returns {MarkdownType}
     *
     * @protected
     */
    protected abstract buildMarkdown(source: SourceType): MarkdownType;

    /**
     * Saves the {@link MarkdownDocument} to a file.
     *
     * @see {@link StringUtility.assertSingleLineText}
     * @see {@link MarkdownDocument.toString}
     * @see {@link LogSettings.getLogPath}
     *
     * @param {string} directoryPath
     *
     * @returns {Promise<void>}
     *
     * @throws {PrimitiveTypeError} When the file path is not a well-formed, single-line text string.
     *
     * @public
     */
    public async save(directoryPath: string): Promise<void> {
        const filePath: string = this.buildFilePath(directoryPath);
        StringUtility.assertSingleLineText(filePath, 'File path must be a well-formed, single-line text string.');
        const markdown: string = this.toString();
        const logPath: string = LogSettings.getLogPath(filePath);

        try {
            await writeFile(filePath, markdown);
            console.debug(`Saved markdown document to ${logPath}.`);
        } catch {
            console.error(`Failed to save markdown document to ${logPath}.`);
            process.exitCode = 1;
        }
    }

    /**
     * Saves the {@link MarkdownDocument} to a file synchronously.
     *
     * @see {@link StringUtility.assertSingleLineText}
     * @see {@link MarkdownDocument.toString}
     * @see {@link LogSettings.getLogPath}
     *
     * @param {string} directoryPath
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When the file path is not a well-formed, single-line text string.
     *
     * @public
     */
    public saveSync(directoryPath: string): void {
        const filePath: string = this.buildFilePath(directoryPath);
        StringUtility.assertSingleLineText(filePath, 'File path must be a well-formed, single-line text string.');
        const markdown: string = this.toString();
        const logPath: string = LogSettings.getLogPath(filePath);

        try {
            writeFileSync(filePath, markdown);
            console.debug(`Saved markdown document to ${logPath}.`);
        } catch {
            console.error(`Failed to save markdown document to ${logPath}.`);
            process.exitCode = 1;
        }
    }

    /**
     * Formats YAML by performing the following:
     * - Escapes single quotes in a string for use in YAML.
     *
     * @see {@link StringUtility.assertSingleLineText}
     *
     * @param {string} input
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a well-formed, single-line text string.
     *
     * @protected
     */
    protected static formatYAML(input: string): string {
        StringUtility.assertSingleLineText(input);
        return input.replaceAll("'", "''");
    }

    /**
     * Gets the {@link MarkdownType} instance.
     *
     * @returns {MarkdownType}
     *
     * @protected
     */
    protected get markdown(): MarkdownType {
        return this.#markdown;
    }
}
