# Nerukigat

Magren的个人博客站点

## 为什么叫这个名字

打怪物猎人世界的时候临时瞎起的，根据灭灭子的中文直译（然而发现官方是Nergigante，将错就错吧😂

## 启动

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 博文分享预览

发布博文时，站点会从 MDX 读取标题、摘要、日期和标签，生成 Open Graph 和 Twitter 大图卡片。没有填写 `description` 时，使用正文首段作为摘要，最多取 120 个字符。

默认封面是 1200 × 630 的 PNG，左侧显示标题和摘要，底部显示头像、作者和域名。标题和摘要各最多两行。如果 `description` 和标题完全相同，封面会改用正文首段。图中文字省略 emoji，分享标签保留原文。

在本地将博文地址的 `/posts/` 换成 `/og/` 即可预览，例如 [《耐心下来》的封面](http://localhost:3000/og/film-photography)。首页封面在 [`/og`](http://localhost:3000/og)。

要直接使用自己的图片，在 MDX 顶部的 YAML 中添加 `ogImage`，填入相对于 `public` 的路径或公开可访问的 HTTPS 图片地址。

```yaml
ogImage: /postImg/film-photography/1.jpg
```

指定图片后会直接引用原图，不再生成文字封面。删除这一行即可恢复自动生成。

