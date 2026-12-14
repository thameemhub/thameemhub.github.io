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
      .top,.hero-foot,.hero-actions,.hero-minor,.portrait-caption button{display:none!important}
      .cover{height:630px;padding-top:22px}.portrait-frame{height:355px}
      .hero h1{font-size:106px}
    """)
    page.locator(".hero").screenshot(path=Path(__file__).resolve().parents[1]/"public/images/social-preview.jpg",type="jpeg",quality=88)
    browser.close()
