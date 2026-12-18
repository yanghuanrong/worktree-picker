import type { PluginServerContext } from "@getpaseo/plugin/server";
import { listBranches } from "./server/git";
import { branchesRpc } from "./shared/git";

export default function contribute(server: PluginServerContext) {
  server.handle(branchesRpc, listBranches);
  return () => {};
}
