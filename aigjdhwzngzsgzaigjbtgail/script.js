// ================= 内置 AI 工具数据 =================
const CATEGORIES = [
  { id: "chat",      name: "对话助手", icon: "💬" },
  { id: "writing",   name: "写作翻译", icon: "✍️" },
  { id: "image",     name: "绘画设计", icon: "🎨" },
  { id: "code",      name: "代码开发", icon: "💻" },
  { id: "video",     name: "视频创作", icon: "🎬" },
  { id: "audio",     name: "音频音乐", icon: "🎵" },
  { id: "office",    name: "办公效率", icon: "🧰" },
  { id: "study",     name: "学习教育", icon: "📚" },
];

const BUILTIN_TOOLS = [
  // 对话助手
  { name: "ChatGPT", url: "https://chat.openai.com", cat: "chat", icon: "🤖",
    desc: "OpenAI 推出的对话式 AI，集写作、编程、问答、分析于一体，是全球最流行的通用助手。", recommend: true },
  { name: "Claude", url: "https://claude.ai", cat: "chat", icon: "🧠",
    desc: "Anthropic 出品的长上下文智能助手，擅长深度写作与复杂推理，对话体验自然流畅。", recommend: true },
  { name: "Gemini", url: "https://gemini.google.com", cat: "chat", icon: "✨",
    desc: "Google 的多模态 AI 助手，原生整合搜索与 Google 生态，支持多模态理解。", recommend: false },
  { name: "Kimi", url: "https://kimi.moonshot.cn", cat: "chat", icon: "🚀",
    desc: "国内长文本对话助手，支持超长上下文阅读与文件解析，适合资料整理与长文分析。", recommend: true },
  { name: "豆包", url: "https://www.doubao.com", cat: "chat", icon: "🧡",
    desc: "字节跳动推出的智能助手，免费易用，覆盖日常问答、写作、翻译等多种场景。", recommend: false },
  { name: "通义千问", url: "https://tongyi.aliyun.com", cat: "chat", icon: "🌀",
    desc: "阿里云大模型，能力全面，已深度融入钉钉与办公场景，支持联网与插件。", recommend: false },
  // 写作翻译
  { name: "Notion AI", url: "https://www.notion.so", cat: "writing", icon: "📝",
    desc: "Notion 内置的 AI 写作功能，可直接在笔记与文档中生成、润色与总结内容。", recommend: false },
  { name: "DeepL", url: "https://www.deepl.com", cat: "writing", icon: "🌐",
    desc: "业界公认最自然的机器翻译工具，支持 30 多种语言，专业文本翻译体验极佳。", recommend: true },
  { name: "Jasper", url: "https://www.jasper.ai", cat: "writing", icon: "✒️",
    desc: "面向营销团队的 AI 文案工具，可快速生成广告、博客与社交媒体内容。", recommend: false },
  // 绘画设计
  { name: "Midjourney", url: "https://www.midjourney.com", cat: "image", icon: "🖼️",
    desc: "顶尖的 AI 图像生成工具，以极高的画面质量与艺术风格著称，深受设计师喜爱。", recommend: true },
  { name: "Stable Diffusion", url: "https://stability.ai", cat: "image", icon: "🎇",
    desc: "开源的文生图模型，可本地部署、自由定制，社区生态庞大。", recommend: false },
  { name: "DALL·E 3", url: "https://openai.com/dall-e-3", cat: "image", icon: "🖌️",
    desc: "OpenAI 的图像生成模型，对文字指令理解精准，生成细节丰富。", recommend: false },
  { name: "可灵 AI", url: "https://kling.kuaishou.com", cat: "image", icon: "🎨",
    desc: "快手出品的多模态创作平台，支持文生图与图片生成视频。", recommend: false },
  // 代码开发
  { name: "GitHub Copilot", url: "https://github.com/features/copilot", cat: "code", icon: "⚡",
    desc: "GitHub 与 OpenAI 合作的 AI 结对编程助手，在编辑器中实时补全与建议代码。", recommend: true },
  { name: "Cursor", url: "https://www.cursor.com", cat: "code", icon: "🧩",
    desc: "AI 原生的代码编辑器，可对话式驱动整个代码库，重构与理解能力出色。", recommend: true },
  { name: "Claude Code", url: "https://www.anthropic.com/claude-code", cat: "code", icon: "🤖",
    desc: "Anthropic 推出的终端 AI 编程助手，擅长大型代码库的自动化开发。", recommend: false },
  { name: "Codeium", url: "https://www.codeium.com", cat: "code", icon: "⌨️",
    desc: "免费的 AI 代码补全工具，支持多种主流语言与 IDE，上手零成本。", recommend: false },
  // 视频创作
  { name: "Sora", url: "https://openai.com/sora", cat: "video", icon: "🎬",
    desc: "OpenAI 的视频生成模型，可从文字直接生成长时间、高保真的视频片段。", recommend: true },
  { name: "Runway", url: "https://runwayml.com", cat: "video", icon: "🎞️",
    desc: "专业的 AI 视频创作平台，提供文生视频、视频编辑、特效合成等一整套工具。", recommend: false },
  // 音频音乐
  { name: "Suno", url: "https://suno.com", cat: "audio", icon: "🎸",
    desc: "AI 音乐生成工具，输入歌词和风格即可生成带人声的完整歌曲。", recommend: true },
  { name: "ElevenLabs", url: "https://elevenlabs.io", cat: "audio", icon: "🔊",
    desc: "超高拟真的 AI 语音合成工具，支持多种语言与情感语调，用于配音与有声内容。", recommend: false },
  // 办公效率
  { name: "Gamma", url: "https://gamma.app", cat: "office", icon: "📊",
    desc: "AI 驱动的演示文稿生成工具，输入大纲即可快速生成美观的幻灯片与文档。", recommend: true },
  { name: "Zapier AI", url: "https://zapier.com", cat: "office", icon: "🔗",
    desc: "自动化工作流平台，可与上千款应用联动，用 AI 实现业务流程自动化。", recommend: false },
  { name: "Mem", url: "https://get.mem.ai", cat: "office", icon: "🗂️",
    desc: "AI 驱动的个人笔记与知识管理工具，自动整理、检索并关联你的所有笔记。", recommend: false },
  // 学习教育
  { name: "Grammarly", url: "https://www.grammarly.com", cat: "study", icon: "✅",
    desc: "AI 英文写作校对助手，实时检查语法、拼写与语气，提升英文写作质量。", recommend: false },
  { name: "Quizlet AI", url: "https://quizlet.com", cat: "study", icon: "🎓",
    desc: "智能学习与记忆工具，支持自动生成卡片与测验，用间隔复习提升学习效率。", recommend: false },
  // 追加：对话助手
  { name: "文心一言", url: "https://yiyan.baidu.com", cat: "chat", icon: "🌱",
    desc: "百度研发的大语言模型，中文理解能力强，已深度整合搜索与智能体生态。", recommend: false },
  { name: "讯飞星火", url: "https://xinghuo.xfyun.cn", cat: "chat", icon: "🔥",
    desc: "科大讯飞大模型，中文语音与多轮对话见长，支持联网搜索与多模态。", recommend: false },
  { name: "智谱清言", url: "https://chatglm.cn", cat: "chat", icon: "💎",
    desc: "清华系智谱 AI 的对话助手，基于 GLM 模型，支持代码解释与工具调用。", recommend: false },
  // 追加：写作翻译
  { name: "秘塔写作猫", url: "https://xiezuocat.com", cat: "writing", icon: "🐱",
    desc: "中文写作校对与润色工具，可检查错别字、语法与语病，提升中文文笔。", recommend: false },
  { name: "Copy.ai", url: "https://www.copy.ai", cat: "writing", icon: "🖱️",
    desc: "通用 AI 营销文案生成器，快速产出标题、邮件、社交媒体与销售话术。", recommend: false },
  // 追加：绘画设计
  { name: "文心一格", url: "https://yige.baidu.com", cat: "image", icon: "🌅",
    desc: "百度文心大模型的 AI 绘画平台，中文文生图创作自然，支持多风格多尺寸。", recommend: false },
  { name: "Leonardo AI", url: "https://leonardo.ai", cat: "image", icon: "🎯",
    desc: "专业级 AI 绘图平台，提供丰富模型与精细控制，适合游戏与插画资产制作。", recommend: false },
  { name: "即梦 AI", url: "https://jimeng.jianying.com", cat: "image", icon: "🌈",
    desc: "字节跳动多模态创作工具，文生图与图生视频，界面简洁易上手。", recommend: false },
  // 追加：代码开发
  { name: "Replit", url: "https://replit.com", cat: "code", icon: "🖨️",
    desc: "云端 AI 开发环境，用自然语言即可搭建、部署应用，适合快速原型验证。", recommend: false },
  { name: "Tabnine", url: "https://www.tabnine.com", cat: "code", icon: "🧬",
    desc: "注重隐私的 AI 代码补全助手，企业可本地部署，支持主流 IDE。", recommend: false },
  // 追加：视频创作
  { name: "Pika", url: "https://pika.art", cat: "video", icon: "📽️",
    desc: "轻量级 AI 视频生成工具，支持文生视频、视频扩展与局部修改，操作直观。", recommend: false },
  { name: "剪映", url: "https://www.capcut.cn", cat: "video", icon: "✂️",
    desc: "抖音旗下视频剪辑工具，内置大量 AI 功能：智能抠像、字幕、脚本成片。", recommend: false },
  // 追加：音频音乐
  { name: "Udio", url: "https://www.udio.com", cat: "audio", icon: "🎹",
    desc: "AI 音乐生成平台，可生成带人声的高质量歌曲，适合音乐创作者快速试听。", recommend: false },
  // 追加：办公效率
  { name: "飞书智能伙伴", url: "https://www.feishu.cn", cat: "office", icon: "🛫",
    desc: "飞书内置的 AI 助手，可在文档、表格、会议中自动总结、写作与提炼重点。", recommend: false },
];

const STORAGE_KEY = "ai_tools_user_added";

// ================= 状态 =================
// 用户录入的工具存于 localStorage；合并顺序：用户新增的在前，内置工具在后
let userTools = loadUserTools();
let allTools = [...userTools, ...BUILTIN_TOOLS];
let currentCategory = "all";
let deleteTargetId = null;

// ================= DOM 引用 =================
const els = {
  grid: document.getElementById("toolGrid"),
  searchInput: document.getElementById("searchInput"),
  categoryPills: document.getElementById("categoryPills"),
  totalCount: document.getElementById("totalCount"),
  statCategories: document.getElementById("statCategories"),
  statTools: document.getElementById("statTools"),
  statFavorites: document.getElementById("statFavorites"),
  shownCount: document.getElementById("shownCount"),
  emptyState: document.getElementById("emptyState"),
  filterAll: document.getElementById("filterAll"),

  modal: document.getElementById("modal"),
  deleteModal: document.getElementById("deleteModal"),
  openAddBtn: document.getElementById("openAddBtn"),
  emptyAddBtn: document.getElementById("emptyAddBtn"),
  closeModal: document.getElementById("closeModal"),
  cancelBtn: document.getElementById("cancelBtn"),
  cancelDelete: document.getElementById("cancelDelete"),
  confirmDelete: document.getElementById("confirmDelete"),
  toolForm: document.getElementById("toolForm"),
  formErr: document.getElementById("formErr"),
  fName: document.getElementById("fName"),
  fUrl: document.getElementById("fUrl"),
  fCategory: document.getElementById("fCategory"),
  fIcon: document.getElementById("fIcon"),
  fDesc: document.getElementById("fDesc"),
  delName: document.getElementById("delName"),

  toast: document.getElementById("toast"),
};

// ================= 工具函数 =================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : "其他";
}
function catIcon(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.icon : "🔧";
}

function toolKey(t) {
  return (t.name || "").toLowerCase() + "|" + (t.url || "").toLowerCase();
}

function loadUserTools() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function persistUserTools() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userTools));
  } catch (e) {
    showToast("本地存储失败，数据可能不会被保存");
  }
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { els.toast.hidden = true; }, 2200);
}

// ================= 渲染 =================
function renderCategoryPills() {
  const frag = document.createDocumentFragment();
  CATEGORIES.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = "pill";
    if (currentCategory === c.id) btn.classList.add("active");
    btn.dataset.cat = c.id;
    btn.innerHTML = `${c.icon} ${escapeHtml(c.name)}`;
    btn.onclick = () => {
      currentCategory = c.id;
      renderAll();
    };
    frag.appendChild(btn);
  });
  els.categoryPills.innerHTML = "";
  els.categoryPills.appendChild(frag);
}

function filteredTools() {
  const q = els.searchInput.value.trim().toLowerCase();
  return allTools.filter((t) => {
    const catOk = currentCategory === "all" || t.cat === currentCategory;
    const nameOk = !q || t.name.toLowerCase().includes(q);
    const descOk = !q || (t.desc && t.desc.toLowerCase().includes(q));
    const catNameOk = !q || catName(t.cat).toLowerCase().includes(q);
    return catOk && (nameOk || descOk || catNameOk);
  });
}

function renderGrid() {
  const list = filteredTools();
  els.shownCount.textContent = list.length;

  if (list.length === 0) {
    els.grid.innerHTML = "";
    els.emptyState.hidden = false;
    return;
  }
  els.emptyState.hidden = true;

  const frag = document.createDocumentFragment();
  list.forEach((t) => {
    const user = t.userAdded === true;
    const card = document.createElement("div");
    card.className = "tool-card";
    card.innerHTML = `
      <div class="tool-card-top">
        <div class="tool-icon">${escapeHtml(t.icon || catIcon(t.cat))}</div>
        <div>
          <div class="tool-card-title">
            ${escapeHtml(t.name)}
            ${t.recommend ? '<span class="tool-recommend">推荐</span>' : ''}
            ${user ? '<span class="tool-recommend" style="background:#e0e7ff;color:#4f46e5;">新增</span>' : ''}
          </div>
          <div class="tool-card-cat">${catIcon(t.cat)} ${escapeHtml(catName(t.cat))}</div>
        </div>
      </div>
      <p class="tool-card-desc">${escapeHtml(t.desc || "暂无简介")}</p>
      <div class="tool-card-actions">
        <a class="btn-visit" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer">访问 →</a>
        <button class="btn-del" title="删除工具" data-name="${escapeHtml(t.name)}" data-user="${user}">🗑</button>
      </div>`;
    frag.appendChild(card);
  });
  els.grid.innerHTML = "";
  els.grid.appendChild(frag);
}

function renderStats() {
  els.totalCount.textContent = allTools.length;
  els.statTools.textContent = allTools.length;
  els.statCategories.textContent = CATEGORIES.length;
  els.statFavorites.textContent = allTools.filter((t) => t.recommend).length;
}

function renderAll() {
  renderCategoryPills();
  renderGrid();
  renderStats();
}

// ================= 搜索 =================
els.searchInput.addEventListener("input", renderGrid);

// ================= 录入 =================
function openModal() {
  els.formErr.hidden = true;
  els.toolForm.reset();
  // 预填一个未选中的分类
  els.fCategory.selectedIndex = 0;
  els.modal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => els.fName.focus(), 50);
}
function closeModal() {
  els.modal.hidden = true;
  document.body.style.overflow = "";
}
function openDeleteModal(toolId, name) {
  deleteTargetId = toolId;
  els.delName.textContent = name;
  els.deleteModal.hidden = false;
}
function closeDeleteModal() {
  els.deleteModal.hidden = true;
  deleteTargetId = null;
}

els.openAddBtn.onclick = openModal;
els.emptyAddBtn.onclick = openModal;
els.closeModal.onclick = closeModal;
els.cancelBtn.onclick = closeModal;
els.cancelDelete.onclick = closeDeleteModal;

// 点击遮罩关闭
els.modal.addEventListener("click", (e) => { if (e.target === els.modal) closeModal(); });
els.deleteModal.addEventListener("click", (e) => { if (e.target === els.deleteModal) closeDeleteModal(); });

// 分类下拉初始化
els.fCategory.innerHTML = "";
CATEGORIES.forEach((c) => {
  const opt = document.createElement("option");
  opt.value = c.id;
  opt.textContent = `${c.icon} ${c.name}`;
  els.fCategory.appendChild(opt);
});

els.toolForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = els.fName.value.trim();
  let url = els.fUrl.value.trim();
  const cat = els.fCategory.value;
  const icon = (els.fIcon.value.trim() || catIcon(cat));
  const desc = els.fDesc.value.trim();

  if (!name) { showFormErr("请填写工具名称"); return; }
  if (!url) { showFormErr("请填写官网链接"); return; }
  // 兼容未带协议的输入
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  try { new URL(url); } catch (err) { showFormErr("官网链接格式不正确"); return; }

  const newTool = {
    name,
    url,
    cat,
    icon,
    desc: desc || "暂无简介",
    recommend: false,
    userAdded: true,
    addedAt: Date.now(),
  };

  if (userTools.some((t) => toolKey(t) === toolKey(newTool))) {
    showFormErr("该工具已收录过，请勿重复添加");
    return;
  }

  userTools.unshift(newTool);
  persistUserTools();
  allTools = [...userTools, ...BUILTIN_TOOLS];
  currentCategory = "all";
  els.searchInput.value = "";
  renderAll();
  closeModal();
  showToast(`✅ 已成功收录「${name}」`);
});

function showFormErr(msg) {
  els.formErr.textContent = msg;
  els.formErr.hidden = false;
}

// ================= 删除 =================
els.confirmDelete.onclick = () => {
  if (deleteTargetId == null) return;
  const idx = userTools.findIndex((t) => toolKey(t) === deleteTargetId && t.userAdded);
  if (idx > -1) {
    const removed = userTools[idx];
    userTools.splice(idx, 1);
    persistUserTools();
    allTools = [...userTools, ...BUILTIN_TOOLS];
    renderAll();
    showToast(`🗑 已删除「${removed.name}」`);
  }
  closeDeleteModal();
};

// 通过事件委托处理删除按钮（支持用户新增与内置工具）
els.grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-del");
  if (!btn) return;
  const name = btn.dataset.name;
  const isUser = btn.dataset.user === "true";
  // 内置工具只允许删除推荐标记？这里为了简洁，仅允许删除用户录入的工具
  if (!isUser) {
    showToast("内置工具不可删除，仅可删除自行录入的工具");
    return;
  }
  const find = userTools.find((t) => t.userAdded && t.name === name);
  if (find) openDeleteModal(toolKey(find), find.name);
});

// ================= 初始化 =================
renderAll();