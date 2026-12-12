#!/usr/bin/env python3
"""로컬 정적 서버로 페이지를 열어 데스크톱/모바일 스크린샷과 검수 결과를 남긴다."""
import os, sys, json
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8899/index.html"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "..", ".review")
OUT = os.path.abspath(OUT)
os.makedirs(OUT, exist_ok=True)

report = {"console": [], "broken": [], "shots": []}

def audit(page, tag):
    info = page.evaluate("""() => {
      const imgs = [...document.images].map(i => ({
        src: i.getAttribute('src'), w: i.naturalWidth, h: i.naturalHeight,
        complete: i.complete, cls: i.className
      }));
      return {
        title: document.title,
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
        bodyH: document.body.scrollHeight,
        fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight).slice(0, 8),
        imgs
      };
    }""")
    for im in info["imgs"]:
        if im["src"] and im["complete"] and im["w"] == 0 and "card" not in str(im["cls"]):
            report["broken"].append({"tag": tag, **im})
    if info["scrollW"] > info["clientW"] + 1:
        report["overflow"] = {"tag": tag, "scrollW": info["scrollW"], "clientW": info["clientW"]}
    return info

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, device_scale_factor=1,
                              locale="ko-KR")
    page = ctx.new_page()
    page.on("console", lambda m: report["console"].append({"type": m.type, "text": m.text}) if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: report["console"].append({"type": "pageerror", "text": str(e)}))
    page.goto(BASE, wait_until="networkidle")
    page.wait_for_timeout(1000)
    page.evaluate("() => document.fonts.ready")
    page.screenshot(path=os.path.join(OUT, "desktop-hero.png"))
    # 등장 애니메이션을 모두 발생시키기 위해 단계적으로 스크롤
    page.evaluate("""async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 350) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
      window.scrollTo(0, h);
    }""")
    page.wait_for_timeout(1200)
    page.evaluate("() => window.scrollTo(0, 0)")
    page.wait_for_timeout(600)
    page.screenshot(path=os.path.join(OUT, "desktop-full.png"), full_page=True)
    info = audit(page, "desktop")
    report["desktop"] = {k: info[k] for k in ("title", "scrollW", "clientW", "bodyH", "fonts")}

    # 필터
    page.click('button[data-filter="headwear"]')
    page.wait_for_timeout(500)
    vis = page.eval_on_selector_all(".card:not(.is-hidden)", "els => els.length")
    report["filter_headwear"] = vis
    page.screenshot(path=os.path.join(OUT, "desktop-filter.png"))
    page.click('button[data-filter="all"]')
    page.wait_for_timeout(400)

    # 모달
    page.click('.card[data-id="04"] .card__link')
    page.wait_for_timeout(900)
    page.screenshot(path=os.path.join(OUT, "desktop-modal.png"))
    report["modal"] = page.evaluate("""() => ({
      open: document.querySelector('#modal').classList.contains('is-open'),
      title: document.querySelector('#mTitle').textContent,
      count: document.querySelector('#mCount').textContent,
      thumbs: document.querySelectorAll('#mThumbs button').length,
      hash: location.hash,
      imgOk: (() => { const i = document.querySelector('#mImg'); return [i.naturalWidth, i.naturalHeight]; })()
    })""")
    page.click("#mNext")
    page.wait_for_timeout(700)
    page.screenshot(path=os.path.join(OUT, "desktop-modal-2.png"))
    report["modal_next"] = page.evaluate("() => [document.querySelector('#mCount').textContent, document.querySelector('#mImg').getAttribute('src')]")
    page.keyboard.press("Escape")
    page.wait_for_timeout(700)
    report["modal_closed"] = page.evaluate("() => [document.querySelector('#modal').classList.contains('is-open'), location.hash]")

    # 모바일
    m = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                            is_mobile=True, has_touch=True, locale="ko-KR")
    mp = m.new_page()
    mp.on("pageerror", lambda e: report["console"].append({"type": "pageerror-mobile", "text": str(e)}))
    mp.goto(BASE, wait_until="networkidle")
    mp.wait_for_timeout(1200)
    mp.screenshot(path=os.path.join(OUT, "mobile-hero.png"))
    mp.evaluate("""async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
      window.scrollTo(0, h);
    }""")
    mp.wait_for_timeout(1200)
    mp.evaluate("() => window.scrollTo(0, 0)")
    mp.wait_for_timeout(500)
    mfull = mp.screenshot(path=os.path.join(OUT, "mobile-full.png"), full_page=True)
    info_m = audit(mp, "mobile")
    report["mobile"] = {k: info_m[k] for k in ("scrollW", "clientW", "bodyH")}

    mp.click('.card[data-id="10"] .card__link')
    mp.wait_for_timeout(900)
    mp.screenshot(path=os.path.join(OUT, "mobile-modal.png"))
    report["mobile_modal_title"] = mp.evaluate("() => document.querySelector('#mTitle').textContent")
    mp.evaluate("() => document.querySelector('#mInfo').scrollTo(0, 9999)")
    mp.wait_for_timeout(400)
    mp.screenshot(path=os.path.join(OUT, "mobile-modal-bottom.png"))
    mp.keyboard.press("Escape")
    mp.wait_for_timeout(500)
    mp.screenshot(path=os.path.join(OUT, "mobile-collection.png"), full_page=False)

    # 모바일 메뉴
    mp.evaluate("() => document.querySelector('#collection').scrollIntoView()")
    mp.wait_for_timeout(300)
    mp.evaluate("() => window.scrollTo(0,0)")
    mp.wait_for_timeout(300)
    mp.click("#burger")
    mp.wait_for_timeout(600)
    mp.screenshot(path=os.path.join(OUT, "mobile-menu.png"))

    browser.close()

print(json.dumps(report, ensure_ascii=False, indent=1)[:4000])
