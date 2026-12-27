# 东京梦华录 · The Dream of Dongjing

[读开发手记](https://siempre-2004.github.io/dongjing-devlog/) · [Read in English](https://siempre-2004.github.io/dongjing-devlog/en.html) · [个人作品集](https://siempre-2004.github.io/)

骑马过石桥时，离城门还有一段路。这个距离正好用来看两件事。远处能不能一眼认出入口？到了城门脚下，骑手还有多少转向的余地？

[![骑马走向汴京北门的实机画面](assets/ride-to-gate.webp)](https://siempre-2004.github.io/dongjing-devlog/#gallery-title)

我把北门的制作过程拆成了[路线、石城台、木构屋顶和关卡验证](https://siempre-2004.github.io/dongjing-devlog/#case-title)四步。想看每次具体改了什么，可以直接翻[按日期整理的手记](https://siempre-2004.github.io/dongjing-devlog/#journal-title)。

## 用这个仓库做自己的开发日志

这里公开的是中英文静态站点，UE5 工程和游戏资产源文件不在仓库里。

1. [Fork 站点](https://github.com/siempre-2004/dongjing-devlog/fork)，在本地仓库根目录运行 `python -m http.server 8000`，打开 [localhost:8000](http://localhost:8000/)。
2. 在 [index.html](index.html) 和 [en.html](en.html) 各找一条带日期的 `details`，复制后给新条目取一个两种语言一致、页面内唯一的 ID。换成自己的文字和截图。
3. 在 [style.css](style.css) 调整配色，切换语言检查条目。发布前记得替换原站的署名、外链和素材。

## 维护记录

- 中文入口：`index.html`。English entry: `en.html`.
- `style.css` 沿用个人作品集的字体栈、主题色及封面悬停动效，并调整为开发日志版式。浅色背景 `#f5f5ef`，深色背景 `#101310`，标志性浅绿 `#c1f66b`。
- `assets/*.webp` 是 2026 年 12 月 6 日提供的 UE 编辑器画面，已裁去工具界面。这批画面不用于证明后续施工阶段已经完成。
- 已有数字是不同开发批次的历史检查点，不是全游戏完成度。2026 年 12 月 9 日的公开进度见 [个人作品集](https://siempre-2004.github.io/#in-progress)。其他记录来自施工与动画检查点及 2026 年 11 月的 Demo 愿景稿。未验收事项写为候选、实验或计划。
- 新增日志时，在两个语言页面使用相同的 `details` 条目 ID，按实际日期添加，在条目里注明验收状态。无图时注明待补，保留旧记录。

- GitHub Pages：选 **Settings → Pages → Deploy from a branch → main / (root)**。不需要安装依赖、构建步骤、付费主机或自定义域名。

## 宋式长卷版 / Song-inspired case study

首屏是宋式插画，与 12 月 10 日的 UE 编辑器画面分开标注。北门模块图是为解释制作顺序绘制的示意图，不是历史复原图或引擎模型。拆解按路线、石城台、木构屋顶、关卡验证四步展示。新版保留历史阶段数据，并区分编辑器可见成果和待验收事项。
