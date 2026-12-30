/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { writeFileSync } from 'fs';
import { writeFile } from 'fs/promises';

import { URLSourceUtility, URLSource } from '@blwatkins/base-schemas';
import { ArrayUtility, SingleLineUtility } from '@blwatkins/utils';

import { LogSettings } from './log-settings';

/**
 * Markdown document frontmatter data.
 */
export interface Frontmatter {
    /**
     * The title of the document.
     *
     * @type {string}
     * @readonly
     */
    readonly title: string;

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
 *
 * @abstract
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
     * @abstract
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
     * @abstract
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
     * @abstract
     */
    protected abstract buildMarkdown(source: SourceType): MarkdownType;

    /**
     * Saves the {@link MarkdownDocument} to a file.
     *
     * @see {@link SingleLineUtility.assertSingleLineText}
     *
     * @param {string} directoryPath
     *
     * @returns {Promise<void>}
     *
     * @throws {PrimitiveTypeError} When the file path is not a string.
     * @throws {StringFormatError} When the file path is not a well-formed, single-line text string.
     *
     * @public
     */
    public async save(directoryPath: string): Promise<void> {
        const filePath: string = this.buildFilePath(directoryPath);
        SingleLineUtility.assertSingleLineText(filePath, 'File path must be a well-formed, single-line text string.');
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
     * @see {@link SingleLineUtility.assertSingleLineText}
     *
     * @param {string} directoryPath
     *
     * @returns {void}
     *
     * @throws {PrimitiveTypeError} When the file path is not a string.
     * @throws {StringFormatError} When the file path is not a well-formed, single-line text string.
     *
     * @public
     */
    public saveSync(directoryPath: string): void {
        const filePath: string = this.buildFilePath(directoryPath);
        SingleLineUtility.assertSingleLineText(filePath, 'File path must be a well-formed, single-line text string.');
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
     * Builds YAML for an array of strings.
     *
     * @see {@link ArrayUtility.isDenseArray}
     * @see {@link SingleLineUtility.assertSingleLineLowercaseText}
     *
     * @param {string[]} elements
     * @param {string} name
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `elements` is not an array.
     * @throws {PrimitiveTypeError} When `name` is not a string.
     * @throws {StringFormatError} When `name` is not a well-formed, single-line, lowercase text string.
     *
     * @protected
     */
    protected static buildArrayYAML(elements: string[], name: string): string {
        if (ArrayUtility.isDenseArray(elements) && ArrayUtility.hasMinLength(elements, 1)) {
            SingleLineUtility.assertSingleLineLowercaseText(name, 'name must be a well-formed, single-line, lowercase text string.');
            let yaml: string = `${name}:\n`;

            for (const element of elements) {
                try {
                    yaml += `  - '${MarkdownDocument.formatYAML(element)}'\n`;
                } catch {
                    console.error(`YAML formatting failed for element of ${name} array.`);
                    process.exitCode = 1;
                }
            }

            return yaml;
        }

        return '';
    }

    /**
     * Builds YAML for an array of {@link URLSource} objects.
     *
     * @see {@link ArrayUtility.assertArray}
     *
     * @param {URLSource[] | undefined} sources
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `sources` is not an array.
     *
     * @protected
     */
    protected static buildURLSourcesYAML(sources: URLSource[] | undefined): string {
        if (sources === undefined) {
            return '';
        }

        ArrayUtility.assertArray(sources, 'sources must be an array.');

        if (ArrayUtility.isDenseArray(sources) && ArrayUtility.hasMinLength(sources, 1)) {
            let yaml: string = 'sources:\n';

            for (const source of sources) {
                try {
                    URLSourceUtility.assertURLSource(source, 'Every element of sources must be a well-formed URLSource.');

                    if (source.title) {
                        yaml += `  - title: '${MarkdownDocument.formatYAML(source.title)}'\n`;
                        yaml += `    url: '${MarkdownDocument.formatYAML(source.url)}'\n`;
                    } else {
                        yaml += `  - url: '${MarkdownDocument.formatYAML(source.url)}'\n`;
                    }
                } catch {
                    console.error('YAML formatting failed for element of sources array.');
                    process.exitCode = 1;
                }
            }

            return yaml;
        }

        return '';
    }

    /**
     * Formats YAML by performing the following:
     * - Escapes single quotes in a string for use in YAML.
     *
     * @see {@link SingleLineUtility.assertSingleLineText}
     *
     * @param {string} input
     *
     * @returns {string}
     *
     * @throws {PrimitiveTypeError} When `input` is not a string.
     * @throws {StringFormatError} When `input` is not a well-formed, single-line text string.
     *
     * @protected
     */
    protected static formatYAML(input: string): string {
        SingleLineUtility.assertSingleLineText(input, 'YAML input must be a well-formed, single-line text string.');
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
