# 郑丁铭 · Blake Zheng

[个人网站](https://a279679426.github.io/) · [一对一 AI 私教](https://a279679426.github.io/#coaching) · [健身私教](https://a279679426.github.io/#training) · [微信咨询](https://a279679426.github.io/#contact) · [English](https://a279679426.github.io/en/) · [51 个项目](https://a279679426.github.io/projects.html) · [经验](https://a279679426.github.io/library.html) · [项目实测](https://a279679426.github.io/guides.html)

我是郑丁铭，朋友们叫我 Blake 或丁丁。我在上海创业，做一名真实落地的 AI 私教，陪你把工作中的具体需求做成能独立使用的工具。

I’m Blake Zheng, a founder and hands-on AI coach in Shanghai. I work with people one-on-one to build AI tools they can use and adapt independently.

## 上海工作室 / Shanghai studio

点击上海时间旁的开关切换昼夜。点击 Blake 可以打招呼，直接点机器人会收到爱心和互动提示。书架、机器人和哑铃旁的橙色圆点分别通往经验、项目和健身。项目右上角的放大镜可以打开原图，支持键盘左右键切换。

Use the switch next to Shanghai time to change the light. Tap Blake to say hello, or tap the robot itself for heart eyes and hints. The orange dots beside the books, robot and dumbbell lead to field notes, projects and fitness. Open a project screenshot with the magnifier and browse with the arrow keys.

右上角可以暂停动画。浏览器不支持 WebGL 2 时会显示预先渲染的工作室，仍可通过导航访问各个板块。

Pause motion in the top bar. Browsers without WebGL 2 show a still render of the same studio. All sections remain available from the navigation.

试试点吉他、摄像机、窗景和盆栽，再看看机器人。切到夜景后，窗外会有不同的回应。

Try the guitar, video camera, skyline and plant, then look at the robot. The window has a different surprise at night.

## 迷你丁丁 / Mini Blake

拖着右下角的小手办在页面上移动。点一下，让他挥手、转圈或跳起来。首页还能把他拖到吉他、相机、机器人、盆栽或窗前。点减号收起，点侧边的眼镜唤回他。键盘用户可以用方向键移动、Home 复位、Esc 收起。

Drag the figurine around the page. Tap to wave, spin or jump. In the studio, drop him on the guitar, camera, robot, plant or window. The minus button tucks him away and the glasses bring him back. Use arrow keys to move, Home to reset and Escape to tuck him away.

在「关于我」点「特写」，左右拖动查看发束、五官和眼镜，再点「全身」回到扫描台。个人介绍的插画单独保留。

Choose **Face** in **About**, drag to inspect the hair, face and glasses, and use **Full** to return to the full figure.

## 动手试一试 / Try it yourself

- [今天你当导演](https://a279679426.github.io/#workbench) 用开会和拼单两个模拟场景，练习从评论中找具体问题、设计开头和核对 AI 的结果。练习在本地运行，没有接入在线模型。
- [工作室](https://a279679426.github.io/)里，点名字旁边的星星，拖动滑块对比正常材质和空间网格。点杯子可以抽一篇经验。集齐四枚印章，可以翻看并保存一张带上海当天邮戳的明信片。
- [个人介绍](https://a279679426.github.io/#about)里可以旋转人物并调整全息扫描高度。3D 需要 WebGL 2。静态版也能集章。
- 经验收藏和集章进度只存于当前浏览器。可以在「经验 → 收藏」删除单篇书签，在工作室票根上重新集章。

Try [the directing exercise](https://a279679426.github.io/en/#workbench) with two sets of sample comments. Choose an opening shot and take away a prompt to test. The exercise runs locally without a model connection.

Tap the star beside my name to compare the two 3D render passes. Tap the mug for a note. Collect all four stamps in the room to save a dated Shanghai postcard. In [About](https://a279679426.github.io/en/#about), drag to rotate the figure or adjust the scan height. Bookmarks and stamps stay in the current browser.

## 站内搜索 / Site search

按 `/` 或点导航栏里的放大镜。可以输入中文或英文，例如“公众号”或 “BountyLand”。项目目录的筛选结果也可以直接分享网址。

Press `/` or select the search icon. Search in either language and narrow the results to projects, field notes or services. The project directory preserves filters in shareable URLs.

Run `python3 source/build_index.py` from the site root after editing titles, descriptions or keywords in the bilingual directories. The index loads locally on the first search.

## Local preview

Serve the static files with `python3 -m http.server 8080 --bind 127.0.0.1` and open http://127.0.0.1:8080/ in your browser.

The WebGL scene is an original Three.js model of Blake’s workspace. Three.js, Outfit and Space Mono license notices are in the assets directory.

## Scene source

The editable studio is in `source/room.js`. Both figures use the mesh generator in `source/sculpt.js`. The small figure and its interactions are in `source/figurine.js` and `source/buddy-ui.js`. To rebuild the browser bundle, run `npm install` and `npm run build` inside `source/`. The published pages work without installing Node.

## Web3 黑客松合作 / Web3 hackathon collaborations

- [追光者 · Oracle Capital](https://a279679426.github.io/oracle-capital.html) · [Team repository](https://github.com/zhangbobo123/oracle-capital)
- [BountyLand](https://a279679426.github.io/bountyland.html) · Agentic Bounty Hunter · [Team repository](https://github.com/ixxxMrAnderson/bountyland)
