---
title: '@blwatkins/eslint-config Quickstart Guide'
description: 'Quickstart guide for the @blwatkins/eslint-config package.'
layout: 'custom-post'
date: 2026-12-02
modified_date: 2026-12-02
toc: true
read_time: true
---

## System Requirements

- Node.js - Current version compatibility is specified in `package.json` under the engines field.
- npm - Bundled with Node.js installation.
- Text editor or IDE of your choice - Visual Studio Code and WebStorm are two popular options for JavaScript and TypeScript development. For a pared down developer experience, you can use a text editor like Sublime Text.

## Installation

```shell
npm install --save-dev @blwatkins/eslint-config
```

## Configuration

In your project root, create a file named `eslint.config.mjs`.

Copy and paste the following code:

```javascript
import { buildConfig } from '@blwatkins/eslint-config';

export default buildConfig();
```

### Custom Configuration

This package does not support custom configuration options at this time.
If you would like to use this package configuration as a starting point for your own ESLint config, you may browse the source code in my [TypeScript Studio repository](https://github.com/blwatkins/typescript-studio/tree/main/workspaces/packages/configuration/eslint-config).

## Linting

To lint your files, run the following command:

```shell
npx eslint .
```
