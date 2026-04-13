# OPENCHUT OpenCode TUI Plugin

A TUI plugin that replaces the OpenCode home screen banner with "OPENCHUT".

## Install

```bash
opencode plugin add oc-openchut
```

Or add to your `opencode.json`:

```json
{
  "plugin": ["oc-openchut"]
}
```

## Features

- Replaces the home screen `OPENCODE` logo with `OPENCHUT` ASCII art
- Pink color scheme for a distinctive look
- Uses the official `home_logo` slot API

## Development

```bash
bun install
bun run fmt        # format
bun run fmt:check  # check formatting
```

## Publish

```bash
npm publish --access public
```
