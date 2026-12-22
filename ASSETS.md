# 视觉素材记录

## 推荐书籍封面

`src/assets/books/` 的四张 JPG 从用户提供的对应 EPUB 中提取，保持原始图像：`psychology-of-money.jpg`（金钱心理学）、`out-of-the-gobi.jpg`（走出戈壁）、`thinking-fast-and-slow.jpg`（思考，快与慢）、`superforecasting.jpg`（超预测）。来源目录为 `C:\Users\LeiGu\Documents\【Br7uce】分享几本适合年轻人提升认知的书籍`。构建时由 Astro 生成 WebP 缩略图，完整 EPUB 原样复制到 `public/books/`。

## 歌曲唱片封面

`public/covers/` 中九张 JPG 于 2026-10-06 替换为歌曲所属原发行专辑的封面。通过 Apple iTunes 台湾区接口核对专辑曲目，下载其 `artworkUrl100` 对应的 `600x600bb.jpg` 版本，保留来源图片的实际宽高比。图片保存在本地，文件名与音频英文名一致；黑胶封面通过 CSS 圆形窗口显示，切歌时由曲目配置同步替换。

| 歌曲 | 专辑及来源 | 本地文件 |
| --- | --- | --- |
| 七里香 | [七里香](https://music.apple.com/tw/album/536114662) | `jay-qilixiang.jpg` |
| 以父之名、晴天 | [叶惠美](https://music.apple.com/tw/album/535824731) | `jay-yifuzhiming.jpg`、`jay-qingtian.jpg` |
| 告白气球 | [周杰伦的床边故事](https://music.apple.com/tw/album/1118757859) | `jay-gaobaiqiqiu.jpg` |
| 夜曲 | [十一月的萧邦](https://music.apple.com/tw/album/536009641) | `jay-yequ.jpg` |
| 断了的弦 | [寻找周杰伦 EP](https://music.apple.com/tw/album/536108118) | `jay-duanledexian.jpg` |
| 暗号 | [八度空间](https://music.apple.com/tw/album/536161722) | `jay-anhao.jpg` |
| 简单爱 | [范特西](https://music.apple.com/tw/album/535739206) | `jay-jiandanai.jpg` |
| 稻香 | [魔杰座](https://music.apple.com/tw/album/1624000713) | `jay-daoxiang.jpg` |

封面版权归原权利人所有，来源记录不代表开放许可。

## 四季场景

`src/assets/four-seasons.png` 由内置 imagegen 根据用户原始插画延展生成。保持黑发、黑衣、白色交叉标记斜挎包的小阿雷、彩虹热气球、山间道路和远处村庄，采用蜡笔颗粒和纸张质感。四个象限依次为左上春花、右上夏绿、左下秋叶、右下冬雪；均无文字和分隔边框。页面以 CSS 窗口显示相应象限，原图保持完整。

生成文件：`exec-26b49506-fadb-4f14-a9a6-b3363f69bf77.png`。生产构建由 Astro 转为 WebP，四季切换复用同一文件。

## 原图与角色

`src/assets/journal-cover-art-v1.png` 为《程序员的离谱职场日记》现有无文字版封面，原样复制自 `article-library-new/website/src/assets/journal-cover-art-v1.png`。画面为绿皮火车、写代码的年轻人与深圳夜景；保留完整构图，书名与署名由页面叠放在图片上方的留白处，原图保持无文字。原文章集文件未修改。

`src/assets/a-little-daydream.png` 是用户提供的参考插画；`src/assets/alei-mascot.png` 是用户确认的第二版角色稿，来源为内置 imagegen 工具，透明 PNG，未使用 CLI。

角色第二版的生成要求如下，供后续制作同一角色的表情和动作时参考。

```text
Use case: precise-object-edit
Asset type: “小阿雷”网站看板角色，透明背景单人全身插画的第二版。
Input images:
- 图1是要编辑的角色草稿，保留其脸、黑发、腮红、表情、身体比例、站姿、手部动作、鞋子、构图和蜡笔画风。
- 图2是服装、斜挎包的参考原图。仅参考画面左下角穿黑衣的男孩，不加入场景。

只修改以下三项，其他视觉内容保持图1：
1. 衣服严格改成图2款式：宽松的黑色圆领短袖T恤，落肩、直筒袖口，无帽子、无束口。袖子到上臂下段/接近肘部，原图那种休闲宽松轮廓；衣摆下露出一点白色内搭，下身保持黑色宽松长裤。注意图2天蓝色手写涂鸦和波浪线印花是在T恤后背，不能错误地复制在前胸；图1是侧前视角，所以前胸改为素黑，后背图案只有视角合理可见时才显示，不为了展示印花改变脸或站姿。
2. 斜挎包改为图2同款的黑色软布包：小巧、竖向圆角近方形、轻微鼓起，有简单的拉链轮廓，正面中央一个小小的白色交叉符号，单条窄黑色斜挎肩带；挂在身体侧后方的腰胯处，与图2相似。去除图1那种像翻盖小药箱的前胸包结构，不加大翻盖或金属搭扣。肩带跨过上身，图1扶肩带的手依旧自然扶着同一条肩带。
3. 画面右侧自然下垂手腕上的配饰，是黑色小米智能手环：细黑色硅胶腕带，一体化小巧细长圆角胶囊形屏幕，屏幕沿前臂方向，屏幕略有一笔微弱蓝色显示即可；是运动手环，不是圆形手表、宽大智能手表、手链或普通黑色护腕。不需要写型号或品牌文字。

保持柔和可爱的蜡笔/油画棒颗粒质感、黑色轮廓、温暖浅肤色。仅一个人物，完整头发和双脚不裁切。背景继续使用真正透明alpha，不画任何背景色、棋盘格、灰色光晕或投影。不添加场景、文字、额外道具或其他人物。
```


## 2026 年终手记

- `src/assets/year-2026/night.png` 由内置 imagegen 参考小站原有的 `src/assets/alei-mascot.png` 创作，标题和星星用独立的网页文字及 SVG 叠加。
- `src/assets/year-2026/winter.jpg` 沿用阿雷已发布的《深圳的冬天》配图。两本百章作品复用小站现有封面。
- 手写标题使用 [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 的 WOFF2 字符子集，许可见 `public/licenses/ma-shan-zheng.txt`。八音盒由页面的 Web Audio 脚本合成，无外部音频。

封面生成提示词

```text
Use case: illustration-story. Generate one gorgeous very WIDE full bleed 2:1 landscape illustration for the cover of a Chinese developer's personal year-in-review. No typography anywhere. Use the reference solely for the character design of A-Lei (same cute original chibi face with rosy cheeks, fluffy messy short black hair, black T-shirt, black trousers, black sneakers, black digital watch), adapting the pose. Painterly storybook illustration, luscious textured colored pencils, gouache and chalk grain on dark blue paper, charming confident imperfect hand drawn details. Magical cozy and graphic, deep saturated midnight ultramarine and ink indigo skies contrasting warm buttery golden light, light blue periwinkle cloud highlights. Not photographic. A stunning cinematic sky full of possibility.

COMPOSITION IS ESSENTIAL: the LEFT 46% must be peaceful wide negative space of rich dark ink-blue night sky with subtle paper grain, few tiny scattered luminous stars, with no foreground objects there as room for a web title that will be added later. The hero is entirely on the RIGHT half, large, readable and very charming. At x=73%, y=47% a smiling chibi A-Lei sits cross legged in three quarter view facing LEFT working happily on a weathered silver laptop on his knees with a tiny golden five point star sticker. His hair, round blushing face and clothes catch warm light from the laptop. His whole body clearly readable, anchored on a fluffy luminous periwinkle and cream cumulus cloud floating high above the city. On the cloud to his right, a short stack of colorful real books, a steaming yellow mug, a tiny potted leafy plant and an adorable orange tabby cat curled asleep against his side. Cloud occupies right half, figure head at about 24% canvas height, feet at 72%. In sky above him toward upper right a slender luminous golden crescent moon, hand-drawn little twinkle stars, a little folded white paper airplane swooping away with one playful looping dotted line near the moon. Along the BOTTOM EDGE only, a continuous delicate panoramic silhouette of faraway Shenzhen city skyline with twinkling orange and gold lights peeks through rolling clouds, a tall thin skyscraper on far right. Distant skyline barely above bottom edge on the left. Rich layers of depth. Top 12% calm for navigation. The image should feel like an exquisitely illustrated children's book cover, NOT a mockup. No letters, no words, no numbers, no UI, no frame or border, no watermark.
```
