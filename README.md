# 拾字 · Letters in Life

一个移动端相册创意功能的完整概念设计项目：从生活照片里寻找形似英文字母的物体或局部轮廓，截取后拼成英文祝福。

项目归类：**日常审美与瞬间**。当前版本为 `0.1.0-concept`。

## 快速查看

项目没有前端构建依赖，使用 Python 3 启动本地静态服务即可：

```sh
git clone --recurse-submodules https://github.com/DAYAGUOJI/huawei-design.git
cd huawei-design
python -m http.server 8765 --bind 127.0.0.1
```

- 项目提案：<http://127.0.0.1:8765/>
- 交互原型：<http://127.0.0.1:8765/prototype.html>
- 设计与开发交付说明：<http://127.0.0.1:8765/spec.html>
- 工作流评估：<http://127.0.0.1:8765/workflow-review.html>

如果已经普通克隆，可补充拉取技能库：

```sh
git submodule update --init --recursive
```

不拉取技能库也可以查看提案与体验原型；技能库用于追溯设计方法和复核来源。

## 交付内容

| 文件 | 内容 |
| --- | --- |
| [index.html](index.html) | 场景构建、竞品研究、用户旅程、概念取舍、交互与视觉提案 |
| [prototype.html](prototype.html) | 圣诞、新年、LOVE 三种祝福的交互原型 |
| [spec.html](spec.html) | 页面、状态、数据契约、组件、验收与用户研究计划 |
| [workflow-review.html](workflow-review.html) | 开展设计前的技能与流程覆盖评估 |
| [提案 PDF](output/playwright/shizi-design-proposal.pdf) | 9 页可离线阅读的设计提案 |
| [research/sources.json](research/sources.json) | 竞品官方来源、观察、设计推论和限制 |
| [research/skills-lock.json](research/skills-lock.json) | 五个技能库的固定提交及 275 项规范技能清单 |
| [design/tokens.json](design/tokens.json) | 概念设计 token |
| [assets/provenance.json](assets/provenance.json) | AI 概念素材来源及完整生成提示 |
| [验证记录](output/playwright/verification.json) | 27 项浏览器检查和交付物核验 |

原型支持授权说明、预设发现过程、逐字调整、大小与底色调整、缺字补救、草稿、异常恢复和实际 PNG 下载。示例成品与截图保存在 [output/playwright](output/playwright)。

## 验证

检查 JavaScript 语法及技能库版本：

```sh
node --check prototype.js
python scripts/audit-skills.py
```

浏览器验证使用 Playwright CLI，记录见 [scripts/verify-prototype.js](scripts/verify-prototype.js)。先启动本地服务，再在具备 Playwright 浏览器的环境中运行：

```sh
npx --yes --package @playwright/cli playwright-cli -s=shizi open http://127.0.0.1:8765/prototype.html
npx --yes --package @playwright/cli playwright-cli -s=shizi run-code --filename scripts/verify-prototype.js
```

浏览器可用性依赖本机配置。测试脚本会清理该测试浏览器中的 `shizi-drafts` 示例草稿，并重新生成验证用成品、截图与 PDF。

## 设计技能来源

以下目录是固定提交的 Git 子模块，保留各上游仓库与许可证：

- [vendor/designer-skills](https://github.com/Owl-Listener/designer-skills)：设计实践，111 项。
- [vendor/ai-design-skills](https://github.com/Owl-Listener/ai-design-skills)：AI 体验设计，44 项规范技能，不重复计算客户端副本。
- [vendor/ux-pgm-skills](https://github.com/Owl-Listener/ux-pgm-skills)：UX 项目管理，30 项。
- [vendor/design-leadership-skills](https://github.com/Owl-Listener/design-leadership-skills)：设计领导力，32 项。
- [vendor/inclusive-design-skills](https://github.com/Owl-Listener/inclusive-design-skills)：包容性设计，58 项。

实际去重后共 275 项；上游 README 的数量可能与固定版本中的文件数不同，以锁文件为准。这些技能是第三方设计参考，未全局安装。

## 当前边界

这是概念提案和本地交互原型，使用明确标注的 AI 示例素材与预设识别结果，不读取真实相册。真实照片辨形、分割、用户研究、端侧性能和目标平台规范仍待验证。

“日常审美与瞬间”由项目发起人指定；完整分类字典尚未核对。当前视觉为独立概念设计，不代表华为官方设计规范。
