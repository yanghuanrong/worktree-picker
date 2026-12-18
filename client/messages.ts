import { defineTranslations } from "@getpaseo/plugin/client";

/** Follows the app language. `en` is required; other locales fall back to it. */
export const messages = defineTranslations({
  resources: {
    en: {
      branch: {
        /** Badge text before a name is typed. */
        placeholder: "New branch",
        /** Input placeholder. */
        inputPlaceholder: "Branch name",
        /** Screen-reader label. */
        label: "New branch name",
        /** Tooltip-less hint when the project is not a git repo; the badge is disabled. */
        notGit: "Not a git repo",
      },
      settings: {
        title: "Worktree Picker",
        description:
          "Adds a branch name field to Paseo's New workspace page, next to the Base badge. Pick the base branch with the native Base badge, then name the branch the new worktree is created on; leave the name blank for Paseo's own choice. Open the page with Cmd+N as usual.",
      },
    },
    "zh-CN": {
      branch: {
        placeholder: "新分支",
        inputPlaceholder: "分支名称",
        label: "新分支名称",
        notGit: "不是 git 仓库",
      },
      settings: {
        title: "Worktree Picker",
        description:
          "在 Paseo 的「新建 workspace」页面、基分支旁边添加一个分支名输入框。用原生的基分支选择器挑选起点分支，再为新 worktree 命名；留空则由 Paseo 自动命名。照常按 Cmd+N 打开该页面。",
      },
    },
  },
});
