const sections = [
  { id: "live", label: "直播赛事", tags: ["足球", "篮球", "电竞", "华体会"] },
  { id: "sports", label: "体育", tags: ["英超", "NBA", "网球", "华体会", "赛程"] },
  { id: "esports", label: "电竞", tags: ["LOL", "DOTA2", "CSGO", "华体会", "赛事"] },
  { id: "promo", label: "优惠活动", tags: ["红包", "返水", "华体会", "注册礼"] },
  { id: "casino", label: "真人娱乐", tags: ["百家乐", "轮盘", "华体会", "德州"] },
  { id: "slot", label: "电子游艺", tags: ["老虎机", "捕鱼", "华体会", "大奖"] },
  { id: "guide", label: "帮助中心", tags: ["教程", "规则", "华体会", "充值"] }
];

const keywords = ["华体会", "体育投注", "电竞", "真人娱乐", "优惠", "直播", "注册", "登录", "首页", "活动"];

const baseUrl = "https://webhome-hth.com.cn";

function filterSections(query) {
  if (!query || query.trim() === "") {
    return sections;
  }
  const lower = query.toLowerCase().trim();
  return sections.filter(section => {
    const matchLabel = section.label.toLowerCase().includes(lower);
    const matchTags = section.tags.some(tag => tag.toLowerCase().includes(lower));
    return matchLabel || matchTags;
  });
}

function highlightText(text, query) {
  if (!query || query.trim() === "") {
    return text;
  }
  const lowerQuery = query.toLowerCase();
  const lowerText = text.toLowerCase();
  if (!lowerText.includes(lowerQuery)) {
    return text;
  }
  const index = lowerText.indexOf(lowerQuery);
  const before = text.slice(0, index);
  const match = text.slice(index, index + query.length);
  const after = text.slice(index + query.length);
  return `${before}[${match}]${after}`;
}

function buildSectionLink(sectionId) {
  return `${baseUrl}/${sectionId}`;
}

function getKeywordSuggestions(input) {
  if (!input || input.trim() === "") {
    return [];
  }
  const lower = input.toLowerCase();
  return keywords.filter(k => k.includes(lower) || lower.includes(k)).slice(0, 5);
}

function renderSearchableList(query) {
  const matched = filterSections(query);
  const suggestions = getKeywordSuggestions(query);
  let output = "";
  if (matched.length === 0) {
    output = "未找到相关内容";
  } else {
    matched.forEach(section => {
      const link = buildSectionLink(section.id);
      const labelHighlight = highlightText(section.label, query);
      output += `- [${labelHighlight}](${link})\n`;
    });
  }
  if (suggestions.length > 0 && query.trim() !== "") {
    output += "\n相关关键词： " + suggestions.join("、");
  }
  return output;
}

function getSectionById(id) {
  return sections.find(s => s.id === id) || null;
}

function getAllTags() {
  const tagSet = new Set();
  sections.forEach(s => s.tags.forEach(t => tagSet.add(t)));
  return Array.from(tagSet);
}

function searchByTag(tag) {
  const lower = tag.toLowerCase();
  return sections.filter(s => s.tags.some(t => t.toLowerCase() === lower));
}

function getSectionCount() {
  return sections.length;
}

function getKeywordCount() {
  return keywords.length;
}

function getBaseUrl() {
  return baseUrl;
}

function getSiteName() {
  return "华体会体育";
}

export {
  sections,
  keywords,
  baseUrl,
  filterSections,
  highlightText,
  buildSectionLink,
  getKeywordSuggestions,
  renderSearchableList,
  getSectionById,
  getAllTags,
  searchByTag,
  getSectionCount,
  getKeywordCount,
  getBaseUrl,
  getSiteName
};