# OPENCHUT OpenCode TUI Plugin

A project-local OpenCode TUI plugin that replaces the home-screen `OPENCODE` banner with `OPENCHUT`.

## Structure

```
oc-openchut/
├── package.json       # npm package with ./tui export
├── tsconfig.json      # TypeScript config
└── src/
    └── index.tsx      # TUI plugin entrypoint
```

## How It Works

- Uses the documented `home_logo` slot via `api.slots.register()`.
- Host renders the slot with `mode="replace"`, so this plugin's logo replaces the default.

## Usage

This repo is configured as a local plugin in `~/.config/opencode/tui.json`:

```json
{
  "plugin": [
    ["/home/razobeckett/Developer/personal/oc-openchut", { "enabled": true }]
  ]
}
```

When OpenCode starts, it will load the plugin from this directory and replace the home-screen banner.

## Verification

1. Run OpenCode from any project.
2. Land on the home screen.
3. Confirm the `OPENCODE` logo is replaced by `OPENCHUT` ASCII art.
