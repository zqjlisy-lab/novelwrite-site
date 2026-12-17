// ============================================================
// 小说数据：替换成你自己的小说即可。
// 每部小说一个对象，chapters 数组里每章包含 title 和 content。
// content 中用空行分隔段落。
// ============================================================
const BOOKS = [
  {
    id: "xingchen",
    title: "星尘手记",
    author: "佚名",
    emoji: "✨",
    intro: "一颗坠落的星尘，落在少年林澈的掌心。从那天起，他能听见星星说话。跟随星尘的指引，他踏上寻找失落星图之旅。",
    chapters: [
      {
        title: "第一章 坠落的星尘",
        content: `那天夜里，林澈在屋顶上数星星。

数到第一千零一颗的时候，天空忽然亮了一下。一道细细的银光划破夜幕，不偏不倚，正落在他摊开的掌心里。

那是一粒比米粒还小的光点，温温的，像刚出炉的糖。它在他掌心轻轻跳了两下，发出细若蚊蚋的声音："终于找到你了。"

林澈吓得差点从屋顶上滚下去。"你、你会说话？"

"我是星尘，"光点说，"从猎户座来的。我迷路了三百年，你是第一个能听见我说话的人。"

远处传来妈妈喊他睡觉的声音。林澈握紧掌心，把那粒星尘小心地藏进口袋。他的心跳得厉害——他有一种预感，从今晚起，一切都会不一样了。`
      },
      {
        title: "第二章 会说话的星星",
        content: `第二天清晨，林澈是被吵醒的。

不是闹钟，是一屋子叽叽喳喳的声音。他揉着眼睛坐起来，发现窗台上、书桌上、甚至他的拖鞋里，都坐满了小小的光点。

"他醒了！他醒了！"光点们欢呼起来。

"这些都是我的兄弟姐妹，"昨晚那粒星尘跳上他的肩膀，"听说有人能听见我们说话，大家都跑来看热闹了。"

林澈呆呆地看着满屋子的星光。原来星星们每天夜里都在聊天：织女星抱怨银河太宽，北斗七星在争论谁排第一，月亮则在一旁打着哈欠。

"听着，林澈，"星尘忽然严肃起来，"我们的星图丢了。没有星图，星星们会一颗接一颗地迷路、坠落。你愿意帮我们找回来吗？"

林澈看着窗外渐渐亮起的天空，点了点头。`
      },
      {
        title: "第三章 出发，星图之路",
        content: `星图最后一次出现，是在三百年前的流星雨之夜，落在人间的某个角落。

"线索只有一句谜语，"星尘说，"'当河水倒流，钟声响起十三下，星图就在影子最长的地方。'"

林澈把谜语写在笔记本上，背起书包。妈妈问他去哪儿，他说："去图书馆。"

其实他要去的地方，是镇子东边那座废弃的钟楼。老人们说，那里的钟停了三百年，影子长得能覆盖整条街道。

夕阳把他的影子拉得很长很长。口袋里的星尘轻轻哼着一首没有词的歌，那是星星们赶路时唱的调子。

冒险，就这样开始了。

（未完待续）`
      }
    ]
  }
];

// ============================================================
// 以下为应用逻辑，一般不需要修改
// ============================================================
const app = document.getElementById("app");
let fontSize = Number(localStorage.getItem("readerFontSize")) || 18;

function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function renderHome(){
  document.title = "星尘书屋 · 个人小说站";
  app.innerHTML = `
    <section class="hero">
      <h1>📚 星尘书屋</h1>
      <p>个人原创小说站 · 免费阅读 · 持续更新</p>
    </section>
    <h2 class="section-title">书架</h2>
    <div class="book-grid">
      ${BOOKS.map(b=>`
        <a class="book-card" href="#/book/${b.id}">
          <div class="book-cover">${b.emoji||"📖"}</div>
          <h3>${esc(b.title)}</h3>
          <p class="author">${esc(b.author)} 著</p>
          <p class="intro">${esc(b.intro)}</p>
          <p class="meta">共 ${b.chapters.length} 章 · 点击阅读 →</p>
        </a>`).join("")}
    </div>`;
}

function renderBook(id){
  const book = BOOKS.find(b=>b.id===id);
  if(!book) return renderHome();
  document.title = book.title + " · 星尘书屋";
  app.innerHTML = `
    <a class="back-link" href="#/">← 返回书架</a>
    <section class="book-head">
      <h1>${book.emoji||"📖"} ${esc(book.title)}</h1>
      <p class="author">${esc(book.author)} 著 · 共 ${book.chapters.length} 章</p>
      <p>${esc(book.intro)}</p>
    </section>
    <h2 class="section-title">章节目录</h2>
    <nav class="chapter-list">
      ${book.chapters.map((c,i)=>`
        <a href="#/read/${book.id}/${i}"><span>${esc(c.title)}</span><span class="words">${c.content.replace(/\s/g,"").length} 字</span></a>`).join("")}
    </nav>`;
}

function renderReader(id, idx){
  const book = BOOKS.find(b=>b.id===id);
  if(!book || !book.chapters[idx]) return renderHome();
  const ch = book.chapters[idx];
  document.title = ch.title + " · " + book.title;
  const prev = idx>0 ? `#/read/${id}/${idx-1}` : null;
  const next = idx<book.chapters.length-1 ? `#/read/${id}/${idx+1}` : null;
  app.innerHTML = `
    <a class="back-link" href="#/book/${id}">← 返回目录</a>
    <div class="reader-toolbar">
      <button onclick="changeFont(-1)">A-</button>
      <button onclick="changeFont(1)">A+</button>
      <button onclick="toggleTheme()">🌙 夜间模式</button>
    </div>
    <article class="reader">
      <h1>${esc(ch.title)}</h1>
      <div class="content" id="readerContent" style="font-size:${fontSize}px">
        ${ch.content.split(/\n\s*\n/).map(p=>`<p>${esc(p.trim())}</p>`).join("")}
      </div>
    </article>
    <nav class="reader-nav">
      <a href="${prev||"#"}" class="${prev?"":"disabled"}">← 上一章</a>
      <a href="#/book/${id}">目录</a>
      <a href="${next||"#"}" class="${next?"":"disabled"}">下一章 →</a>
    </nav>`;
  window.scrollTo(0,0);
}

function changeFont(d){
  fontSize = Math.min(26, Math.max(14, fontSize + d));
  localStorage.setItem("readerFontSize", fontSize);
  const el = document.getElementById("readerContent");
  if(el) el.style.fontSize = fontSize + "px";
}

function toggleTheme(){
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}
document.getElementById("themeToggle").addEventListener("click", toggleTheme);
if(localStorage.getItem("theme")==="dark") document.body.classList.add("dark");

function route(){
  const parts = location.hash.replace(/^#\/?/,"").split("/");
  if(parts[0]==="book") renderBook(parts[1]);
  else if(parts[0]==="read") renderReader(parts[1], Number(parts[2]));
  else renderHome();
}
window.addEventListener("hashchange", route);
route();
