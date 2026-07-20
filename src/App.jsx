import {useState} from 'react'
import './App.css'

//data
const works = [
  { 
    title_ja: "美容ブランドLP AURÉLIA",
    title_en: "Beauty brand LP AURÉLIA",
    text_ja: "企画から公開まで一気通貫のLP、下層8ページ",
    text_en: "A landing page from planning to launch, with 8 sub-pages",
    url: "https://sleepycat12341013.github.io/aurelia-lp/", 
    type_ja: "ポートフォリオ",
    type_en: "portfolio",
    tags: ["HTML", "CSS", "JavaScript"], 
    img: "/aurelia.png"
  },
  { 
    title_ja: "中古車販売LP オートガレージ",
    title_en: "Used car dealership LP",
    text_ja: "業種特化のLPデザイン",
    text_en: "Industry-specific landing page design",
    url: "https://sleepycat12341013.github.io/used-car-lp/", 
    type_ja: "ポートフォリオ",
    type_en: "portfolio",
    tags: ["HTML", "CSS", "JavaScript"], 
    img: "/used-car.png"
  },
  { 
    title_ja: "セキュリティチェッカー",
    title_en: "Security Checker",
    text_ja: "公開前サイトの安全点検ツール",
    text_en: "A pre-launch security check tool for websites",
    url: "https://sleepycat12341013.github.io/site-security-check/", 
    type_ja: "ポートフォリオ",
    type_en: "portfolio",
    tags: ["JavaScript", "Security"], 
    img: "/security.png"
  },
  { 
    title_ja: "LIFF顧客管理デモ",
    title_en: "LIFF Customer Management Demo",
    text_ja: "LINE公式アカウント上のポイントカード×CRM。実運用システムのサンプル版",
    text_en: "A point card × CRM on the LINE official account. A sample of a system in real operation",
    url: "https://line-bot-portfolio.onrender.com/detail?demo=1", 
    type_ja: "実務",
    type_en: "work",
    tags: ["LINE LIFF", "Node.js", "PostgreSQL"], 
    img: "/liff.png" 
  },
  { 
    title_ja: "お天気アプリ",
    title_en: "Weather App",
    text_ja: "現在地の天気でアニメーションが変わるReactアプリ",
    text_en: "A React app whose animation changes with your local weather",
    url: "https://weather-mauve-zeta-10.vercel.app/", 
    type_ja: "趣味",
    type_en: "hobby", 
    tags: ["React", "Vite", "Weather API"],
    img: "/weather.png"
  },
  { 
    title_ja: "旧ポートフォリオサイト",
    title_en: "Previous Portfolio Site",
    text_ja: "以前のポートフォリオサイト",
    text_en: "My previous portfolio website",
    url: "https://my-portfolio-mu-ten-45.vercel.app/", 
    type_ja: "ポートフォリオ",
    type_en: "portfolio",
    tags: ["Next.js","Vercel"], 
    img: "/oldfolio.png"
  }
]
const t = {
  en: {
    subtitle: "Web Developer — from design to secure deployment",
    heroLead: "Looking to build with people who keep pushing their craft",
    all: "All",
    work: "Work",
    portfolio: "Portfolio",
    hobby: "Hobby",
    viewSite: "View site",
    rights: "© 2026 cmalu_ractu — All rights reserved.",
    light: "Light", darkMode: "Dark"
  },
  ja: {
    subtitle: "Web Developer — 設計から安全な運用まで",
    heroLead: "技術で挑戦し続ける人と、一緒にものづくりがしたい",
    all: "全部",
    work: "実務",
    portfolio: "ポートフォリオ",
    hobby: "趣味",
    viewSite: "サイトを見る",
    rights: "© 2026 cmalu_ractu — All rights reserved.",
    light: "ライトモード", darkMode: "ダークモード"
  }
}
const typeLabel = {
  en: { work: "Work", portfolio: "Portfolio", hobby: "Hobby" },
  ja: { work: "実務", portfolio: "ポートフォリオ", hobby: "趣味" }

}




// parts
function Card(props) {
  return (
    <div className="card">
      <div className="card-head">
      <h2>{props.title}</h2>
      <span className="badge">[{props.type}]</span>
      </div>
      <img src ={props.img} alt={props.title} className="card-img"/>
      <p>{props.text}</p>
      <div className="tags">
        {props.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <a href = {props.url} target = "_blank" rel="noopener" className="card-link">
         {props.viewSite} <span className="arrow">→</span>
      </a>
    </div>
  )
}

//main
function App() {

  const [selectedType, setSelectedType] = useState("all")
  const [dark, setDark] = useState(true)
   const [lang, setLang] = useState("en")
  const countType = (type) =>
    type === "all" ? works.length : works.filter ((w) => w.type ===type).length

  return (
    <div className={dark ? "app dark" : "app light"}>
      <header className="site-header">
        <div className="logo-area">
          <h1>cmalu_ractu.portfolio()</h1>
      
           <p className="subtitle">{t[lang].subtitle}</p>
        </div>
          <div className="theme-switch">
            <span className={dark ? "mode-label active" : "mode-label"}>
              {t[lang].light}
              </span>

             <button className={dark ? "toggle on" : "toggle"} 
             onClick={() => setDark(!dark)} aria-label="テーマ切替">
             </button>

            <span className={!dark ? "mode-label active" : "mode-label"}>
              {t[lang].darkMode}
              </span>
</div>

        {/* EN-JP mode switch button */}
        <div className="lang-switch">
          <button className={lang === "en" ? "lang-btn active" : "lang-btn"} onClick={() => setLang("en")}>English</button>
          <span className="lang-sep">/</span>
          <button className={lang === "ja" ? "lang-btn active" : "lang-btn"} onClick={() => setLang("ja")}>Japanese</button>
        </div>



      </header>
      
    
      {/* subtitle　*/}
      <section className="hero">
      <p className="hero-label">// about.services</p>
      <h2>{t[lang].heroLead}</h2>
      </section>

    <div className="filter-tabs">
      <button className={selectedType === "all" ? "tab active" : "tab"} 
      onClick={() => setSelectedType("all")}>{t[lang].all} ({countType("all")})
      </button>

      <button className={selectedType === "work" ? "tab active" : "tab"} 
      onClick={() => setSelectedType("work")}>{t[lang].work} ({countType("work")})
      </button>

      <button className={selectedType === "portfolio" ? "tab active" : "tab"} 
      onClick={() => setSelectedType("portfolio")}>{t[lang].portfolio}({countType("portfolio")})
      </button>

      <button className={selectedType === "hobby" ? "tab active" : "tab"} 
      onClick={() => setSelectedType("hobby")}>{t[lang].hobby}({countType("hobby")})
      </button>

    </div>
      <div className="cards">
      {works
      .filter((work) => selectedType ==="all" || selectedType === work.type_en)
      .map((work) => (
        <
          Card key={work.title_en} 
          title={lang === "en" ? work.title_en : work.title_ja} 
          text={lang === "en" ? work.text_en : work.text_ja} 
          url={work.url}
          tags={work.tags}
          img={work.img}
          viewSite={t[lang].viewSite} 
          type={lang === "en" ? work.type_en : work.type_ja}
         />
      ))}
      </div>
            <footer className="site-footer">
        
        <a href="https://x.com/lo_cmalu_ractu" 
        target="_blank" rel="noopener" 
        className="social-link" aria-label="X (Twitter)">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M18.9 1.2h3.7l-8 9.1L24 22.8h-7.4l-5.8
            -7.5-6.6 7.5H.5l8.5-9.7L0 1.2h7.6l5.2 6.9 6.1-6.9Zm
            -1.3 19.4h2L6.5 3.3H4.4L17.6 20.6Z"/>
          </svg>
        </a>
        <p>© 2026 cmalu_ractu — All rights reserved.</p>
      </footer>

    </div>
    
  )
}

export default App