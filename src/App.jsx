import './App.css'

const projects = [
  { n: '01', type: 'DOCUMENTARY · 2025', title: '候鸟的方向', desc: '在迁徙的途中，记录一片湿地与它的守望者。', image: 'photo-1472396961693-142e6e269027', size: 'wide' },
  { n: '02', type: 'BRAND FILM · 2025', title: '把日常，酿成故事', desc: '大广赛国家级二等奖｜从洞察到影像表达。', image: 'photo-1516594798947-e65505dbb29d', size: '' },
  { n: '03', type: 'CULTURE · 2024', title: '海风经过的地方', desc: '一组关于海边生活与地方记忆的影像笔记。', image: 'photo-1500375592092-40eb2168fd21', size: '' },
]

const skills = [
  ['01', '影像叙事', '从选题、采访到剪辑，让信息拥有情绪与节奏。'],
  ['02', '内容策划', '把观察转化为清晰的创意概念与传播表达。'],
  ['03', '现场采编', '具备采访、拍摄与现场沟通的完整实践经验。'],
  ['04', '融媒表达', '理解不同平台的观看语境，适配内容与形式。'],
]

function App() {
  return <main>
    <section className="hero" id="home">
      <div className="hero-video" />
      <div className="hero-shade" />
      <header className="nav"><a className="brand" href="#home">YT<span>／</span>STUDIO</a><nav><a href="#about">关于</a><a href="#works">作品</a><a href="#strengths">能力</a></nav><a className="nav-contact" href="#contact">联系我 <span>↗</span></a></header>
      <div className="hero-copy"><p className="eyebrow">STORIES IN MOTION　/　PORTFOLIO 2025—26</p><h1>让故事<br /><em>有迹可循。</em></h1><p className="hero-sub">张语恬　｜　新闻学 · 影像创作者</p><a className="round-link" href="#works">探索作品 <span>↓</span></a></div>
      <div className="hero-side">江苏海洋大学　·　中国 <span>34°35′N　119°10′E</span></div><div className="hero-index">01 — 05</div>
    </section>
    <section className="about section-wrap" id="about"><div className="section-kicker"><span>01 / ABOUT</span><span>从观察开始，抵达共情。</span></div><div className="about-grid"><div className="portrait"><img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85" alt="晨光中的海岸风景"/><span className="portrait-tag">FIELD NOTES　·　连云港</span></div><div className="about-copy"><p className="small-label">你好，我是语恬。</p><h2>在新闻与影像之间，<br /><em>寻找真实的温度。</em></h2><p className="body-copy">江苏海洋大学新闻学专业大三学生。喜欢走进现场、认真倾听，再把那些容易被忽略的细节，变成有温度的内容。关注纪录影像、人物故事与地方文化，正在寻找视频剪辑 / 内容运营相关实习机会。</p><div className="facts"><div><b>新闻学</b><span>本科在读 · 2027届</span></div><div><b>全流程</b><span>策划 / 采访 / 拍摄 / 剪辑</span></div><div><b>工作方向</b><span>视频剪辑 · 内容运营</span></div></div><a className="text-link" href="mailto:hello@yourmail.com">与我聊聊 ↗</a></div></div></section>
    <section className="works section-wrap" id="works"><div className="section-kicker"><span>02 / SELECTED WORKS</span><span>影像是另一种抵达。</span></div><div className="works-title"><h2>精选作品<span>（03）</span></h2><p>从真实出发，去往故事发生的地方。</p></div><div className="project-grid">{projects.map((p) => <article className={`project ${p.size}`} key={p.n}><div className="project-image"><img src={`https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=1400&q=85`} alt={p.title}/><span className="project-number">{p.n}</span><span className="project-arrow">↗</span></div><div className="project-meta"><span>{p.type}</span><span>影像作品　·　个人 / 团队</span></div><h3>{p.title}</h3><p>{p.desc}</p></article>)}</div></section>
    <section className="strengths section-wrap" id="strengths"><div className="section-kicker"><span>03 / WHAT I DO</span><span>把好奇心变成方法。</span></div><div className="strength-head"><h2>我的工作方式</h2><p>既关注故事本身，也在意它如何被看见。</p></div><div className="skill-grid">{skills.map(([n, title, desc]) => <article className="skill" key={n}><span>{n}　/　CAPABILITY</span><h3>{title}</h3><p>{desc}</p><b>↗</b></article>)}</div><div className="quote">“好的内容，始于认真看见。”<span>— 语恬的创作笔记</span></div></section>
    <footer className="contact" id="contact"><div className="contact-top"><span>04 / KEEP IN TOUCH</span><span>AVAILABLE FOR INTERNSHIP　·　2026</span></div><p>一个故事，<br/>可以从一次<span>对话</span>开始。</p><a className="contact-link" href="mailto:hello@yourmail.com">给我写信 <b>↗</b></a><div className="footer-bottom"><a className="brand" href="#home">YT<span>／</span>STUDIO</a><span>张语恬　·　新闻学在读</span><a href="#home">回到顶部 ↑</a><span>© 2025—26</span></div></footer>
  </main>
}

export default App
