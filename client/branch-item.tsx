import { useNewWorkspace, useProject, useRpc, useTranslation, type PluginHostProps, type PluginNewWorkspaceItemProps } from "@getpaseo/plugin/client";
import { Icon } from "@getpaseo/plugin/client/ui";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Pressable, type PressableStateCallbackType, Text, TextInput } from "react-native";
import { branchesRpc } from "../shared/git";
import { messages } from "./messages";

/**
 * Sits in Paseo's New workspace meta row, right after the native Base badge (which already picks the
 * base branch). Adds the one thing the native page lacks: a branch name of your own, fed to the
 * screen through `setBranch` so the workspace is created the native way.
 */
export function BranchNameItem(props: PluginNewWorkspaceItemProps & PluginHostProps) {
  const nw = useNewWorkspace();
  const { t } = useTranslation(messages);
  const listBranches = useRpc(branchesRpc);

  // Same signal the native page uses: the project snapshot's kind, known without running git.
  const project = useProject(
    nw.project ? { kind: "project", id: nw.project.id, hostId: nw.host.id, key: "" } : { kind: "project", id: "", hostId: nw.host.id, key: "" },
    (p) => ({ rootPath: p.rootPath, isGit: p.kind === "git" }),
  );
  const isGit = project?.isGit === true;
  // Read-only. Only to tell whether the typed name already exists.
  const branches = useQuery({
    queryKey: ["worktree-picker", "branches", nw.host.id, project?.rootPath],
    enabled: isGit && !!project?.rootPath,
    queryFn: () => listBranches({ cwd: project!.rootPath }),
    staleTime: 30_000,
  });

  // The draft follows the screen's branch when a picker or another plugin changes it.
  const [draft, setDraft] = useState(nw.branch ?? "");
  useEffect(() => setDraft(nw.branch ?? ""), [nw.branch]);

  const name = draft.trim();
  const taken = name.length > 0 && (branches.data?.branches ?? []).some((b) => b.replace(/^refs\/heads\//, "") === name);

  // Like the native Base badge: not shown when the project cannot make worktrees, and not in local
  // isolation, where no branch is created and a name would be kept but never used.
  if (!isGit || nw.isolation !== "worktree") return null;

  return (
    <BranchNameField
      theme={props.theme}
      value={draft}
      conflict={taken}
      texts={{
        placeholder: t("branch.placeholder"),
        inputPlaceholder: t("branch.inputPlaceholder"),
        label: t("branch.label"),
      }}
      onChange={(text) => {
        setDraft(text);
        void nw.setBranch(text.trim() || null);
      }}
    />
  );
}

/** A badge in the native meta row that turns into an inline input on press. */
function BranchNameField({ theme, value, conflict, texts, onChange }: {
  theme: PluginHostProps["theme"];
  value: string;
  conflict: boolean;
  texts: { placeholder: string; inputPlaceholder: string; label: string };
  onChange(text: string): void;
}) {
  const c = theme.colors;
  const fontSize = theme.fontSize?.base ?? 14;
  const [open, setOpen] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={texts.label}
      onPress={() => setOpen(true)}
      style={(state: PressableStateCallbackType & { hovered?: boolean }) => ({
        flexDirection: "row",
        alignItems: "center",
        // Same geometry as the native badges: CONTROL_HEIGHTS.sm and radius 2xl.
        height: 28,
        maxWidth: 240,
        paddingLeft: 8,
        paddingRight: 6,
        borderRadius: 16,
        gap: 4,
        backgroundColor: open || state.hovered || state.pressed ? c.surface2 : "transparent",
      })}
    >
      <Icon name="GitBranchPlus" size={14} color={conflict ? c.statusDanger : c.foregroundMuted} />
      {open ? (
        <TextInput
          autoFocus
          value={value}
          onChangeText={onChange}
          onBlur={() => setOpen(false)}
          onSubmitEditing={() => setOpen(false)}
          placeholder={texts.inputPlaceholder}
          placeholderTextColor={c.foregroundMuted}
          autoCapitalize="none"
          autoCorrect={false}
          style={{ color: conflict ? c.statusDanger : c.foreground, fontSize, minWidth: 100, padding: 0, outlineStyle: "none" } as never}
        />
      ) : (
        <>
          <Text style={{ color: conflict ? c.statusDanger : value ? c.foreground : c.foregroundMuted, fontSize }} numberOfLines={1}>
            {value || texts.placeholder}
          </Text>
          <Icon name="ChevronDown" size={13} color={c.foregroundMuted} />
        </>
      )}
    </Pressable>
  );
}
