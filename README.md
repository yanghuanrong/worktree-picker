# Worktree Picker

A [Paseo](https://paseo.sh) plugin that lets you name the branch of a new worktree right on Paseo's **New workspace** page, next to the native Base badge.

![New workspace page with the branch name field](assets/branch-name.png)

Paseo's New workspace page lets you pick a project, switch to worktree isolation and choose the base branch, but it picks the new branch's name for you. Worktree Picker adds one field to that row: a branch name of your own.

- **Pick the base branch with the native Base badge.** It is already a branch picker; this plugin does not add a second one.
- **Type a branch name** in the new badge. It becomes the branch the worktree is created on. Leave it blank and Paseo names the branch itself, from your first prompt.
- **Only where it matters.** The field shows only for a git project in worktree isolation, the same rule as the native Base badge. In local isolation no branch is created, so there is nothing to name.
- **See conflicts early.** A name that already exists in the repository turns red before you create anything.
- **Nothing else changes.** The workspace is created the native way, with the agent, prompt and launch settings you chose on the same page. Cmd+N stays Paseo's own.
- Labels follow the app language (English and Simplified Chinese included).

[中文说明](README.zh-CN.md)

## Install

Requires Paseo 0.21.5 or later. No accounts, tokens or external tools.

Once the plugin is listed in the Paseo registry:

```bash
paseo plugin add yanghuanrong/worktree-picker
```

Or install directly from GitHub:

```bash
paseo plugin add git:yanghuanrong/worktree-picker
```

Then run `paseo plugin ls` and check that `worktree-picker` is `running`.

## How it works

- Reads your project's branch list with a read-only `git for-each-ref` call, so it can tell whether a name is taken. Nothing else leaves your machine.
- Writes nothing. It hands the branch name to the New workspace page through Paseo's plugin API, and Paseo creates the worktree exactly as it would without the plugin.

## Development

The plugin is TypeScript compiled by Paseo; it needs no separate build.

```bash
git clone https://github.com/yanghuanrong/worktree-picker.git
cd worktree-picker
npm install
npm run typecheck
paseo plugin install "$(pwd)" --id worktree-picker
```

After each change, run `npm run typecheck` and then `paseo plugin reload worktree-picker`.

## License

[Apache-2.0](LICENSE)
