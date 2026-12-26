# Theme Name: 软立体
# Vibe & Description: 界面元素呈现可物理按压的视觉形态，并将阴影与高光做极致漫射处理，打造蓬松软糯的触感体验。

# Color
- 主背景色：以浅灰、米白或灰蓝等中性色为主（如 #e0e5ec、#f0f2f5），避免纯白或纯黑，为光影效果留出空间。
- 元素底色：UI 组件（按钮、卡片）的填充色与背景色高度一致，仅通过细微的色调差异来区分层级，而非使用强烈对比色。
- 辅助色：仅在强调信息（如按钮状态、图标）时使用低饱和度的柔和色彩，如淡蓝、浅紫、暖灰等，避免高饱和色破坏整体质感。

- 组件：使用新拟态组件的写法，下面是示例代码参考。
/* 新拟态核心基础类：flat(凸起)/pressed(凹陷)，所有拟态组件的基础 */
.neu-flat {
  background: var(--neu-base);
  box-shadow: var(--shadow-neu-flat);
  border-radius: var(--radius);
  border: 1px solid rgba(255,255,255,0.2);
}
.neu-pressed {
  background: var(--neu-base);
  box-shadow: var(--shadow-neu-pressed);
  border-radius: var(--radius);
  border: 1px solid transparent;
}

/* 常用新拟态组件：类名neu-前缀，结合Tailwind工具类做交互/布局 */
/* 1. 圆形图标按钮 */
.neu-icon-btn {
  @apply flex items-center justify-center w-12 h-12 rounded-full text-foreground transition-all duration-300 hover:text-primary;
  background: var(--neu-base);
  box-shadow: var(--shadow-neu-flat);
  border: 1px solid rgba(255,255,255,0.2);
}
.neu-icon-btn:active {
  box-shadow: var(--shadow-neu-pressed);
  border-color: transparent;
  transform: translateY(0);
}

/* 2. 普通拟态按钮 */
.neu-btn {
  @apply px-6 py-3 rounded-lg font-semibold text-foreground transition-all duration-300 hover:text-primary hover:-translate-y-1;
  background: var(--neu-base);
  box-shadow: var(--shadow-neu-flat);
  border: 1px solid rgba(255,255,255,0.2);
}
.neu-btn:active {
  box-shadow: var(--shadow-neu-pressed);
  border-color: transparent;
  transform: translateY(0);
}

/* 3. 拟态主按钮（带强调色背景） */
.neu-btn-primary {
  @apply px-6 py-3 rounded-lg font-semibold bg-primary text-primary-foreground transition-all duration-300 hover:brightness-110 hover:-translate-y-1 active:scale-95;
  box-shadow: 5px 5px 10px rgba(0,0,0,0.1), -5px -5px 10px rgba(255,255,255,0.1);
}

/* 4. 拟态输入框（凹陷样式，聚焦有环影） */
.neu-input {
  @apply w-full px-4 py-3 rounded-lg bg-transparent outline-none text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 transition-all;
  box-shadow: var(--shadow-neu-pressed);
  border: 1px solid transparent;
}

/* 5. 拟态卡片（凸起样式，hover上移增强立体感） */
.neu-card {
  @apply p-6 rounded-xl transition-all duration-300 hover:-translate-y-2;
  background: var(--neu-base);
  box-shadow: var(--shadow-neu-flat);
  border: 1px solid rgba(255,255,255,0.2);
}
等

# Font
- Heading & Body: Glow Sans SC (url: https://resource-static.cdn.bcebos.com/fonts/GlowSansSC-Normal-Regular.woff2)
# Animation
- 平滑过渡：过渡动效适当放慢（如 300 毫秒缓出动画），还原物理按键的按压阻尼感。

# Layout
- 页面由一个个浮起的“卡片”组成，务必确保卡片和组件之间一定的间距，卡片/组件之间不可以粘在一起。

# Elements
- 通过精准的光影模拟（左上高光，右下阴影），让界面元素仿佛是可以触摸的实体。
- 消除所有尖锐的边缘，使用大圆角和柔和的过渡。
- 部分组件（非文字）的填充部分或边缘带有微弱的发光效果。