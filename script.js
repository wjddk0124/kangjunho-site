const loadOhneuleunFont = () => {
  const config = {
    kitId: "ohs0rqt",
    scriptTimeout: 3000,
    async: true,
  };
  const root = document.documentElement;
  const timeout = window.setTimeout(() => {
    root.className = root.className.replace(/\bwf-loading\b/g, "") + " wf-inactive";
  }, config.scriptTimeout);
  const kitScript = document.createElement("script");
  const firstScript = document.getElementsByTagName("script")[0];
  let loaded = false;

  root.className += " wf-loading";
  kitScript.src = `https://use.typekit.net/${config.kitId}.js`;
  kitScript.async = config.async;
  kitScript.onload = kitScript.onreadystatechange = function () {
    const readyState = this.readyState;
    if (loaded || (readyState && readyState !== "complete" && readyState !== "loaded")) {
      return;
    }
    loaded = true;
    window.clearTimeout(timeout);
    try {
      window.Typekit.load(config);
    } catch (error) {
      root.className = root.className.replace(/\bwf-loading\b/g, "") + " wf-inactive";
    }
  };
  firstScript.parentNode.insertBefore(kitScript, firstScript);
};

loadOhneuleunFont();

const pageFolders = new Set([
  "message",
  "candidate",
  "media",
  "pledge01",
  "pledge02",
  "pledge03",
  "pledge04",
  "pledge05",
  "pledge06",
  "pledge07",
  "pledge08",
  "pledge09",
]);

const getPathPrefix = () => {
  const parts = window.location.pathname.replace(/\/$/, "").split("/").filter(Boolean);
  const current = parts.at(-1) || "";
  const parent = parts.at(-2) || "";
  const isSubPage = pageFolders.has(current) || (current === "index.html" && pageFolders.has(parent));

  return isSubPage ? "../" : "./";
};

const pathPrefix = getPathPrefix();

const renderCommonLayout = () => {
  const headerTemplate = `
    <header class="site-header" data-header>
      <div class="header-inner">
        <a class="brand" href="${pathPrefix}index.html" aria-label="메인 페이지로 이동">
          <img src="${pathPrefix}assets/images/logo.svg" alt="333 강준호" />
        </a>
        <nav class="desktop-nav" aria-label="주요 메뉴">
          <a href="${pathPrefix}index.html">HOME</a>
          <a href="${pathPrefix}message/index.html">서울대다운 변화</a>
          <div class="nav-item">
            <button class="nav-trigger" type="button">9대 공약</button>
            <div class="dropdown wide">
              <a href="${pathPrefix}pledge01/index.html">AI 시대, 사람을 키우는 교육</a>
              <a href="${pathPrefix}pledge02/index.html">긴 호흡의 도전적 연구환경</a>
              <a href="${pathPrefix}pledge03/index.html">탁월함을 뒷받침하는 처우 복지</a>
              <a href="${pathPrefix}pledge04/index.html">자율성을 키우는 재정전략</a>
              <a href="${pathPrefix}pledge05/index.html">수요자 중심의 AX혁신행정</a>
              <a href="${pathPrefix}pledge06/index.html">자율과 협력의 거버넌스</a>
              <a href="${pathPrefix}pledge07/index.html">특성화로 연결된 멀티캠퍼스</a>
              <a href="${pathPrefix}pledge08/index.html">사회문제 해결을 선도하는 공공 리더십</a>
              <a href="${pathPrefix}pledge09/index.html">세계와 공명하는 네트워크</a>
            </div>
          </div>
          <div class="nav-item">
            <button class="nav-trigger" type="button">강준호는</button>
            <div class="dropdown compact">
              <a href="${pathPrefix}candidate/index.html">걸어온 길</a>
              <a href="${pathPrefix}media/index.html">미디어룸</a>
            </div>
          </div>
          <a href="https://강준호.kr">333 약속</a>
        </nav>
        <button class="menu-button" type="button" aria-label="메뉴 열기" aria-expanded="false" data-menu-button>
          <span></span><span></span><span></span>
        </button>
      </div>
      <nav class="mobile-nav" aria-label="모바일 메뉴" data-mobile-nav>
        <a href="${pathPrefix}index.html">HOME</a>
        <a href="${pathPrefix}message/index.html">서울대다운 변화</a>
        <div class="mobile-nav-group">
          <button class="nav-trigger" type="button">9대 공약</button>
          <div class="mobile-subnav">
            <a href="${pathPrefix}pledge01/index.html">AI 시대, 사람을 키우는 교육</a>
            <a href="${pathPrefix}pledge02/index.html">긴 호흡의 도전적 연구환경</a>
            <a href="${pathPrefix}pledge03/index.html">탁월함을 뒷받침하는 처우 복지</a>
            <a href="${pathPrefix}pledge04/index.html">자율성을 키우는 재정전략</a>
            <a href="${pathPrefix}pledge05/index.html">수요자 중심의 AX혁신행정</a>
            <a href="${pathPrefix}pledge06/index.html">자율과 협력의 거버넌스</a>
            <a href="${pathPrefix}pledge07/index.html">특성화로 연결된 멀티캠퍼스</a>
            <a href="${pathPrefix}pledge08/index.html">사회문제 해결을 선도하는 공공 리더십</a>
            <a href="${pathPrefix}pledge09/index.html">세계와 공명하는 네트워크</a>
          </div>
        </div>
        <div class="mobile-nav-group">
          <button class="nav-trigger" type="button">강준호는</button>
          <div class="mobile-subnav">
            <a href="${pathPrefix}candidate/index.html">걸어온 길</a>
            <a href="${pathPrefix}media/index.html">미디어룸</a>
          </div>
        </div>
        <a href="https://강준호.kr">333 약속</a>
      </nav>
    </header>
  `;

  const footerTemplate = `
    <footer class="site-footer">
      <p>© 2026 Joon-ho Kang ALL RIGHTS RESERVED</p>
      <p>SEOUL NATIONAL UNIVERSITY</p>
    </footer>
  `;

  document.querySelectorAll("[data-common-header]").forEach((target) => {
    target.outerHTML = headerTemplate;
  });

  document.querySelectorAll("[data-common-footer]").forEach((target) => {
    target.outerHTML = footerTemplate;
  });
};

renderCommonLayout();

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const hero = document.querySelector(".hero");
const scrollCue = document.querySelector(".scroll-cue");
const reveals = document.querySelectorAll(".reveal");

const setHeaderState = () => {
  if (!header) {
    return;
  }

  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

const setScrollCueState = () => {
  if (!hero || !scrollCue) {
    return;
  }

  const heroRect = hero.getBoundingClientRect();
  const isBeforeHeroEnd = heroRect.bottom >= 0;
  const isAfterHeroStart = heroRect.top < window.innerHeight;

  scrollCue.classList.toggle("is-hidden", !(isAfterHeroStart && isBeforeHeroEnd));
};

setHeaderState();
setScrollCueState();
window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("scroll", setScrollCueState, { passive: true });
window.addEventListener("resize", setScrollCueState);

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobileNav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll('a[href*="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const url = new URL(link.href, window.location.href);

    if (url.pathname !== window.location.pathname || !url.hash) {
      return;
    }

    const target = document.querySelector(url.hash);

    if (!target) {
      return;
    }

    event.preventDefault();
    header?.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", url.hash);
  });
});

document.querySelectorAll(".pledge-row").forEach((row) => {
  const carousel = row.querySelector("[data-carousel]");
  const prevButton = row.querySelector("[data-carousel-prev]");
  const nextButton = row.querySelector("[data-carousel-next]");
  const progressBar = row.querySelector("[data-carousel-progress]");

  if (!carousel || !prevButton || !nextButton || !progressBar) return;

  let dragStartX = 0;
  let dragStartScrollLeft = 0;
  let dragged = false;

  const updateRowControls = () => {
    const supportsRowScroll = window.matchMedia("(min-width: 768px)").matches;
    const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    const hasOverflow = supportsRowScroll && maxScroll > 2;
    const progress = maxScroll > 0 ? carousel.scrollLeft / maxScroll : 0;
    const visibleRatio = carousel.scrollWidth > 0 ? Math.min(1, carousel.clientWidth / carousel.scrollWidth) : 1;

    row.classList.toggle("has-overflow", hasOverflow);
    const section = row.closest(".pledge-section");
    section?.classList.toggle(
      "has-row-overflow",
      Boolean(section.querySelector(".pledge-row.has-overflow"))
    );
    progressBar.style.width = `${visibleRatio * 100}%`;
    progressBar.style.left = `${Math.min(1, Math.max(0, progress)) * (1 - visibleRatio) * 100}%`;
    prevButton.disabled = !hasOverflow || carousel.scrollLeft <= 2;
    nextButton.disabled = !hasOverflow || carousel.scrollLeft >= maxScroll - 2;
  };

  const scrollByCard = (direction) => {
    carousel.scrollBy({ left: direction * 324, behavior: "smooth" });
  };

  prevButton.addEventListener("click", () => scrollByCard(-1));
  nextButton.addEventListener("click", () => scrollByCard(1));
  carousel.addEventListener("scroll", updateRowControls, { passive: true });
  window.addEventListener("resize", updateRowControls);
  window.addEventListener("load", updateRowControls);

  carousel.addEventListener("pointerdown", (event) => {
    if (!row.classList.contains("has-overflow")) return;
    dragStartX = event.clientX;
    dragStartScrollLeft = carousel.scrollLeft;
    dragged = false;
    carousel.classList.add("is-dragging");
    carousel.setPointerCapture(event.pointerId);
  });

  carousel.addEventListener("pointermove", (event) => {
    if (!carousel.classList.contains("is-dragging")) return;
    const distance = event.clientX - dragStartX;
    dragged = dragged || Math.abs(distance) > 5;
    carousel.scrollLeft = dragStartScrollLeft - distance;
  });

  const endDrag = (event) => {
    if (!carousel.classList.contains("is-dragging")) return;
    carousel.classList.remove("is-dragging");
    if (carousel.hasPointerCapture(event.pointerId)) carousel.releasePointerCapture(event.pointerId);
  };

  carousel.addEventListener("pointerup", endDrag);
  carousel.addEventListener("pointercancel", endDrag);
  carousel.addEventListener("click", (event) => {
    if (!dragged) return;
    event.preventDefault();
    event.stopPropagation();
    dragged = false;
  }, true);

  updateRowControls();
});

const mediaGrid = document.querySelector("[data-media-grid]");
const mediaToggle = document.querySelector("[data-media-toggle]");
const mediaActions = mediaToggle?.closest(".media-actions");
const hasMediaExtras = Boolean(mediaGrid?.querySelector("[data-media-extra]"));

if (mediaToggle) {
  mediaToggle.hidden = !hasMediaExtras;
}

if (mediaActions) {
  mediaActions.hidden = !hasMediaExtras;
}

mediaToggle?.addEventListener("click", () => {
  if (!mediaGrid) {
    return;
  }

  const isExpanded = mediaGrid.classList.toggle("is-expanded");
  mediaToggle.textContent = isExpanded ? "접기" : "더보기";
  mediaToggle.setAttribute("aria-expanded", String(isExpanded));

  if (!isExpanded) {
    document.querySelector(".featured-news-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

let articleItems = Array.from(document.querySelectorAll("[data-article-item]"));
const articleList = document.querySelector("[data-article-list]");
const articlePagination = document.querySelector("[data-article-pagination]");
const articlePageSize = 15;
const fallbackArticlesCsv = String.raw`data,source,title,url,tags
2001.11.9,매일경제,[기고] 월드컵 최대한 활용 국가 이미지 높이자,https://www.mk.co.kr/news/etc/11636667,#국가브랜드 #스포츠마케팅
,아로리,"자신의 길을 찾아가는 과정, 사범대학 체육교육과 강준호",https://snuarori.snu.ac.kr/campus-life/career-path?md=view&dataidx=491,#미래인재 #융합교육
2010.4.12,동아일보,[시론/강준호]스포츠강국보다 스포츠선진국으로,https://www.donga.com/news/Opinion/article/all/20100412/27505850/1,#공공가치 #대학리더십
2011.5.9,조선일보,"국내 대학교수 임용 7군데 떨어진 토종박사, 미국 대학 교수됐다",https://www.chosun.com/site/data/html_dir/2011/05/09/2011050900960.html,#인재양성
2010.6.28,매일경제,[테마진단] 월드컵에 담긴 네가지 코드,https://www.mk.co.kr/news/contributors/4734003,#국가브랜드 #스포츠마케팅
2011.6.27,경향신문,‘본말전도’ 교과부… 정규 체육수업은 사실상 파행 불구,https://www.khan.co.kr/article/201106272150175,#인재양성 #교육혁신
2011.7.12,매일경제,[기고] 평창의 꿈은 아직 이루어지지 않았다,https://www.mk.co.kr/news/contributors/4953273,#국가브랜드 #공공가치
2012.4.19,서울대사람들,겨레의 미래입니다. 서울대학교의 미래와 희망,https://www.snu.ac.kr/snunow/snu_story?md=v&bbsidx=108597,#대학혁신 #글로벌리더십
2012.8.14,동아일보,[특별 기고/강준호]메달이 아닌 스포츠 자체를 즐긴 첫 올림픽,https://www.donga.com/news/Opinion/article/all/20120814/48613747/1,#스포츠선진국 #공공가치
2013.2.20,동아일보,스포츠 정책-강준호 서울대 교수,https://www.donga.com/news/Politics/article/all/20130219/53129006/1,#스포츠선진국 #공공가치
2013.7.19,주간조선,서울대인은 이기적이고 나약?,https://weekly.chosun.com/news/articleView.html?idxno=5976,#인재양성 #대학리더십
2013.10.30,아시아엔,강준호 교수 “스포츠 분야도 국제사회 기여해야”,https://kor.theasian.asia/archives/91983,#글로벌리더십 #인재양성
2014.7.22,서울대학교총동창신문,"강준호 교수, 글로벌 스포츠 인재 양성 앞장 “스포츠 강국에서 스포츠 선진국으로”",https://www.snua.or.kr/magazine?md=v&seqidx=12542&utm_source=chatgpt.com,#글로벌리더십 #인재양성
2014.8.31,OSEN,"축구산업아카데미 5주차, ""스포츠 마케팅이란 스포츠 시장을 움직이게 하는 모든 행위""",https://www.osen.co.kr/article/G1109942891,#인재양성 #스포츠마케팅
2014.8.31,스포츠조선,"축구산업아카데미 ""스포츠 마케팅이란…""",https://www.sportschosun.com/football/2014-08-31/201409010100000580022775,#인재양성 #스포츠마케팅
2014.8.31,스포탈코리아,"축구 산업아카데미 ""스포츠 마케팅은 스포츠 시장 움직이는 모든 행위""",https://www.sportalkorea.com/news/articleView.html?idxno=2014083115515378,#인재양성 #스포츠마케팅
2015.1.20,연합뉴스,"서울대 국제스포츠행정가양성사업단, ANOC와 업무협약",https://www.yna.co.kr/view/AKR20150120093000007,#글로벌리더십 #국제협력
2015.1.21,조선일보,"서울대·ANOC(국가올림픽委 총연합회), 개도국 스포츠 발전 손잡아",https://www.chosun.com/site/data/html_dir/2015/01/21/2015012100036.html,#글로벌리더십 #국제협력
2015.10.6,삼성전자 뉴스룸,"[전문가 칼럼] 행복의 지름길은 있다, 생각보다 가까이!",https://news.samsung.com/kr/%EC%A0%84%EB%AC%B8%EA%B0%80-%EC%B9%BC%EB%9F%BC-%ED%96%89%EB%B3%B5%EC%9D%98-%EC%A7%80%EB%A6%84%EA%B8%B8%EC%9D%80-%EC%9E%88%EB%8B%A4-%EC%83%9D%EA%B0%81%EB%B3%B4%EB%8B%A4-%EA%B0%80%EA%B9%8C%EC%9D%B4,#공공가치 #사회적자본
2017.3.29,스포츠경향,서울대 GSM “국내스포츠 인재도 양성해요”,https://sports.khan.co.kr/article/201703291648013?pt=nv,#교육혁신 #인재양성
2017.3.29,스포츠경향,제3세계 ‘스포츠 엘리트 산실’로 우뚝선 서울대학교,https://sports.khan.co.kr/article/201703291647003?pt=nv,#글로벌리더십 #국제협력 #인재양성
2017.3.29,스포츠경향,서울대 강준호 교수 “스포츠외교는 나무 심어 키우는 심정으로”,https://sports.khan.co.kr/article/201703291648003,#글로벌리더십 #국제협력 #인재양성
2017.6.23,서울대뉴스,"함께 나누는 꿈, 더욱 확산되는 가치",https://www.snu.ac.kr/snunow/snu_story?md=v&bbsidx=124356,#글로벌리더십 #국제협력 #인재양성
2017.11.21,동아일보,"[에듀플러스]AI시대 스포츠,‘행복의 블루오션’",https://www.donga.com/news/article/all/20171120/87361814/1,#미래비전 #인재양성 #공공가치
2018.5.21,연합뉴스,"""평창올림픽 전후 북한 인식, 보수층이 더 많이 개선""",https://n.news.naver.com/mnews/article/001/0010097221?sid=102,#사회통합 #국가브랜드
2018.10.17,내외통신뉴스,"서울대, 11월 1일 ‘드림투게더 서울포럼 2018’ 개최",http://www.nwtnews.co.kr/news/articleView.html?idxno=33602,#미래비전 #공공가치 #교육혁신
2020.11.15,대학신문,내년부터 ‘샤’ 정문 아래를 사람들이 지나다닌다고요?,https://www.snunews.com/news/articleView.html?idxno=21685,#서울대정문 #사람중심
2020.11.29,대학신문,정문 앞 경전철 역은 ‘뚝딱뚝딱’ 공사 중,https://www.snunews.com/news/articleView.html?idxno=21810,#서울대정문 #사람중심
2021.1.27,중앙일보,도로 중앙서 아찔한 인증샷…서울대 정문 '샤' 앞 갈아엎는다,https://www.joongang.co.kr/article/23979411,#서울대정문 #사람중심
2021.4.11,대학신문,[인터랙티브] 관악캠 산기슭에도 경전철이 들어올까?,https://www.snunews.com/news/articleView.html?idxno=22126,#서울대정문 #사람중심
2021.5.1,서울대학교총동창신문,정문에서 본관 잔디광장까지 싹 바뀐다,https://www.snua.or.kr/magazine?md=v&seqidx=9991,#서울대정문 #사람중심
2021.10.19,신동아,“마음을 바꾸고 싶은가? 몸을 바꿔라!”,https://shindonga.donga.com/society/article/all/13/2834131/1,#자기주도성
2022.1.18,아시아엔,"[코로나시대, 대학 어디로①] 사유·성찰·실천으로 미래지향적 전인교육을",https://kor.theasian.asia/archives/306663,#전인교육 #자기주도성 #미래대학
2022.1.22,아시아엔,"[코로나시대, 대학 어디로②] 학생들의 실천적 역량 어떻게 키울지 고민을",https://kor.theasian.asia/archives/306667,#전인교육 #자기주도성 #실천적리더십
2022.1.25,아시아엔,"[코로나시대, 대학 어디로③] ‘지덕체’에서 ‘체덕지’로",https://kor.theasian.asia/archives/306673,#전인교육 #자기주도성 #미래대학
2022.1.26,아시아엔,"[코로나시대, 대학 어디로④] 에너지와 생기 넘치는 ‘몸‘ 교육",https://kor.theasian.asia/archives/306675,#전인교육 #자기주도성 #사유성찰실천
2022.1.29,아시아엔,"[코로나시대, 대학 어디로⑤] ‘가슴교육’···자기성찰·자연과의 공생 그리고",https://kor.theasian.asia/archives/306677,#공동체 #공생 #사회기여
2022.2.2,아시아엔,[코로나 시대 대학 어디로⑥] ‘머리’교육···’디지털 문해력’ 키워 고차원 사고 발휘토록,https://kor.theasian.asia/archives/306679,#사고력확장 #사람중심
2022.5.5,서울신문,[기고] 윤석열 정부에 기대하는 스포츠 정책/강준호 서울대 체육교육학과 교수,https://www.seoul.co.kr/news/newsView.php?id=20220505025008&wlog_tag3=naver,#기본권 #스포츠선진국
2022.5.15,대학신문,“급변하는 환경에서 교육의 본질을 고민하는 사범대가 돼야”,https://www.snunews.com/news/articleView.html?idxno=30652,#학습과학 #미래교육 #교원양성
2023.9.4,조선일보,"[단독] 서울대, 국내 첫 '학습과학연구소' 열어... ""맞춤형 교육 첫걸음""",https://www.chosun.com/national/education/2023/09/04/SS6KSXQZG5CBTLBDES5YIAKDUU/,#학습과학 #미래교육 #교원양성
2023.9.20,조선일보,"서울대 국내 첫 학습과학연구소 개소…""미래 교육 위한 원천지식 창출할 것""",https://www.chosun.com/national/national_general/2023/09/19/V37J7GKOLRF77OTRVN7NUSBTH4/,#학습과학 #미래교육 #교원양성
2023.11.17,베리타스알파,서울대 드림투게더마스터 10주년 기념 재학생-졸업생 라운드테이블 개최,https://www.veritas-a.com/news/articleView.html?idxno=481891,#글로벌교육 #국제협력 #리더양성
2023.11.23,브레인미디어,“뇌과학이 밝혀낸 새로운 인간관에 기반해 교육패러다임 바꿔야”,https://www.brainmedia.co.kr/MediaContent/MediaContentView.aspx?contIdx=23791,#학습과학 #미래교육
2023.12.25,조선일보,"""한국 골프 산업은 참여 시장이 99.7%… 프로 골프 발전 여지 무궁""",https://www.chosun.com/sports/golf/2023/12/24/QTCUFO24RJAFPHQQHGNVGNVVMY/,#스포츠경영
2024.3.22,뉴스프리존,교보교육재단-서울대 사범대 '참교사 양성을 위한 MOU' 체결,https://www.newsfreezone.co.kr/news/articleView.html?idxno=556526,#미래교육 #교원양성
2024.5.1,서울대사람들,아레테 실현을 위한 익숙함과의 결별,https://people.snu.ac.kr/77/3,#ARETE #서울대다움 #도전
2024.5.20,전자신문,"[에듀플러스]강준호 서울대 사범대 학장, IOC 올림피즘365 위원회 위원 임명",https://www.etnews.com/20240520000197,#공익적도전 #글로벌리더십 
2024.8.12,조선일보,"[기고] 잠재력의 최대치, '아레테' 경지에 오른 한국 양궁",https://www.chosun.com/opinion/contribution/2024/08/12/KFBCBXWV3FCXRJHYPKW2GOYXOM/,#ARETE #탁월함
2024.8.26,동아일보,[월요 초대석]“한국 스포츠 발전 최대 걸림돌은 체육계 내부의 정치화”,https://www.donga.com/news/Opinion/article/all/20240825/126678831/2,#행정시스템 #거버넌스
2025.4.2,서울대학교총동창신문,"“AI는 인간 자리 빼앗는 존재 아닌, 나는 누구인가 묻게 하는 존재”",https://www.snua.or.kr/magazine?md=v&seqidx=12128,#AI시대 #인간다움 #교육패러다임
2025.9.1,E동아,"서울대 국제스포츠행정가양성사업단, 국립한글박물관과 업무협약 체결",https://edu.donga.com/news/articleView.html?idxno=94401,#국제협력 #공공외교
2025.9.23,조선일보,"""20년 공부해 먹고사는 시대 끝나… 평생 배우는 학습 능력 키워줘야""",https://www.chosun.com/national/education/2025/09/23/GZBBW6DQ75EY5EJLY3XYN7OBPM/,#학습과학 #AI시대 #융합교육
2026.2.1,매일경제,미시간大 자랑스러운 동문에 강준호·김광진,https://www.mk.co.kr/news/society/11949398,#국제적신뢰
2026.3.12,동아일보,"“학습 원리 탐구하는 전공 신설… AI 시대, 교육 전략 바뀌어야”",https://www.donga.com/news/Society/article/all/20260312/133511482/2,#학습과학 #학습설계 #교육패러다임
2026.5.23,한겨레,스포츠는 “평화를 위한 징검다리다”,https://www.hani.co.kr/arti/sports/sports_general/868422.html,#국제협력 #사회통합`;
let activeArticlePage = 1;

const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const parseCsv = (csv) => {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let index = 0; index < csv.length; index += 1) {
    const char = csv[index];
    const nextChar = csv[index + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      value += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && nextChar === "\n") {
        index += 1;
      }
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }

  const headers = rows.shift()?.map((header) => header.replace(/^\uFEFF/, "").trim()) || [];

  return rows
    .filter((cells) => cells.some((cell) => cell.trim()))
    .map((cells) =>
      headers.reduce((article, header, index) => {
        article[header] = (cells[index] || "").trim();
        return article;
      }, {})
    );
};

const normalizeArticleDate = (date) => {
  const match = String(date || "").trim().match(/^(\d{4})[.-](\d{1,2})[.-](\d{1,2})$/);

  if (!match) {
    return "";
  }

  const [, year, month, day] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const formatArticleDate = (date) => {
  const normalizedDate = normalizeArticleDate(date);

  if (!normalizedDate) {
    return "";
  }

  return normalizedDate.replaceAll("-", ".");
};

const getArticleTime = (date) => {
  const normalizedDate = normalizeArticleDate(date);
  return normalizedDate ? new Date(`${normalizedDate}T00:00:00`).getTime() : -Infinity;
};

const createArticleItem = (article) => {
  const item = document.createElement("article");
  const normalizedDate = normalizeArticleDate(article.data || article.date);
  const displayDate = formatArticleDate(article.data || article.date);

  item.className = "all-news-item";
  item.dataset.articleItem = "";
  item.innerHTML = `
    <time datetime="${escapeHtml(normalizedDate)}">${escapeHtml(displayDate)}</time>
    <span>${escapeHtml(article.source)}</span>
    <a href="${escapeHtml(article.url)}" target="_blank" rel="noopener">${escapeHtml(article.title)}</a>
    <p>${escapeHtml(article.tags)}</p>
  `;

  return item;
};

const renderArticlePagination = (pageCount) => {
  if (!articlePagination) {
    return;
  }

  const pageButtons = Array.from({ length: pageCount }, (_, index) => {
    const page = index + 1;
    return `<button type="button" data-page-number="${page}">${page}</button>`;
  }).join("");

  articlePagination.innerHTML = `
    <button type="button" data-page-first aria-label="첫 페이지">«</button>
    <button type="button" data-page-prev aria-label="이전 페이지">‹</button>
    ${pageButtons}
    <button type="button" data-page-next aria-label="다음 페이지">›</button>
    <button type="button" data-page-last aria-label="마지막 페이지">»</button>
  `;
};

const renderArticlePage = (page) => {
  if (!articleItems.length || !articlePagination) {
    return;
  }

  const pageCount = Math.ceil(articleItems.length / articlePageSize);

  if (pageCount < 1) {
    articlePagination.innerHTML = "";
    return;
  }

  renderArticlePagination(pageCount);
  activeArticlePage = Math.min(Math.max(page, 1), pageCount);
  const start = (activeArticlePage - 1) * articlePageSize;
  const end = start + articlePageSize;

  articleItems.forEach((item, index) => {
    item.hidden = index < start || index >= end;
  });

  articlePagination.querySelectorAll("[data-page-number]").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.pageNumber) === activeArticlePage);
  });
};

const renderArticlesFromCsv = (csv) => {
  const articles = parseCsv(csv)
    .filter((article) => article.title && article.url)
    .sort((a, b) => getArticleTime(b.data || b.date) - getArticleTime(a.data || a.date));

  articleList.replaceChildren(...articles.map(createArticleItem));
  articleItems = Array.from(articleList.querySelectorAll("[data-article-item]"));
  renderArticlePage(1);
};

const loadArticlesFromCsv = async () => {
  if (!articleList) {
    return;
  }

  try {
    const response = await fetch(`${pathPrefix}assets/data/all-articles.csv`, { cache: "no-store" });

    if (!response.ok) {
      throw new Error("CSV load failed");
    }

    const csv = await response.text();
    renderArticlesFromCsv(csv);
  } catch (error) {
    renderArticlesFromCsv(fallbackArticlesCsv);
  }
};

articlePagination?.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const pageCount = Math.ceil(articleItems.length / articlePageSize);

  if (button.matches("[data-page-number]")) {
    renderArticlePage(Number(button.dataset.pageNumber));
  } else if (button.matches("[data-page-first]")) {
    renderArticlePage(1);
  } else if (button.matches("[data-page-prev]")) {
    renderArticlePage(activeArticlePage - 1);
  } else if (button.matches("[data-page-next]")) {
    renderArticlePage(activeArticlePage + 1);
  } else if (button.matches("[data-page-last]")) {
    renderArticlePage(pageCount);
  }

  document.querySelector(".all-news-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

loadArticlesFromCsv();

document.querySelectorAll("[data-candidate-video-play]").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".candidate-video-card");
    const video = card?.querySelector("[data-candidate-video]");
    const source = video?.querySelector("source");
    const videoSource = video?.currentSrc || video?.getAttribute("src") || source?.getAttribute("src");

    if (!video || !videoSource) {
      return;
    }

    document.querySelectorAll("[data-candidate-video]").forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
        otherVideo.closest(".candidate-video-card")?.classList.remove("is-playing");
      }
    });

    video.controls = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    card.classList.add("is-playing");
    video.play().catch(() => {
      video.controls = true;
      card.classList.remove("is-playing");
    });
  });
});

document.querySelectorAll("[data-candidate-video]").forEach((video) => {
  video.addEventListener(
    "loadedmetadata",
    () => {
      if (video.currentTime < 0.001) {
        try {
          video.currentTime = 0.001;
        } catch (_) {}
      }
    },
    { once: true }
  );

  video.addEventListener("play", () => {
    video.closest(".candidate-video-card")?.classList.add("is-playing");
  });

  video.addEventListener("pause", () => {
    if (!video.ended) {
      return;
    }

    video.closest(".candidate-video-card")?.classList.remove("is-playing");
  });

  video.addEventListener("ended", () => {
    video.controls = false;
    video.closest(".candidate-video-card")?.classList.remove("is-playing");
  });
});

const timelineItems = document.querySelectorAll("[data-timeline-item]");

if (timelineItems.length) {
  const setActiveTimelineItem = () => {
    const viewportFocus = window.innerHeight * 0.48;
    let activeItem = null;
    let activeDistance = Infinity;

    timelineItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const isVisible = rect.bottom > 0 && rect.top < window.innerHeight;

      if (!isVisible) {
        return;
      }

      const itemFocus = Math.min(Math.max(viewportFocus, rect.top), rect.bottom);
      const distance = Math.abs(rect.top + rect.height * 0.18 - itemFocus);

      if (distance < activeDistance) {
        activeItem = item;
        activeDistance = distance;
      }
    });

    timelineItems.forEach((item) => {
      item.classList.toggle("is-active", item === activeItem);
    });
  };

  setActiveTimelineItem();
  window.addEventListener("scroll", setActiveTimelineItem, { passive: true });
  window.addEventListener("resize", setActiveTimelineItem);
}

document.querySelectorAll("[data-career-highlight]").forEach((highlight) => {
  const highlightObserver = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-highlighted");
        observerInstance.unobserve(entry.target);
      });
    },
    { threshold: 0.45, rootMargin: "0px 0px -20% 0px" }
  );

  highlightObserver.observe(highlight);
});

const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxTitle = document.querySelector("[data-lightbox-title]");
const lightboxCounter = document.querySelector("[data-lightbox-counter]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const lightboxPrev = document.querySelector("[data-lightbox-prev]");
const lightboxNext = document.querySelector("[data-lightbox-next]");
const lightboxButtons = Array.from(document.querySelectorAll("[data-lightbox-open]"));
const cardNewsSets = [
  {
    title: "교원용 333 약속",
    pages: [1, 2, 3, 4, 5].map((page) => ({
      src: `${pathPrefix}assets/images/교원용 카드뉴스(${page}).png`,
      alt: `교원용 333 약속 카드뉴스 ${page}페이지`,
    })),
  },
  {
    title: "직원용 333 약속",
    pages: [1, 2, 3, 4, 5].map((page) => ({
      src: `${pathPrefix}assets/images/직원용 카드뉴스(${page}).png`,
      alt: `직원용 333 약속 카드뉴스 ${page}페이지`,
    })),
  },
  {
    title: "학생용 333 약속",
    pages: [1, 2, 3, 4, 5].map((page) => ({
      src: `${pathPrefix}assets/images/학생용 카드뉴스(${page}).png`,
      alt: `학생용 333 약속 카드뉴스 ${page}페이지`,
    })),
  },
];
let activeLightboxSetIndex = 0;
let activeLightboxPageIndex = 0;

const showLightboxImage = (pageIndex) => {
  const activeSet = cardNewsSets[activeLightboxSetIndex];

  if (!lightboxImage || !activeSet?.pages.length) {
    return;
  }

  activeLightboxPageIndex = (pageIndex + activeSet.pages.length) % activeSet.pages.length;
  const item = activeSet.pages[activeLightboxPageIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;

  if (lightboxTitle) {
    lightboxTitle.textContent = activeSet.title;
  }

  if (lightboxCounter) {
    lightboxCounter.textContent = `${activeLightboxPageIndex + 1} / ${activeSet.pages.length}`;
  }
};

const openLightbox = (setIndex) => {
  if (!lightbox) {
    return;
  }

  activeLightboxSetIndex = Math.min(Math.max(setIndex, 0), cardNewsSets.length - 1);
  showLightboxImage(0);
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-lightbox-open");
  lightboxClose?.focus();
};

const closeLightbox = () => {
  if (!lightbox) {
    return;
  }

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-lightbox-open");
};

lightboxButtons.forEach((button) => {
  button.addEventListener("click", () => openLightbox(Number(button.dataset.lightboxOpen || 0)));
});

lightboxClose?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => showLightboxImage(activeLightboxPageIndex - 1));
lightboxNext?.addEventListener("click", () => showLightboxImage(activeLightboxPageIndex + 1));

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

const mainVideo = document.querySelector("[data-main-video]");

if (mainVideo) {
  let isMainVideoVisible = false;

  const prepareMainVideo = () => {
    mainVideo.muted = true;
    mainVideo.defaultMuted = true;
    mainVideo.loop = true;
    mainVideo.playsInline = true;
    mainVideo.setAttribute("muted", "");
    mainVideo.setAttribute("loop", "");
    mainVideo.setAttribute("playsinline", "");
    mainVideo.setAttribute("webkit-playsinline", "");
  };

  const playMainVideo = () => {
    prepareMainVideo();
    mainVideo.play().catch(() => {});
  };

  prepareMainVideo();

  mainVideo.addEventListener("canplay", () => {
    if (isMainVideoVisible) {
      playMainVideo();
    }
  });

  const mainVideoObserver = new IntersectionObserver(
    ([entry]) => {
      isMainVideoVisible = entry.isIntersecting;

      if (isMainVideoVisible) {
        playMainVideo();
      } else {
        mainVideo.pause();
      }
    },
    { threshold: 0.2 }
  );

  mainVideoObserver.observe(mainVideo);
}

document.addEventListener("keydown", (event) => {
  if (!lightbox?.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showLightboxImage(activeLightboxPageIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showLightboxImage(activeLightboxPageIndex + 1);
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
);

reveals.forEach((element) => observer.observe(element));
