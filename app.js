const site = {
  title: "AI Coding 白皮书",
  subtitle: "从零上手，用 AI 做出第一个项目",
};

const chapters = [
  {
    slug: "quickstart",
    shortTitle: "快速开始",
    title: "快速开始：30 分钟做出第一个页面",
    summary: "不给自己加太多负担，先跟着步骤跑通一次“生成、运行、修改”的最小闭环。",
    children: [
      { hash: "goal", label: "这一章做完你会得到什么" },
      { hash: "prepare", label: "开始前只要准备这几样" },
      { hash: "prompt", label: "第一句需求该怎么说" },
      { hash: "run", label: "怎样把页面跑起来" },
      { hash: "edit", label: "怎样改成你自己的版本" },
      { hash: "fix", label: "跑不起来时先查哪里" },
      { hash: "next", label: "做完之后下一步看什么" },
    ],
  },
  {
    slug: "cognition",
    shortTitle: "先搞明白",
    title: "先搞明白：AI Coding 到底是什么",
    summary: "先理解 AI 能帮你做什么、不能替你做什么，建立一个不容易踩坑的起点。",
    children: [
      { hash: "understand", label: "先建立一个正确预期" },
      { hash: "definition", label: "AI Coding 到底是什么" },
      { hash: "strengths", label: "AI 最擅长帮你做什么" },
      { hash: "limits", label: "哪些事不能全信 AI" },
      { hash: "workflow", label: "新手最稳的协作流程" },
      { hash: "first-run", label: "第一次上手应该怎么做" },
      { hash: "pitfalls", label: "新手最常见的误区" },
      { hash: "summary", label: "这一章记住什么就够了" },
    ],
  },
  {
    slug: "setup",
    shortTitle: "开始前准备",
    title: "开始前准备：账号、网络和安全",
    summary: "正式动手前先把账号、访问环境和安全边界理清，避免做到一半突然卡住。",
    children: [
      { hash: "accounts", label: "开始前要注册哪些账号" },
      { hash: "network", label: "网络不稳定时怎么判断" },
      { hash: "safety", label: "哪些信息不能发给 AI" },
      { hash: "compliance", label: "哪些内容有合规风险" },
      { hash: "checklist", label: "开工前最后检查一次" },
    ],
  },
  {
    slug: "environment",
    shortTitle: "把工具装好",
    title: "把工具装好：电脑、编辑器和开发环境",
    summary: "把浏览器、编辑器、终端、Node.js 和 Git 装起来，准备进入真正动手阶段。",
    children: [
      { hash: "system-choice", label: "电脑和系统怎么选" },
      { hash: "browser-editor", label: "先装哪些软件最够用" },
      { hash: "terminal", label: "终端到底是什么" },
      { hash: "node-git", label: "Node.js 和 Git 怎么安装" },
      { hash: "verify", label: "装好以后怎么确认可用" },
      { hash: "pitfalls", label: "装环境时常见的坑" },
    ],
  },
  {
    slug: "commands",
    shortTitle: "先会这几个命令",
    title: "先会这几个命令：够你跑项目就行",
    summary: "不求全背，只学最常用的一批命令，让你能看目录、跑项目、保存版本。",
    children: [
      { hash: "terminal-basics", label: "先学会怎么输入命令" },
      { hash: "files-nav", label: "怎样在文件夹里移动" },
      { hash: "project-commands", label: "怎样启动和构建项目" },
      { hash: "git-basics", label: "怎样保存代码版本" },
      { hash: "errors", label: "命令报错时看哪里" },
      { hash: "cheatsheet", label: "最后留一张速查表" },
    ],
  },
  {
    slug: "prompting",
    shortTitle: "和 AI 沟通",
    title: "和 AI 沟通：怎样说需求，它才更懂你",
    summary: "学会把背景、目标、限制和验收标准说清楚，减少反复重做。",
    children: [
      { hash: "four-part", label: "需求最好按哪 4 段来说" },
      { hash: "ask-before-build", label: "先让 AI 出方案再开工" },
      { hash: "context", label: "上下文不够时怎么补" },
      { hash: "iterate", label: "结果不对时怎么追问" },
      { hash: "examples", label: "有哪些好用的示例" },
      { hash: "anti-patterns", label: "哪些说法最容易跑偏" },
    ],
  },
  {
    slug: "practice",
    shortTitle: "完整做一遍",
    title: "完整做一遍：从 0 做一个小网页应用",
    summary: "用一个完整小项目串起需求拆解、生成代码、本地运行、修改页面和验收。",
    children: [
      { hash: "project-choice", label: "第一次做什么项目最合适" },
      { hash: "setup-project", label: "项目一开始怎么搭起来" },
      { hash: "first-version", label: "怎样生成第一版页面" },
      { hash: "refine-ui", label: "怎样继续改成想要的样子" },
      { hash: "test-adapt", label: "怎样检查电脑和手机效果" },
      { hash: "delivery", label: "做到什么算第一轮完成" },
    ],
  },
  {
    slug: "debugging",
    shortTitle: "报错别慌",
    title: "报错别慌：出问题时怎么排查",
    summary: "建立一套能执行的排错步骤，学会把错误信息有效交给 AI 处理。",
    children: [
      { hash: "error-types", label: "先判断是哪一类问题" },
      { hash: "collect-info", label: "报错时先收集哪些信息" },
      { hash: "reproduce", label: "怎样做最小复现" },
      { hash: "ask-ai", label: "怎样把错误说给 AI" },
      { hash: "common-scenes", label: "最常见的报错场景" },
      { hash: "mindset", label: "排错时怎么避免崩溃" },
    ],
  },
  {
    slug: "publishing",
    shortTitle: "把作品发出去",
    title: "把作品发出去：让别人真的能打开",
    summary: "理解部署平台、构建产物、域名和访问体验，把作品从本地带到线上。",
    children: [
      { hash: "platforms", label: "第一次发布该选哪个平台" },
      { hash: "build-output", label: "构建产物到底是什么" },
      { hash: "vercel-flow", label: "怎样用 Vercel 发布" },
      { hash: "github-pages", label: "怎样用 GitHub Pages 发布" },
      { hash: "domain", label: "域名和备案要不要管" },
      { hash: "china-access", label: "怎样考虑国内访问体验" },
    ],
  },
  {
    slug: "workflow",
    shortTitle: "长期怎么做",
    title: "长期怎么做：从一次生成到持续迭代",
    summary: "当项目开始变大时，建立计划、审查、测试和复盘的长期协作方式。",
    children: [
      { hash: "planning", label: "任务怎么拆才不乱" },
      { hash: "versioning", label: "版本怎么管更稳" },
      { hash: "review", label: "代码怎么审更靠谱" },
      { hash: "testing", label: "测试和回归怎么做" },
      { hash: "iteration", label: "项目怎么持续迭代" },
      { hash: "knowledge", label: "经验怎么沉淀下来" },
    ],
  },
];

const pages = [{ href: "./index.html", label: "欢迎页", key: "welcome" }].concat(
  chapters.map((chapter) => ({
    href: `./chapters/${chapter.slug}.html`,
    label: chapter.title,
    key: chapter.slug,
    children: chapter.children || [],
  })),
);

const iconPath = '<path d="M5 12h14M13 6l6 6-6 6" />';

function getCurrentKey() {
  return document.body.dataset.page || "welcome";
}

function getCurrentDepth() {
  return Number(document.body.dataset.depth || "0");
}

function getCurrentHash() {
  return window.location.hash.replace(/^#/, "");
}

function withBase(path) {
  const depth = getCurrentDepth();
  return `${"../".repeat(depth)}${path.replace(/^\.\//, "")}`;
}

function renderBrand() {
  const brandLinks = document.querySelectorAll("[data-brand-link]");
  const brandTitle = document.querySelectorAll("[data-site-title]");
  const brandSubtitle = document.querySelectorAll("[data-site-subtitle]");

  brandLinks.forEach((node) => {
    node.setAttribute("href", withBase("./index.html"));
  });
  brandTitle.forEach((node) => {
    node.textContent = site.title;
  });
  brandSubtitle.forEach((node) => {
    node.textContent = site.subtitle;
  });
}

function renderNav(target) {
  const currentKey = getCurrentKey();
  const currentHash = getCurrentHash();
  target.innerHTML = pages
    .map((item) => {
      const isActive = item.key === currentKey;
      const childLinks =
        isActive && item.children?.length
          ? `
            <div class="subnav-list" aria-label="${item.label} 小节目录">
              ${item.children
                .map(
                  (child) => `
                    <a
                      class="subnav-link${child.hash === currentHash ? " active" : ""}"
                      href="${withBase(item.href)}#${child.hash}"
                    >
                      <span class="subnav-dot" aria-hidden="true"></span>
                      <span>${child.label}</span>
                    </a>
                  `,
                )
                .join("")}
            </div>
          `
          : "";

      return `
        <div class="nav-group">
          <a class="nav-link${isActive ? " active" : ""}" href="${withBase(item.href)}">
            <svg viewBox="0 0 24 24" aria-hidden="true">${iconPath}</svg>
            <span>${item.label}</span>
          </a>
          ${childLinks}
        </div>
      `;
    })
    .join("");
}

function renderOverview() {
  const grid = document.querySelector("#chapterGrid");
  if (!grid) return;

  grid.innerHTML = chapters
    .map(
      (chapter, index) => `
        <article class="chapter-card">
          <div class="chapter-head">
            <span class="chapter-index">${String(index + 1).padStart(2, "0")}</span>
            <div>
              <p class="mini-label">${chapter.shortTitle}</p>
              <h3>${chapter.title}</h3>
            </div>
          </div>
          <div class="chapter-body">
            <p>${chapter.summary}</p>
            ${
              chapter.children?.length
                ? `<div class="chapter-subtopics">${chapter.children
                    .slice(0, 3)
                    .map((child) => `<span>${child.label}</span>`)
                    .join("")}</div>`
                : ""
            }
            <a class="text-link" href="${withBase(`./chapters/${chapter.slug}.html`)}">
              进入本章
              <svg viewBox="0 0 24 24" aria-hidden="true">${iconPath}</svg>
            </a>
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
  if (!drawer || !menuButton || !closeButton) return;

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
  drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeDrawer));
}

function setupHashAwareNav() {
  window.addEventListener("hashchange", () => {
    renderNav(document.querySelector("#navList"));
    renderNav(document.querySelector("#drawerNavList"));
  });
}

renderBrand();
renderNav(document.querySelector("#navList"));
renderNav(document.querySelector("#drawerNavList"));
renderOverview();
setupDrawer();
setupHashAwareNav();
