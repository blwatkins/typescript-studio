/*
 * Copyright (c) 2026 Brittni Watkins. All rights reserved.
 */

import { URLSource } from '@blwatkins/base-schemas';

export abstract class URLSourceDAO {
    public abstract create(urlSource: URLSource): Promise<number | undefined>;

    public abstract getByID(id: number): URLSource | undefined;

    public abstract getByURL(url: string): URLSource | undefined;

    public abstract getByTitle(title: string, limit: number): URLSource[] | undefined;

    public abstract update(id: number, urlSource: URLSource): boolean;

    public abstract deleteByID(id: number): boolean;

    public abstract deleteByURL(url: string): boolean;
}
