# OG 分享图备用字体

`NotoSansSC-Regular-subset.ttf` 来自 [Google Fonts 的 Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) 2.004。原始文件为 [NotoSansSC[wght].ttf](https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf)，原版和本子集均采用 [SIL Open Font License 1.1](./OFL.txt)。

使用 fontTools 4.60.2 将字重固定为 400，移除字体微调指令和排版表，另存为静态 TrueType 字体。子集的内部名称为 Magren SC Fallback，包含空格和 GB 2312 的 6,763 个汉字中主字体 `public/fonts/jf-openhuninn-2.1.ttf` 缺少的 2,092 个字。更换主字体时要重新核对两者的字符覆盖范围。
