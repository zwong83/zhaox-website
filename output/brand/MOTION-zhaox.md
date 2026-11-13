# ZhaoX. — Light in Form

日期：2026-11-09。来源：需求方要求增加 motion、3D 和光彩，不用照片。本次是首页品牌视觉增强，Sprint04 专项和 Sprint07 AI/RAG 保持延期。

## 视觉决定

主角为悬浮的立体 X：几何轮廓沿 Z 轴拉伸，绕三轴旋转，经透视投影和深度排序绘制为有厚度的切面。紫色到冰蓝色的切面渐变、边缘光晕、两条倾斜轨道与移动光点，形成统一品牌记忆。下方为代码生成的20×44粒子波面。背景星点位置确定，不使用图片、视频、照片或纹理。

桌面采用左侧内容、右侧场景；移动端依次呈现定位、行动入口、立体场景和能力列表。首页既有招聘方定位、真实内容边界、简历条件下载保持不变。Brand 应用卡片也移除了原 WebP 背景，使用 CSS 立体 X。旧素材文件仍留在仓库作为历史资产，页面不再引用。

## 交互与资源合同

- 场景可见、页面前台、系统未减少动态且访客未暂停时自动缓慢运动；Motion on/off 按钮可点击或键盘操作。
- 鼠标视差限制在小角度并平滑跟随。触屏不追踪触摸移动，不接管滚动；减少动态时禁用视差与连续动画，保留静态构图。
- 页面隐藏或场景离屏时取消 RAF；重新可见后恢复符合偏好的自动运动。访客手动暂停在可见性切换后仍保留。离开首页卸载后释放 RAF、ResizeObserver、IntersectionObserver、media/visibility/pointer 监听。
- 单 RAF，最多30次场景更新/秒，DPR不超过1.75，长帧间隔最多推进0.08秒，防止切回页面跳变。此处是预算，不宣称实测帧率或电量成绩。
- Canvas不可用或尚未水合时显示 CSS X 与光环；没有图片依赖。装饰场景对辅助技术隐藏，真实HTML控件保持可操作。系统减少动态时按钮说明 Still mode。
- 按钮扫光仅在 hover/focus 时一次播放；滚动入场仅在浏览器支持 animation-timeline 且无减少动态偏好时启用。正文不因入场效果降低透明度。

## 实现

- `src/lib/hero-scene.ts`：纯几何、实际绘制函数及可注入单循环调度器。
- `src/components/sections/hero-artwork.tsx`：客户端Canvas、指针、偏好、观察器和暂停控件；无需新依赖。
- `hero-artwork.module.css` / `src/app/home.module.css`：场景布局、fallback、响应式与入场。
- `src/app/globals.css`：共享按钮有限扫光。
- `src/app/brand/page.tsx` / `brand.module.css`：程序化品牌应用卡片。

没有修改 package/config/environment、没有外部请求、后端或数据库；未部署、提交或归档。

## 验证

`tests/hero-motion.test.mjs` 执行实际生产模块，6项测试覆盖：旋转长度与透视深度、单循环/节流/时间限制、减少动态静态状态、隐藏/离屏和手动暂停保持、旧回调/卸载与相位恢复、实际绘制器在窄/宽/极小画布中的有限几何。属于实现后回归测试，不标称TDD。

本地IAB验证暂停按钮点击和Enter恢复；320/375/768/1440页面无横向溢出，手机场景独立排版。浏览器未模拟系统减少动态/Canvas丢失，这些边界分别由生产调度器测试和fallback实现审阅覆盖，不冒称浏览器实测。截图与尺寸证据保存在 `output/verification/hero-motion/`。

最终结果：`node --test --test-reporter=dot tests/*.test.mjs` 全73项通过（原67项+动效6项）；`npm run lint`、`npm run typecheck`、最终 `npm run build` 均exit0。生产预览 `npm start` 绑定127.0.0.1:3000。`node tests/verify-writing-lab-http.mjs http://127.0.0.1:3000` 通过12路由/14客户端产物，草稿没有泄漏。

最终浏览器核对：暂停/Enter恢复、手机Menu展开和Escape关闭正常；Home仅加载两个矢量Logo，Brand所有图片资源均为SVG；Brand在375宽度无溢出。截图 `home-desktop.jpg` / `home-mobile.jpg` 与 `responsive.json` 在上述证据目录。最终预览保留动态开启；未进行正式上线。


## Approved avatar update

- The owner selected the supplied cartoon digital portrait as the homepage Hero identity. Its exact JPG is stored at `public/brand/zhaox-ai-avatar.jpg`.
- The portrait replaces the extruded X and its extra Canvas orbits. The image itself contains the approved light ring; the Canvas retains ambient particles and waves.
- Next.js Image supplies responsive image variants. A feathered CSS mask blends its dark background; no facial regeneration or retouching is applied.
- The shared scheduler now also drives small portrait translations and perspective tilts. This is image parallax, not a true 3D face mesh. Pause, reduced motion, visibility and offscreen policies apply to both layers.
- The portrait is HTML content and remains visible if Canvas or JavaScript is unavailable. Brand wordmarks and favicon are outside this homepage update.
