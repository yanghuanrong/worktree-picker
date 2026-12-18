# Worktree Picker

一个 [Paseo](https://paseo.sh) 插件：在 Paseo 的**新建 workspace** 页面上，在原生「基分支」徽标旁边，直接为新 worktree 命名分支。

![带分支名输入框的新建 workspace 页面](assets/branch-name.png)

Paseo 的新建 workspace 页面可以选择项目、切换到 worktree 隔离并选择基分支，但新分支的名字由它替你决定。Worktree Picker 在这一行里加一个字段：由你自己填写分支名。

- **用原生的基分支徽标选择起点分支。** 它本身就是分支选择器，本插件不会再加第二个。
- **在新增的徽标里输入分支名。** 它就是 worktree 创建时所在的分支。留空则由 Paseo 根据你的首条提示词自动命名。
- **只在有意义时出现。** 该字段仅对处于 worktree 隔离模式的 git 项目显示，规则与原生基分支徽标相同。本机隔离下不会创建分支，自然也没有可命名的对象。
- **提前发现冲突。** 仓库中已存在的分支名会显示为红色，在创建之前就能看到。
- **其他一切不变。** workspace 仍按原生方式创建，agent、提示词和启动设置都来自同一页面。Cmd+N 仍然是 Paseo 自己的。
- 文案跟随 app 语言（含英文和简体中文）。

[English](README.md)

## 安装

需要 Paseo 0.21.5 或更高版本。不需要账号、令牌或外部工具。

插件上架 Paseo 插件注册表后：

```bash
paseo plugin add yanghuanrong/worktree-picker
```

或直接从 GitHub 安装：

```bash
paseo plugin add git:yanghuanrong/worktree-picker
```

然后执行 `paseo plugin ls`，确认 `worktree-picker` 的状态为 `running`。

## 工作原理

- 通过一次只读的 `git for-each-ref` 调用读取项目的分支列表，用于判断分支名是否已被占用。不会有其他数据离开你的电脑。
- 不写入任何内容。分支名通过 Paseo 的插件 API 交给新建 workspace 页面，worktree 由 Paseo 以和没有插件时完全相同的方式创建。

## 开发

插件由 Paseo 编译 TypeScript，不需要单独构建。

```bash
git clone https://github.com/yanghuanrong/worktree-picker.git
cd worktree-picker
npm install
npm run typecheck
paseo plugin install "$(pwd)" --id worktree-picker
```

每次改动后，先运行 `npm run typecheck`，再运行 `paseo plugin reload worktree-picker`。

## 许可证

[Apache-2.0](LICENSE)
