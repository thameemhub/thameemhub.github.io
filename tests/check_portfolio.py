"""Browser acceptance checks. Set PORTFOLIO_URL to select a local preview."""
import hashlib
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs" / "screenshots"
BASE = os.environ.get("PORTFOLIO_URL", "http://127.0.0.1:4173")
OUTPUT.mkdir(parents=True, exist_ok=True)

def check_layout(page, label):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), label + " overflows horizontally"

def screenshot(page, filename):
    page.mouse.move(0, 0)
    page.screenshot(path=OUTPUT / filename, animations="disabled")

def test():
    with sync_playwright() as driver:
        browser = driver.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        context = browser.new_context(viewport={"width":1440,"height":900})
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.goto(BASE, wait_until="networkidle")
        page.locator(".intro").wait_for(state="hidden", timeout=8500)
        page.evaluate("document.fonts.ready")
        check_layout(page, "desktop")
        screenshot(page, "desktop.png")
        assert page.get_by_role("heading", level=1).get_attribute("aria-label") == "Mohammed Thameem Sulthan M"
        assert page.locator(".work-slide").count() == 4
        assert page.locator(".work-visual").evaluate_all("(items) => items.map(el => el.id)") == ["figure-voice-assistant", "figure-syshealth", "figure-few-shot", "figure-violet"]
        assert page.evaluate("Array.from(document.links).filter(a => a.getAttribute('href').startsWith('#')).every(a => document.getElementById(a.hash.slice(1)))")
        for kind,filename in [("resume","Mohammed Thameem Sulthan M - RESUME.pdf"),("cv","CV.pdf")]:
            assert page.request.get(BASE+"/documents/availability.json").json()[kind]
            data = page.request.get(BASE+"/documents/"+kind+".pdf").body()
            assert hashlib.sha256(data).digest() == hashlib.sha256((ROOT/"public"/"documents"/(kind+".pdf")).read_bytes()).digest()
            with page.expect_download() as received:
                page.locator(".doc-actions a[download]").nth(0 if kind=="resume" else 1).click()
            assert received.value.suggested_filename.endswith(".pdf")
        page.locator(".hero-actions a").first.click()
        page.wait_for_timeout(850)
        page.locator(".work-index button").first.click()
        for idx in range(4):
            page.locator(".work-index button").nth(idx).click()
            page.wait_for_timeout(680)
            slide = page.locator(".work-slide").nth(idx)
            if idx == 0:
                screenshot(page, "selected-work.png")
            slide.get_by_role("button",name="View case study").click()
            page.get_by_role("dialog").wait_for(state="visible")
            assert "My contribution" in page.get_by_role("dialog").inner_text()
            page.get_by_role("button",name="Architecture",exact=True).click()
            page.get_by_role("button",name="Run sequence").click()
            page.wait_for_function("document.querySelector('.demo-controls output')?.textContent?.startsWith('5 / 5')")
            if idx == 2:
                page.get_by_label("Examples per novel class").select_option("10")
                assert "10 shots" in page.locator(".sample").inner_text()
            page.keyboard.press("Escape")
            page.get_by_role("dialog").wait_for(state="detached")
        page.locator(".skill-network button").nth(1).focus()
        assert "Detectron2" in page.locator(".skill-details").inner_text()
        page.locator("summary").filter(has_text="Education").click()
        assert "8.39" in page.locator("details[open]").inner_text()
        page.reload(wait_until="networkidle")
        assert not page.locator(".intro").count()
        page.goto(BASE+"/#home")
        page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
        perf=page.evaluate("({transferBytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0), paints:performance.getEntriesByType('paint').map(p=>[p.name,Math.round(p.startTime)])})")
        print("Desktop performance snapshot:",json.dumps(perf))
        context.close()
        mobile = browser.new_context(viewport={"width":390,"height":844}, is_mobile=True, has_touch=True,device_scale_factor=1,reduced_motion="reduce")
        mp=mobile.new_page()
        mp.goto(BASE,wait_until="networkidle")
        check_layout(mp, "mobile")
        assert not mp.locator(".intro").count()
        assert not any("renderer-" in url for url in mp.evaluate("performance.getEntriesByType('resource').map(e=>e.name)"))
        screenshot(mp,"mobile.png")
        darkroom = mp.get_by_role("button", name="Darkroom")
        darkroom.tap()
        assert darkroom.get_attribute("aria-pressed") == "true"
        assert mp.locator(".darkroom-print").evaluate("el => getComputedStyle(el).transitionDuration") == "0s"
        darkroom.focus()
        mp.keyboard.press("Space")
        assert darkroom.get_attribute("aria-pressed") == "false"
        mp.get_by_role("button",name="Open navigation").click()
        mp.get_by_role("navigation").get_by_role("link",name="Work",exact=True).click()
        mp.locator("#site-menu").wait_for(state="hidden")
        mp.get_by_role("button",name="Next project").click()
        mp.locator(".work-slide").nth(1).get_by_role("button",name="Explore architecture").click()
        assert "ILLUSTRATIVE SIMULATION" in mp.get_by_role("dialog").inner_text()
        mp.get_by_role("button",name="Close case study").click()
        mp.get_by_role("link",name="Back to top").click()
        mp.set_viewport_size({"width":320,"height":640})
        check_layout(mp,"320 px")
        mp.set_viewport_size({"width":768,"height":1024})
        check_layout(mp,"tablet")
        mobile.close()
        browser.close()
        assert not errors, errors
        print("PASS: responsive pages, downloads, sessions, navigation, project dialogs, simulations, skills, timeline, reduced motion. No desktop browser errors.")

if __name__=="__main__":
    test()
