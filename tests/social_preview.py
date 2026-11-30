"""Capture the portfolio's own hero as an Open Graph image."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width":1200,"height":630},reduced_motion="reduce")
    page.goto(os.environ.get("PORTFOLIO_URL","http://127.0.0.1:4173")+"/#home",wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.add_style_tag(content="""
      .top,.hero-foot,.hero-actions,.hero-minor,.hero-text p,.portrait-id{display:none!important}
      .hero{height:630px;min-height:630px;max-height:630px}
      .hero h1{font-size:108px}.hero-body{width:90%}.hero-text{width:62%}
      .portrait-frame{width:53%;bottom:-7%}.hero-script{font-size:44px}
      .hero-text:after{content:'Mohammed Thameem Sulthan M';display:block;font-size:22px;margin-top:35px;color:#d4c7c8}
    """)
    page.locator(".hero").screenshot(path=Path(__file__).resolve().parents[1]/"public/images/social-preview.jpg",type="jpeg",quality=88)
    browser.close()
