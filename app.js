const site = {
  title: "AI Coding 白皮书",
  subtitle: "从零上手，用 AI 做出第一个项目",
};

const chapters = [
  {
    slug: "cognition",
    shortTitle: "认知篇",
    title: "认知篇：AI Coding 是什么",
    summary: "理解 AI Coding 的真实能力、边界和协作方式，先建立正确预期。",
  },
  {
    slug: "setup",
    shortTitle: "准备篇",
    title: "准备篇：账号、网络与安全边界",
    summary: "面向中国大陆用户梳理账号准备、访问稳定性和隐私安全规则。",
  },
  {
    slug: "environment",
    shortTitle: "环境篇",
    title: "环境篇：电脑与开发工具安装",
    summary: "覆盖系统、浏览器、编辑器、终端、Node.js、Git 与包管理器。",
  },
  {
    slug: "commands",
    shortTitle: "命令篇",
    title: "命令篇：必须会的核心命令",
    summary: "整理小白最常用的目录命令、项目命令和 Git 命令。",
  },
  {
    slug: "prompting",
    shortTitle: "提示词篇",
    title: "提示词篇：如何把需求讲清楚",
    summary: "学会用背景、目标、约束、验收标准把需求说清楚。",
  },
  {
    slug: "practice",
    shortTitle: "实战篇",
    title: "实战篇：从 0 做一个网页应用",
    summary: "用一个小项目串起需求拆解、生成代码、本地运行和页面迭代。",
  },
  {
    slug: "debugging",
    shortTitle: "调试篇",
    title: "调试篇：报错了怎么办",
    summary: "建立可执行的排错流程，学会把错误信息高质量地交给 AI。",
  },
  {
    slug: "publishing",
    shortTitle: "发布篇",
    title: "发布篇：让别人访问你的作品",
    summary: "理解发布平台、构建产物、域名与国内访问体验。",
  },
  {
    slug: "workflow",
    shortTitle: "进阶篇",
    title: "进阶篇：建立长期工作流",
    summary: "从一次性生成代码升级到长期维护、审查、测试和迭代。",
  },
];

const pages = [{ href: "./index.html", label: "欢迎页", key: "welcome" }].concat(
  chapters.map((chapter) => ({
    href: `./chapters/${chapter.slug}.html`,
    label: chapter.title,
    key: chapter.slug,
  })),
);

const iconPath = '<path d="M5 12h14M13 6l6 6-6 6" />';

function getCurrentKey() {
  return document.body.dataset.page || "welcome";
}

function getCurrentDepth() {
  return Number(document.body.dataset.depth || "0");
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
  target.innerHTML = pages
    .map(
      (item) => `
        <a class="nav-link${item.key === currentKey ? " active" : ""}" href="${withBase(item.href)}">
          <svg viewBox="0 0 24 24" aria-hidden="true">${iconPath}</svg>
          <span>${item.label}</span>
        </a>
      `,
    )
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

renderBrand();
renderNav(document.querySelector("#navList"));
renderNav(document.querySelector("#drawerNavList"));
renderOverview();
setupDrawer();
