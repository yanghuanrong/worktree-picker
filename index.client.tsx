import type { PluginClientContext } from "@getpaseo/plugin/client";
import { BranchNameItem } from "./client/branch-item";
import { messages } from "./client/messages";
import { WorktreePickerSettingsScreen } from "./client/settings-screen";

/**
 * Lives inside Paseo's own New workspace page. Adds a branch name of your own next to the native
 * Base badge; the workspace is created the native way. No screen and no Cmd+N takeover, so Cmd+N
 * stays Paseo's own. All labels follow the app language.
 */
export default function contribute(client: PluginClientContext) {
  const removers = [
    client.addNewWorkspaceItem({ id: "worktree-picker-branch", Component: BranchNameItem }),
    // `message()` makes the title a persistent label Paseo resolves in the app language.
    client.addSettingsScreen({ id: "worktree-picker", title: messages.message("settings.title"), icon: "GitBranchPlus", Component: WorktreePickerSettingsScreen }),
  ];
  return () => {
    for (const remove of removers.reverse()) void remove();
  };
}
