import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicMotion } from './animations.js';
import './style.css';

const shoe = 'https://feature.com/cdn/shop/products/New-Balance-1906D-Refined-Future---White-Black-M1906DB-12-23-22-Feature-VR-5-2.jpg?v=1672782569&width=1800';
const shoeDetail = 'https://feature.com/cdn/shop/products/New-Balance-1906D-Refined-Future---White-Black-M1906DB-12-23-22-Feature-VR-6-2.jpg?v=1672782574&width=1400';
const eclipse = 'https://feature.com/cdn/shop/files/1906D---Eclipse-M1906DI---11-27-23---Feature--VR.jpg?v=1701387049&width=1600';
const eclipseDetail = 'https://feature.com/cdn/shop/files/1906D---Eclipse-M1906DI---11-27-23---Feature--VR-5.jpg?v=1701387049&width=1400';
const whiteCrimson = 'https://feature.com/cdn/shop/files/1906--White-Turtledove-Crimson-M1906DE-12-15-23-Feature-KN.jpg?v=1703114441&width=1600';
const whiteCrimsonDetail = 'https://feature.com/cdn/shop/files/1906--White-Turtledove-Crimson-M1906DE-12-15-23-Feature-KN-4.jpg?v=1703114441&width=1400';
const galleryAssets = [
  { cls: 'g-large', pos: 'center', img: shoe },
  { cls: 'g-tall', pos: '55% 40%', img: eclipseDetail },
  { cls: 'g-small', pos: 'center 72%', img: whiteCrimsonDetail },
  { cls: 'g-wide', pos: '35% center', img: shoeDetail },
];
const colorwayAssets = [
  { code: 'M1906DB', swatch: '#dedbd1', image: shoe },
  { code: 'M1906DI', swatch: '#31373e', image: eclipse },
  { code: 'M1906DE', swatch: '#c6bda8', image: whiteCrimson },
];

const copy = {
  ru: {
    lang: 'ru', metaTitle: 'New Balance 1906D — архивная энергия', metaDescription: 'Редакционный взгляд на New Balance 1906D: деконструированный дизайн, беговое наследие и конструкция модели.',
    language: 'Язык', languageOptions: ['Русский', 'Английский', 'Китайский'], navLabel: 'Основная навигация', brandLine: '1906D / РЕДАКЦИЯ', menu: 'МЕНЮ', close: 'ЗАКРЫТЬ', nav: ['Модель', 'Конструкция', 'Технологии', 'Подборка', 'Галерея'], navCta: 'К МОДЕЛИ',
    heroTop: ['НАСЛЕДИЕ БЕГА · 2000-Е', 'АРХИВНАЯ ЭСТЕТИКА · ГОРОДСКАЯ СРЕДА'], heroEyebrow: 'НОВАЯ ФОРМА ЗНАКОМОГО ДВИЖЕНИЯ', heroDesc: ['Архивная энергия.', 'Городской характер.'], scroll: 'ЛИСТАЙТЕ, ЧТОБЫ ИССЛЕДОВАТЬ', heroAlt: 'Кроссовок New Balance 1906D, бело-чёрная расцветка', heroSide: 'ТЕХНИЧЕСКАЯ ЭСТЕТИКА', heroFoot: 'ДИЗАЙН КАК ДВИЖЕНИЕ',
    storyIndex: '01 / ИДЕЯ', storyTitle: ['СОЗДАНЫ', 'ДЛЯ ДВИЖЕНИЯ.', 'ЗАМЕЧЕНЫ', 'В ГОРОДЕ.'], storyBody: '1906D переосмысляет беговую эстетику начала двухтысячных. Знакомая техническая основа получает более смелый, деконструированный характер.', storyLink: 'РАССМОТРЕТЬ ДЕТАЛИ', storyImage: 'Многослойные панели и сетка кроссовка New Balance 1906D', storyImageLabel: 'СЛОЖНАЯ ФАКТУРА. ЧИСТАЯ ФУНКЦИЯ.', storyStamp: '1906D / НОВОЕ ПРОЧТЕНИЕ', storyFoot: 'АРХИВ В ДВИЖЕНИИ',
    detailKicker: 'РАЗБОР ФОРМЫ · 02', detailTitle: ['ДЕТАЛИ', 'НЕ СЛУЧАЙНЫ.'], detailIntro: 'Функциональные решения становятся визуальным языком. Наведите курсор или выберите точку на силуэте.', detailAlt: 'Боковой вид кроссовка New Balance 1906D', detailLabel: 'ДЕТАЛЬ', detailMove: 'СПРОЕКТИРОВАНО ДЛЯ ДВИЖЕНИЯ', points: [
      { title: 'Слои материала', text: 'Сетчатая основа и рваные накладки формируют выразительную многослойную поверхность.' },
      { title: 'Знак N', text: 'Контрастная боковая эмблема собирает силуэт и подчёркивает его беговое происхождение.' },
      { title: 'Амортизация', text: 'В конструкции модели используются амортизирующие вставки в пятке и подошва для смягчения ударной нагрузки.' },
    ],
    techTop: 'ИНЖЕНЕРИЯ В ОСНОВЕ · 03', techClaim: 'ПРОВЕРЕННАЯ КОНСТРУКЦИЯ / НЕ ДОГАДКА', techTitle: ['ИНЖЕНЕРИЯ,', 'КОТОРУЮ', 'ЧУВСТВУЕШЬ.'], techImage: 'Подошва и амортизирующий узел New Balance 1906D', techImageLabel: 'СИСТЕМА АМОРТИЗАЦИИ', techPoints: [
      ['01 / ПОД НОГОЙ', 'АМОРТИЗАЦИЯ ПЯТКИ', 'Амортизирующие вставки расположены в области пятки и помогают смягчать нагрузку при движении.', 'СМЯГЧЕНИЕ УДАРА'],
      ['02 / ОПОРА', 'АМОРТИЗИРУЮЩАЯ ПОДОШВА', 'Подошва помогает смягчать ударную нагрузку и сохранять комфорт при ходьбе.', 'АМОРТИЗАЦИЯ · СЦЕПЛЕНИЕ'],
      ['03 / СТАБИЛЬНОСТЬ', 'ОПОРА СВОДА', 'Элемент в средней части подошвы помогает поддерживать свод стопы.', 'ПОДДЕРЖКА СВОДА СТОПЫ'],
    ], techNote: 'Описание отражает конструкцию модели. Ощущения при носке индивидуальны.',
    horizontalLabel: 'ДВИЖЕНИЕ ПО КАДРАМ · 04', horizontalTitle: ['ПОВЕРНИ', 'ВНИМАНИЕ.'], horizontalDesktop: 'ПРОКРУТИТЕ ВНИЗ', horizontalMobile: 'ЛИСТАЙТЕ ВБОК', horizontalCards: [
      ['СИЛУЭТ', 'Скорость,', 'запечатлённая', 'в форме.', '1906D'], ['ФАКТУРА', 'Слои, которые', 'создают характер.', 'МАТЕРИАЛ / СЕТКА'], ['ДВИЖЕНИЕ', 'Каждый элемент', 'на своём месте.', 'КОНСТРУКЦИЯ · 1906D'],
    ], horizontalEnd: 'КОНЕЦ МАРШРУТА / 1906D', horizontalLink: 'ПЕРЕЙТИ К ГАЛЕРЕЕ',
    colorLabel: 'АРХИВНЫЙ ВЫБОР · 05', colorTitle: ['ОДИН СИЛУЭТ.', 'РАЗНЫЕ', 'ИНТОНАЦИИ.'], colorDesc: 'Модель 1906D выпускалась в нескольких цветовых решениях. Эта редакционная подборка показывает палитру и не отражает наличие в продаже.', colorNames: ['Белый / чёрный', 'Затмение', 'Белый / песочный / малиновый'], colorSelected: 'ВЫБРАНО', colorStage: 'ЦВЕТОВАЯ ПАЛИТРА',
    campaignLabel: 'НЕ ПРОСТО КРОССОВОК · 06', campaignTitle: ['ЭТО', 'ПОЗИЦИЯ'], campaignBody: 'Уверенный силуэт, который говорит до того, как ты сделал первый шаг.',
    galleryLabel: 'ВЗГЛЯД БЛИЖЕ · 07', galleryTitle: ['ФОРМА', 'В КАДРЕ.'], galleryDesc: 'Наблюдение за линиями, слоями и конструкцией модели.', galleryItems: [['Форма в движении', 'СИЛУЭТ'], ['Слои и фактура', 'МАТЕРИАЛЫ'], ['Технологичная опора', 'ПОДОШВА'], ['Детали, которые работают', 'КОНСТРУКЦИЯ']], galleryFoot: 'РЕДАКЦИОННАЯ ПОДБОРКА',
    finalLabel: 'ВАШ СЛЕДУЮЩИЙ ШАГ', finalTitle: ['НАЙДИ', 'СВОЙ'], finalBody: 'Изучите актуальные предложения у официальных продавцов New Balance в вашем регионе.', finalCta: 'ИССЛЕДОВАТЬ МОДЕЛЬ', finalStamp: ['БЕГИ', 'ПО-СВОЕМУ'], footerIntro: 'Независимый редакционный проект', footerLine: 'о дизайне и наследии модели 1906D.', footerLinks: ['Модель', 'Конструкция', 'Галерея'], footerLegal: 'NEW BALANCE — ТОВАРНЫЙ ЗНАК КОМПАНИИ NEW BALANCE ATHLETICS.', footerPhoto: 'ФОТО: FEATURE · ТРИ РАСЦВЕТКИ', copyright: '© 2026 · РЕДАКЦИОННЫЙ ПРОЕКТ',
  },
  en: {
    lang: 'en', metaTitle: 'New Balance 1906D — archive in motion', metaDescription: 'An editorial look at the New Balance 1906D: deconstructed design, running heritage, and construction details.',
    language: 'Language', languageOptions: ['Russian', 'English', 'Chinese'], navLabel: 'Main navigation', brandLine: '1906D / EDITORIAL', menu: 'MENU', close: 'CLOSE', nav: ['Model', 'Design', 'Technology', 'Selection', 'Gallery'], navCta: 'EXPLORE MODEL',
    heroTop: ['RUNNING HERITAGE · 2000S', 'ARCHIVE AESTHETIC · CITY PACE'], heroEyebrow: 'A NEW FORM OF A FAMILIAR MOTION', heroDesc: ['Archive energy.', 'Urban character.'], scroll: 'SCROLL TO EXPLORE', heroAlt: 'New Balance 1906D sneaker in white and black', heroSide: 'TECHNICAL AESTHETIC', heroFoot: 'DESIGN IN MOTION',
    storyIndex: '01 / THE IDEA', storyTitle: ['MADE', 'TO MOVE.', 'BUILT', 'TO BE SEEN.'], storyBody: 'The 1906D reimagines early-2000s running style. A familiar technical foundation takes on a bolder, deconstructed character.', storyLink: 'EXPLORE THE DETAILS', storyImage: 'Layered panels and mesh on the New Balance 1906D sneaker', storyImageLabel: 'COMPLEX TEXTURE. CLEAR FUNCTION.', storyStamp: '1906D / A NEW READING', storyFoot: 'ARCHIVE IN MOTION',
    detailKicker: 'FORM STUDY · 02', detailTitle: ['EVERY', 'DETAIL MATTERS.'], detailIntro: 'Functional elements become a visual language. Hover or select a point on the silhouette.', detailAlt: 'Side view of the New Balance 1906D sneaker', detailLabel: 'DETAIL', detailMove: 'ENGINEERED FOR MOTION', points: [
      { title: 'Layered materials', text: 'A mesh base and raw-cut overlays build a distinctive, layered surface.' },
      { title: 'N emblem', text: 'The contrasting side mark defines the silhouette and its running heritage.' },
      { title: 'Cushioning', text: 'The construction includes heel cushioning inserts and a shock-absorbing outsole.' },
    ],
    techTop: 'ENGINEERING AT THE CORE · 03', techClaim: 'CONSTRUCTION, NOT GUESSWORK', techTitle: ['ENGINEERED', 'TO BE', 'FELT.'], techImage: 'Outsole and cushioning unit of the New Balance 1906D', techImageLabel: 'CUSHIONING SYSTEM', techPoints: [
      ['01 / UNDERFOOT', 'HEEL CUSHIONING', 'Cushioning inserts sit in the heel to help soften impact during movement.', 'IMPACT ABSORPTION'],
      ['02 / SUPPORT', 'CUSHIONED OUTSOLE', 'The outsole helps soften impact and support everyday comfort.', 'CUSHIONING · TRACTION'],
      ['03 / STABILITY', 'ARCH SUPPORT', 'A midfoot element helps support the arch of the foot.', 'MIDFOOT SUPPORT'],
    ], techNote: 'This section describes the shoe construction. Wear experience varies by person.',
    horizontalLabel: 'MOTION IN FRAMES · 04', horizontalTitle: ['SHIFT', 'YOUR FOCUS.'], horizontalDesktop: 'SCROLL DOWN', horizontalMobile: 'SWIPE SIDEWAYS', horizontalCards: [
      ['SILHOUETTE', 'Speed,', 'captured', 'in form.', '1906D'], ['TEXTURE', 'Layers that', 'shape character.', 'MATERIAL / MESH'], ['MOTION', 'Every element', 'in its place.', 'CONSTRUCTION · 1906D'],
    ], horizontalEnd: 'END OF THE ROUTE / 1906D', horizontalLink: 'GO TO THE GALLERY',
    colorLabel: 'ARCHIVE SELECTION · 05', colorTitle: ['ONE SHAPE.', 'DIFFERENT', 'TONES.'], colorDesc: 'The 1906D has appeared in several colorways. This editorial selection explores the palette and does not indicate current availability.', colorNames: ['White / Black', 'Eclipse', 'White / Turtledove / Crimson'], colorSelected: 'SELECTED', colorStage: 'COLOR PALETTE',
    campaignLabel: 'MORE THAN A SNEAKER · 06', campaignTitle: ['MAKE', 'A STATEMENT'], campaignBody: 'A confident silhouette that speaks before the first step.',
    galleryLabel: 'A CLOSER LOOK · 07', galleryTitle: ['FORM', 'IN FRAME.'], galleryDesc: 'A study of the lines, layers, and construction of the model.', galleryItems: [['Form in motion', 'SILHOUETTE'], ['Layers and texture', 'MATERIALS'], ['Technical support', 'OUTSOLE'], ['Details at work', 'CONSTRUCTION']], galleryFoot: 'EDITORIAL SELECTION',
    finalLabel: 'YOUR NEXT MOVE', finalTitle: ['FIND', 'YOUR'], finalBody: 'Explore current New Balance offers in your region.', finalCta: 'EXPLORE THE MODEL', finalStamp: ['RUN', 'YOUR WAY'], footerIntro: 'An independent editorial project', footerLine: 'on the design and heritage of the 1906D.', footerLinks: ['Model', 'Construction', 'Gallery'], footerLegal: 'NEW BALANCE IS A TRADEMARK OF NEW BALANCE ATHLETICS.', footerPhoto: 'IMAGES: FEATURE · THREE COLORWAYS', copyright: '© 2026 · EDITORIAL PROJECT',
  },
  zh: {
    lang: 'zh-CN', metaTitle: 'New Balance 1906D — 档案灵感，持续前行', metaDescription: '探索 New Balance 1906D：解构设计、跑步传承与鞋款构造。',
    language: '语言', languageOptions: ['俄语', '英语', '中文'], navLabel: '主导航', brandLine: '1906D / 编辑专题', menu: '菜单', close: '关闭', nav: ['鞋款', '设计', '科技', '精选', '图库'], navCta: '探索鞋款',
    heroTop: ['跑步传承 · 千禧年代', '档案美学 · 都市节奏'], heroEyebrow: '熟悉动感，焕新表达', heroDesc: ['档案能量。', '都市个性。'], scroll: '向下探索', heroAlt: 'New Balance 1906D 白黑配色运动鞋', heroSide: '科技美学', heroFoot: '设计随动而生',
    storyIndex: '01 / 灵感', storyTitle: ['为运动', '而造。', '为瞩目', '而生。'], storyBody: '1906D 重新演绎千禧年代初期的跑鞋风格，在熟悉的功能基础上呈现更大胆、更具解构感的个性。', storyLink: '探索设计细节', storyImage: 'New Balance 1906D 的网布与层叠鞋面', storyImageLabel: '丰富纹理，纯粹功能。', storyStamp: '1906D / 焕新演绎', storyFoot: '档案灵感，持续前行',
    detailKicker: '造型解析 · 02', detailTitle: ['每一处', '都经过考量。'], detailIntro: '功能细节构成独特视觉语言。将鼠标移至鞋身标记，或点击查看。', detailAlt: 'New Balance 1906D 侧面', detailLabel: '细节', detailMove: '为运动而设计', points: [
      { title: '层叠材质', text: '透气网布与不规则裁切饰片，营造丰富的层次质感。' },
      { title: 'N 字标识', text: '醒目的侧面标识勾勒鞋身轮廓，呼应跑步基因。' },
      { title: '缓震结构', text: '鞋跟缓震嵌件与减震外底，共同构成鞋款支撑系统。' },
    ],
    techTop: '核心构造 · 03', techClaim: '精细构造，经得起推敲', techTitle: ['工程设计，', '由你', '感受。'], techImage: 'New Balance 1906D 外底与缓震结构', techImageLabel: '缓震系统', techPoints: [
      ['01 / 脚下缓震', '鞋跟缓震', '鞋跟区域设有缓震嵌件，帮助减轻运动中的冲击。', '缓冲冲击'],
      ['02 / 稳定支撑', '减震外底', '外底有助于缓和冲击，提升日常穿着舒适感。', '缓震 · 抓地'],
      ['03 / 足弓支撑', '中足支撑', '中足结构有助于支撑足弓。', '中足承托'],
    ], techNote: '此处介绍鞋款构造。实际穿着感受因人而异。',
    horizontalLabel: '逐帧感受动感 · 04', horizontalTitle: ['转移', '视线。'], horizontalDesktop: '向下滚动', horizontalMobile: '向侧边滑动', horizontalCards: [
      ['鞋身轮廓', '将速度', '凝于', '线条之中。', '1906D'], ['材质肌理', '层层叠搭，', '塑造个性。', '材质 / 网布'], ['动态构造', '每个细节', '各司其职。', '构造 · 1906D'],
    ], horizontalEnd: '旅程终点 / 1906D', horizontalLink: '前往图库',
    colorLabel: '配色精选 · 05', colorTitle: ['同一轮廓。', '多种', '表达。'], colorDesc: '1906D 曾推出多种配色。此处展示部分配色，不代表当前库存或在售情况。', colorNames: ['白色 / 黑色', '暮色蓝', '白色 / 沙色 / 绯红'], colorSelected: '当前选择', colorStage: '配色灵感',
    campaignLabel: '不止于运动鞋 · 06', campaignTitle: ['穿出', '鲜明态度'], campaignBody: '自信轮廓，让每一步都先声夺人。',
    galleryLabel: '近距离欣赏 · 07', galleryTitle: ['定格', '鞋身之美。'], galleryDesc: '细看鞋款线条、层次与构造。', galleryItems: [['动态轮廓', '鞋身'], ['层叠纹理', '材质'], ['稳定支撑', '外底'], ['功能细节', '构造']], galleryFoot: '编辑精选',
    finalLabel: '迈出下一步', finalTitle: ['寻找', '你的'], finalBody: '前往 New Balance 官方渠道，了解所在地区的最新产品信息。', finalCta: '探索鞋款', finalStamp: ['尽情', '奔跑'], footerIntro: '独立编辑项目', footerLine: '聚焦 1906D 的设计与传承。', footerLinks: ['鞋款', '构造', '图库'], footerLegal: 'NEW BALANCE 为 NEW BALANCE ATHLETICS 的商标。', footerPhoto: '图片来源：FEATURE · 三种配色', copyright: '© 2026 · 编辑项目',
  },
};

function App() {
  const root = useRef(null);
  const [language, setLanguage] = useState(() => {
    try { return ['ru', 'en', 'zh'].includes(localStorage.getItem('nb1906d-language')) ? localStorage.getItem('nb1906d-language') : 'ru'; }
    catch { return 'ru'; }
  });
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(0);
  const [hot, setHot] = useState(0);
  const [scroll, setScroll] = useState(0);
  const t = copy[language];
  const points = t.points;
  const gallery = galleryAssets.map((item, index) => ({ ...item, title: t.galleryItems[index][0], tag: t.galleryItems[index][1] }));
  const colorways = colorwayAssets.map((item, index) => ({ ...item, name: t.colorNames[index] }));
  useCinematicMotion(root);
  useEffect(() => {
    document.documentElement.lang = t.lang;
    document.title = t.metaTitle;
    const description = document.querySelector('meta[name="description"]');
    const socialTitle = document.querySelector('meta[property="og:title"]');
    const socialDescription = document.querySelector('meta[property="og:description"]');
    if (description) description.content = t.metaDescription;
    if (socialTitle) socialTitle.content = t.metaTitle;
    if (socialDescription) socialDescription.content = t.metaDescription;
    try { localStorage.setItem('nb1906d-language', language); } catch { /* Storage can be disabled. */ }
    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(refreshFrame);
  }, [language, t]);
  useEffect(() => {
    const fn = () => setScroll(window.scrollY > 28);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => {
    const cursor = root.current?.querySelector('.custom-cursor');
    const hero = root.current?.querySelector('.hero');
    const shoeImage = root.current?.querySelector('.hero-shoe img');
    if (!cursor || !hero || window.matchMedia('(pointer: coarse)').matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        frame = 0;
      });
      const bounds = hero.getBoundingClientRect();
      if (event.clientY >= bounds.top && event.clientY <= bounds.bottom && shoeImage) {
        const px = (event.clientX / window.innerWidth - .5) * 20;
        const py = (event.clientY / window.innerHeight - .5) * 16;
        shoeImage.style.setProperty('--mx', `${px}px`);
        shoeImage.style.setProperty('--my', `${py}px`);
      }
      cursor.classList.toggle('is-link', Boolean(event.target.closest('a,button')));
    };
    const leave = () => cursor.classList.remove('is-link');
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  const closeMenu = () => setMenu(false);
  const setSiteLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    setMenu(false);
  };

  return <div ref={root} className="site">
    <div className="scroll-progress" aria-hidden="true"/>
    <div className="custom-cursor" aria-hidden="true"/>
    <header className={`nav ${scroll || menu ? 'solid' : ''}`}>
      <a className="brand" href="#home" onClick={closeMenu}><span>NB</span><i>{t.brandLine}</i></a>
      <button className="menuBtn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? t.close : t.menu}><span>{menu ? t.close : t.menu}</span><b>{menu ? '×' : '☰'}</b></button>
      <nav className={menu ? 'links mobile' : 'links'} aria-label={t.navLabel}>
        {t.nav.map((label, index) => <a key={['#model','#design','#tech','#archive','#gallery'][index]} href={['#model','#design','#tech','#archive','#gallery'][index]} onClick={closeMenu}>{label}</a>)}
      </nav>
      <a className="navCta" href="#collection">{t.navCta} <span>↗</span></a>
      <div className="language-switch" role="group" aria-label={t.language}><span>{t.language}</span>
        {[['ru','RU'],['en','EN'],['zh','中文']].map(([code,label],index) => <button key={code} type="button" className={language===code?'selected':''} aria-label={t.languageOptions[index]} aria-pressed={language===code} onClick={() => setSiteLanguage(code)}>{label}</button>)}
      </div>
    </header>

    <main>
      <section className="hero" id="home" data-motion="home">
        <div className="hero-glow"/><div className="hero-grid"/>
        <div className="hero-topline"><span>{t.heroTop[0]}</span><span>{t.heroTop[1]}</span></div>
        <div className="heroCopy"><p className="eyebrow"><i/> {t.heroEyebrow}</p><h1><span>1906</span><em>D</em></h1><div className="hero-desc"><span className="orange-line"/><p>{t.heroDesc[0]}<br/>{t.heroDesc[1]}</p></div></div><a className="scroll-link" href="#model"><span>{t.scroll}</span><b>↓</b></a>
        <div className="hero-shoe" style={{'--mx':'0px','--my':'0px'}}><img src={shoe} alt={t.heroAlt} fetchPriority="high"/><span className="shoe-shadow"/></div>
        <div className="hero-side"><span>{t.heroSide}</span><b>01 — 07</b></div>
        <div className="hero-foot"><span>NEW BALANCE / 1906D</span><span>{t.heroFoot}</span><span>{t.copyright}</span></div>
      </section>

      <section className="manifesto" id="model">
        <div className="manifesto-kicker reveal"><span className="eyebrow">{t.nav[0].toLocaleUpperCase()} · 1906D</span><span>{t.storyIndex}</span></div>
        <div className="manifesto-main"><h2 className="reveal">{t.storyTitle[0]}<br/><span>{t.storyTitle[1]}</span><br/>{t.storyTitle[2]}<br/>{t.storyTitle[3]}</h2><div className="manifesto-copy reveal"><div className="vertical-mark">N / 1906</div><p>{t.storyBody}</p><a className="text-link" href="#design">{t.storyLink} <b>↘</b></a></div></div>
        <div className="manifesto-image reveal"><img src={shoeDetail} alt={t.storyImage} loading="lazy"/><span>{t.storyImageLabel}</span><b>{t.storyStamp}</b></div>
        <div className="manifesto-index"><span>{t.storyFoot}</span><span>02 — 07</span></div>
      </section>

      <section className="design" id="design">
        <div className="sectionHead reveal"><div><span className="eyebrow">{t.detailKicker}</span><h2>{t.detailTitle[0]}<br/><span>{t.detailTitle[1]}</span></h2></div><p>{t.detailIntro}</p></div>
        <div className="interactive-shoe"><div className="design-orbit orbit-a"/><div className="design-orbit orbit-b"/><img src={shoe} alt={t.detailAlt} loading="lazy"/>
          {points.map((point, i) => <button key={point.title} className={`hotspot h${i+1} ${hot === i ? 'selected' : ''}`} onMouseEnter={() => setHot(i)} onFocus={() => setHot(i)} onClick={() => setHot(i)} aria-label={`${t.detailLabel} ${String(i+1).padStart(2,'0')}: ${point.title}`}><span>{String(i+1).padStart(2,'0')}</span><i/></button>)}
          <div className="detail-pop"><span>{t.detailLabel} / {String(hot+1).padStart(2,'0')}</span><h3>{points[hot].title}</h3><p>{points[hot].text}</p></div><div className="dimension d1">1906D <i/></div><div className="dimension d2">{t.detailMove} <i/></div>
        </div>
        <div className="detail-rail">{points.map((p,i)=><button key={p.title} onClick={() => setHot(i)} className={hot===i?'on':''}><span>{String(i+1).padStart(2,'0')}</span><b>{p.title}</b><i>↗</i></button>)}</div>
      </section>

      <section className="tech" id="tech"><div className="tech-top"><span className="eyebrow">{t.techTop}</span><span>{t.techClaim}</span></div><h2 className="reveal">{t.techTitle[0]}<br/><em>{t.techTitle[1]}</em><br/>{t.techTitle[2]}</h2><div className="tech-body"><div className="tech-image reveal"><img src={shoeDetail} alt={t.techImage} loading="lazy"/><span>{t.techImageLabel}</span><b>1906 / D</b></div><div className="tech-list">
          {t.techPoints.map((point,index)=><article className="tech-item reveal" key={point[1]}><span>{point[0]}</span><h3>{point[1]}</h3><p>{point[2]}</p><b>{point[3]}</b></article>)}
        </div></div><div className="tech-note">{t.techNote}</div></section>

      <section className="horizontal" id="archive" aria-label={`${t.nav[3]} · New Balance 1906D`}>
        <div className="horizontal-intro"><span className="eyebrow">{t.horizontalLabel}</span><h2>{t.horizontalTitle[0]}<br/>{t.horizontalTitle[1]}</h2><span className="horizontal-hint"><span className="hint-desktop">{t.horizontalDesktop}</span><span className="hint-mobile">{t.horizontalMobile}</span><b>↓</b></span></div>
        <div className="horizontal-viewport"><div className="horizontal-track">
          <article className="horizontal-card horizontal-card-main"><img src={shoe} alt={t.heroAlt} loading="lazy"/><span>01 / {t.horizontalCards[0][0]}</span><h3>{t.horizontalCards[0][1]}<br/>{t.horizontalCards[0][2]}<br/>{t.horizontalCards[0][3]}</h3><b>{t.horizontalCards[0][4]}</b></article>
          <article className="horizontal-card horizontal-card-detail"><img src={eclipseDetail} alt={t.galleryItems[1][0]} loading="lazy"/><span>02 / {t.horizontalCards[1][0]}</span><h3>{t.horizontalCards[1][1]}<br/>{t.horizontalCards[1][2]}</h3><b>{t.horizontalCards[1][3]}</b></article>
          <article className="horizontal-card horizontal-card-motion"><div className="horizontal-orbit"/><img src={whiteCrimsonDetail} alt={t.techImage} loading="lazy"/><span>03 / {t.horizontalCards[2][0]}</span><h3>{t.horizontalCards[2][1]}<br/>{t.horizontalCards[2][2]}</h3><b>{t.horizontalCards[2][3]}</b></article>
          <div className="horizontal-end"><span>{t.horizontalEnd}</span><a href="#gallery">{t.horizontalLink} ↗</a></div>
        </div></div>
      </section>

      <section className="colorway" id="collection"><div className="colorway-left"><span className="eyebrow">{t.colorLabel}</span><h2>{t.colorTitle[0]}<br/><span>{t.colorTitle[1]}<br/>{t.colorTitle[2]}</span></h2><p>{t.colorDesc}</p><div className="swatches" role="tablist" aria-label={t.colorStage}>
          {colorways.map((item,i)=><button key={item.code} role="tab" aria-selected={active===i} className={active===i?'chosen':''} onClick={() => setActive(i)}><i style={{'--swatch':item.swatch}}/><span>{item.name}</span><small>{item.code}</small></button>)}
        </div><span className="colorway-caption">{t.colorSelected} / {colorways[active].name.toLocaleUpperCase(t.lang)}</span></div><div className={`colorway-stage shade-${active}`}><div className="stage-halo"/><img key={active} src={colorways[active].image} alt={`${t.heroAlt} — ${colorways[active].name}`} loading="lazy"/><span className="stage-code">1906D / 0{active+1}</span><span className="stage-note">{t.colorStage}</span><span className="stage-ring"/></div></section>

      <section className="campaign"><div className="campaign-image"><img src={shoe} alt={t.heroAlt} loading="lazy"/><div className="campaign-glow"/></div><div className="campaign-copy"><span className="eyebrow">{t.campaignLabel}</span><span className="campaign-giant" aria-hidden="true">1906D</span><h2>{t.campaignTitle[0]}<br/>{t.campaignTitle[1]}<span>.</span></h2><div className="campaign-bottom"><p>{t.campaignBody}</p><span>NEW BALANCE / 1906D</span></div></div><span className="campaign-mark">N</span></section>

      <section className="gallery" id="gallery"><div className="sectionHead gallery-head reveal"><div><span className="eyebrow">{t.galleryLabel}</span><h2>{t.galleryTitle[0]}<br/>{t.galleryTitle[1]}</h2></div><p>{t.galleryDesc}</p></div><div className="gallery-grid">{gallery.map((item,i)=><article className={`gallery-tile ${item.cls} reveal`} key={item.title}><img src={item.img} alt={`${t.heroAlt} — ${item.tag.toLocaleLowerCase(t.lang)}`} loading="lazy" style={{objectPosition:item.pos}}/><div className="tile-shade"/><span className="tile-tag">{item.tag} / 0{i+1}</span><h3>{item.title}</h3><b>↗</b></article>)}</div><div className="gallery-foot"><span>1906D / {t.storyStamp.split('/')[1].trim()}</span><span>{t.galleryFoot}</span></div></section>

      <section className="final"><div className="final-top"><span className="eyebrow">{t.finalLabel}</span><span>NEW BALANCE / 1906D</span></div><h2>{t.finalTitle[0]}<br/>{t.finalTitle[1]} <em>1906D.</em></h2><p>{t.finalBody}</p><a className="final-button" href="https://www.newbalance.com/1906/" target="_blank" rel="noreferrer">{t.finalCta} <span>↗</span></a><span className="final-stamp">{t.finalStamp[0]}<br/>{t.finalStamp[1]}</span></section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><span>NB</span><i>{t.brandLine}</i></a><p>{t.footerIntro}<br/>{t.footerLine}</p><div className="footer-links">{t.footerLinks.map((label,index)=><a key={label} href={['#model','#tech','#gallery'][index]}>{label}</a>)}</div><small>{t.footerLegal}<br/>{t.footerPhoto}</small><span className="copyright">{t.copyright}</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
