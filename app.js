const chapters = [
  {
    title: "认知篇：AI Coding 是什么",
    summary: "先建立正确预期，理解 AI 适合做什么、不适合做什么，以及小白如何把它当成一个会写代码、会犯错、需要你验收的协作者。",
    goal: "读完这一章，你会知道 AI Coding 不是“自动帮我做完一切”，而是“把需求表达、方案选择、代码生成、运行验证、反复修正”串起来的协作流程。",
    sections: [
      {
        heading: "真实能力",
        items: ["把自然语言需求转成代码草稿", "解释已有代码和错误信息", "生成页面、脚本、组件和测试用例", "根据反馈快速改样式、改交互、改结构"],
      },
      {
        heading: "能力边界",
        items: ["不会天然理解你的业务背景", "可能编造不存在的库、接口或命令", "生成的代码需要运行验证", "复杂项目仍然需要版本管理和人工判断"],
      },
      {
        heading: "小白误区",
        items: ["只说“帮我做个网站”但不给细节", "不看报错就反复让 AI 重写", "把账号、密钥、客户数据直接粘贴给 AI", "一次要求太大，导致结果不可控"],
      },
    ],
    checklist: ["能说出 AI Coding 的 3 个适用场景", "知道代码必须本地运行后才算完成", "能把 AI 回答当建议，而不是最终答案"],
    output: "一张自己的 AI Coding 协作流程图：需求 -> 方案 -> 代码 -> 运行 -> 调试 -> 发布。",
  },
  {
    title: "准备篇：账号、网络与安全边界",
    summary: "面向中国大陆用户说明账号、网络访问稳定性、隐私保护和敏感信息边界，先把“能不能稳定使用”和“什么不能上传”讲清楚。",
    goal: "读完这一章，你会完成 AI 工具使用前的基础准备，并知道哪些信息必须留在本地，不能随手丢给模型。",
    sections: [
      {
        heading: "账号准备",
        items: ["准备常用邮箱和手机号验证方式", "区分聊天型 AI、编辑器内置 AI、代码托管平台账号", "记录订阅费用、额度和到期时间", "开启重要账号的双重验证"],
      },
      {
        heading: "访问稳定性",
        items: ["优先使用稳定浏览器和官方客户端", "为编辑器插件准备可用的登录状态", "遇到加载失败先判断是网络、账号还是工具服务异常", "保留备用工具，避免单点卡住"],
      },
      {
        heading: "安全边界",
        items: ["不要上传身份证、手机号名单、客户资料、合同和财务数据", "不要粘贴 API Key、Token、数据库密码", "公司项目先确认内部合规要求", "必要时用脱敏样例替代真实数据"],
      },
    ],
    checklist: ["完成至少一个 AI 工具账号登录", "知道如何识别和删除密钥", "准备一份可复用的脱敏规则"],
    output: "一份个人安全使用清单：可上传、需脱敏、禁止上传三类信息。",
  },
  {
    title: "环境篇：电脑与开发工具安装",
    summary: "用最少概念完成本地开发环境，包括 Windows/macOS、浏览器、编辑器、终端、Node.js、Git 和包管理器，让 AI 生成的代码真的跑起来。",
    goal: "读完这一章，你会拥有一台可以开发前端项目的电脑环境，并能用命令检查每个工具是否安装成功。",
    sections: [
      {
        heading: "电脑与系统",
        items: ["Windows 用户建议了解 PowerShell、文件路径和管理员权限", "macOS 用户建议了解 Terminal、Homebrew 和系统安全弹窗", "统一创建一个专门存放项目的工作目录", "保持系统、浏览器和编辑器在较新版本"],
      },
      {
        heading: "开发工具",
        items: ["浏览器使用 Chrome、Edge 或 Safari 进行预览和调试", "编辑器可选择 VS Code、Cursor、Trae 或其他 AI IDE", "终端用于运行项目、安装依赖和查看报错", "Git 用于下载项目、保存版本和协作"],
      },
      {
        heading: "基础依赖",
        items: ["安装 Node.js LTS 版本", "理解 npm、pnpm、yarn 都是包管理器", "用 node -v、npm -v、git --version 检查安装", "为常用项目目录设置清晰命名"],
      },
    ],
    checklist: ["能打开终端并进入项目目录", "能查看 Node.js 和 Git 版本", "能在编辑器里打开一个文件夹"],
    output: "一张环境检查表，列出系统、浏览器、编辑器、终端、Node.js、Git 的安装状态。",
  },
  {
    title: "命令篇：必须会的核心命令",
    summary: "把小白最常遇到的命令整理成可复制、可理解、可排错的清单，先学会高频动作，不被终端吓住。",
    goal: "读完这一章，你会知道每条常见命令在做什么、应该在哪个目录运行、成功和失败分别长什么样。",
    sections: [
      {
        heading: "目录命令",
        items: ["pwd 查看当前所在目录", "ls 或 dir 查看当前目录文件", "cd 进入指定文件夹", "mkdir 创建新文件夹"],
      },
      {
        heading: "项目命令",
        items: ["npm install 安装项目依赖", "npm run dev 启动本地开发服务器", "npm run build 生成发布产物", "用 Ctrl+C 停止正在运行的服务"],
      },
      {
        heading: "Git 命令",
        items: ["git clone 下载远程项目", "git status 查看改动状态", "git add 选择要保存的文件", "git commit 保存一个版本"],
      },
    ],
    checklist: ["能解释当前命令运行在哪个目录", "能启动本地项目并打开访问地址", "能复制完整报错给 AI 排查"],
    output: "一份常用命令速查表，按目录、项目、Git、排错四类整理。",
  },
  {
    title: "提示词篇：如何把需求讲清楚",
    summary: "教用户写出 AI 更容易执行的任务描述，把一句模糊想法变成背景清楚、目标明确、约束完整、可验收的任务。",
    goal: "读完这一章，你会掌握一套稳定提示词结构，让 AI 更少跑偏，也让自己更容易检查结果。",
    sections: [
      {
        heading: "四段式结构",
        items: ["背景：我是谁、项目是什么、用户是谁", "目标：这次要完成什么功能或页面", "约束：技术栈、风格、尺寸、兼容性、不能做什么", "验收标准：怎样算完成，如何测试"],
      },
      {
        heading: "协作方式",
        items: ["复杂任务先让 AI 列方案和步骤", "一次只改一个明确范围", "要求 AI 说明改了哪些文件", "让 AI 提供运行、测试和回滚建议"],
      },
      {
        heading: "补充上下文",
        items: ["粘贴关键代码片段而不是整仓库乱贴", "说明你看到的页面效果和预期差异", "提供终端报错、浏览器控制台和截图", "把“再好看点”改成具体风格词和参考对象"],
      },
    ],
    checklist: ["能写出包含背景、目标、约束、验收标准的需求", "能把大需求拆成 3 到 5 个小任务", "能根据 AI 结果继续追问和纠偏"],
    output: "一个可复制的 AI Coding 任务模板，后续每次提需求都从这个模板开始。",
  },
  {
    title: "实战篇：从 0 做一个网页应用",
    summary: "通过一个小项目串起需求拆解、代码生成、本地运行、样式调整和移动端适配，让用户完整走完一次 AI Coding 闭环。",
    goal: "读完这一章，你会从零做出一个可以在本地打开的网页应用，并知道每一步该让 AI 做什么、自己检查什么。",
    sections: [
      {
        heading: "项目选题",
        items: ["建议选择待办清单、活动报名页、个人作品集、报价计算器等小而完整的项目", "先写 5 到 8 条功能需求", "明确首屏、核心交互和数据展示", "暂时避开登录、支付、复杂后端等高风险功能"],
      },
      {
        heading: "生成与运行",
        items: ["让 AI 选择简单技术栈并解释原因", "生成项目文件后安装依赖", "启动本地服务并打开页面", "把运行失败的完整信息交给 AI 修复"],
      },
      {
        heading: "迭代与适配",
        items: ["先确认功能可用，再调整视觉", "分别检查 PC 和手机宽度", "让 AI 修复按钮溢出、文字重叠、布局错位", "整理最终版本和使用说明"],
      },
    ],
    checklist: ["能独立启动一个前端项目", "能指出页面里 3 个需要改进的地方", "能完成一次从需求到修复的迭代"],
    output: "一个可本地运行的小网页应用，以及一份需求、运行方式、已知问题说明。",
  },
  {
    title: "调试篇：报错了怎么办",
    summary: "建立小白可执行的排错流程，让用户知道去哪里看错误、复制哪些关键内容、如何让 AI 更快定位问题。",
    goal: "读完这一章，你不会一看到红字就重开项目，而是能按步骤收集信息、缩小范围、验证修复。",
    sections: [
      {
        heading: "错误来源",
        items: ["终端报错通常和安装、启动、构建有关", "浏览器控制台通常和页面脚本、接口、资源加载有关", "页面视觉问题通常需要截图和描述预期效果", "Git 报错通常和分支、权限、冲突有关"],
      },
      {
        heading: "排查步骤",
        items: ["先复制第一段关键错误和最后一段错误总结", "确认当前目录是否正确", "检查依赖是否安装、端口是否被占用", "每次只应用一个修复方案，然后重新运行验证"],
      },
      {
        heading: "给 AI 的信息",
        items: ["你执行了什么命令", "完整错误文本或截图", "你期望发生什么，实际发生什么", "最近改过哪些文件或让 AI 做过什么"],
      },
    ],
    checklist: ["能打开浏览器控制台", "能区分命令失败和页面运行错误", "能把报错整理成一条清晰求助消息"],
    output: "一份报错求助模板：环境、命令、现象、报错、已尝试方案。",
  },
  {
    title: "发布篇：让别人访问你的作品",
    summary: "介绍静态网站和简单前端项目的发布路线，帮助用户从“我电脑能看”走到“别人也能打开”。",
    goal: "读完这一章，你会理解发布平台、构建产物、域名和国内访问体验之间的关系，并能选择适合自己的发布方式。",
    sections: [
      {
        heading: "发布平台",
        items: ["GitHub Pages 适合静态页面和作品展示", "Vercel 适合前端项目和快速预览", "Netlify 适合静态站、表单和简单自动化", "国内访问要提前测试速度和可用性"],
      },
      {
        heading: "发布前检查",
        items: ["运行 npm run build 查看是否能成功构建", "确认图片、字体、链接路径正确", "删除本地测试密钥和无关文件", "写清楚项目名称、介绍和使用方式"],
      },
      {
        heading: "域名与访问",
        items: ["自定义域名需要解析到平台", "国内正式业务要关注备案和合规要求", "给用户一个简洁稳定的访问链接", "保留本地和线上两个验证步骤"],
      },
    ],
    checklist: ["能解释 dev 和 build 的区别", "能找到构建产物目录", "能把一个静态页面发布到线上"],
    output: "一个可公开访问的作品链接，以及一份发布前检查清单。",
  },
  {
    title: "进阶篇：建立长期工作流",
    summary: "帮助用户从一次性生成代码，升级为可持续维护项目的 AI 协作方式，让项目能继续变好，而不是越改越乱。",
    goal: "读完这一章，你会建立一套适合自己的长期节奏：先写需求，再小步实现，持续保存版本，定期检查质量。",
    sections: [
      {
        heading: "需求管理",
        items: ["用需求文档记录目标、用户、范围和不做什么", "把大功能拆成可验证的小任务", "给每个任务写清验收标准", "重要决策保留原因，方便以后回看"],
      },
      {
        heading: "版本与审查",
        items: ["用 Git 保存每次有意义的改动", "提交前让 AI 帮你检查潜在问题", "不要混在一个任务里同时改功能、样式和依赖", "遇到大改动先备份或开新分支"],
      },
      {
        heading: "持续迭代",
        items: ["为核心功能补充简单测试", "发布后收集真实用户反馈", "定期清理无用代码和重复逻辑", "把常用提示词、命令和排错经验沉淀下来"],
      },
    ],
    checklist: ["能维护一份项目需求文档", "能用 Git 记录稳定版本", "能让 AI 做一次代码审查并按优先级修复"],
    output: "一套个人 AI Coding 工作流：需求模板、提交规范、检查清单、迭代节奏。",
  },
];

const navItems = [
  { id: "welcome", label: "欢迎页" },
  { id: "audience", label: "目标用户" },
  { id: "chapters", label: "章节内容" },
];

const iconPath = '<path d="M5 12h14M13 6l6 6-6 6" />';

function renderNav(target) {
  target.innerHTML = navItems
    .map(
      (item) => `
        <a class="nav-link" href="#${item.id}" data-nav="${item.id}">
          <svg viewBox="0 0 24 24" aria-hidden="true">${iconPath}</svg>
          <span>${item.label}</span>
        </a>
      `,
    )
    .join("");
}

function renderChapters() {
  const grid = document.querySelector("#chapterGrid");
  grid.innerHTML = chapters
    .map(
      (chapter, index) => `
        <article class="chapter-card" id="chapter-${index + 1}">
          <div class="chapter-head">
            <span class="chapter-index">${String(index + 1).padStart(2, "0")}</span>
            <h3>${chapter.title}</h3>
          </div>
          <div class="chapter-body">
            <p>${chapter.summary}</p>
            <div class="chapter-goal">
              <strong>学习目标</strong>
              <span>${chapter.goal}</span>
            </div>
            <div class="chapter-sections">
              ${chapter.sections
                .map(
                  (section) => `
                    <section class="chapter-section">
                      <h4>${section.heading}</h4>
                      <ul>
                        ${section.items.map((item) => `<li>${item}</li>`).join("")}
                      </ul>
                    </section>
                  `,
                )
                .join("")}
            </div>
            <div class="chapter-foot">
              <div>
                <strong>行动清单</strong>
                <ul>
                  ${chapter.checklist.map((item) => `<li>${item}</li>`).join("")}
                </ul>
              </div>
              <div>
                <strong>本章产出</strong>
                <p>${chapter.output}</p>
              </div>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function setupDrawer() {
  const drawer = document.querySelector("#mobileDrawer");
  const menuButton = document.querySelector("#menuButton");
  const closeButton = document.querySelector("#closeDrawer");
  const drawerLinks = drawer.querySelectorAll("a");

  const openDrawer = () => {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    menuButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  };

  const closeDrawer = () => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
  };

  menuButton.addEventListener("click", openDrawer);
  closeButton.addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) closeDrawer();
  });
  drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));
}

function setupActiveNav() {
  const sections = navItems.map((item) => document.querySelector(`#${item.id}`));
  const links = document.querySelectorAll("[data-nav]");

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.dataset.nav === visible.target.id);
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] },
  );

  sections.forEach((section) => observer.observe(section));
}

renderNav(document.querySelector("#navList"));
renderNav(document.querySelector("#drawerNavList"));
renderChapters();
setupDrawer();
setupActiveNav();
