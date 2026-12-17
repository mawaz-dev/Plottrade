"""Real browser smoke test and screenshot capture."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

directory=Path(__file__).resolve().parent
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(directory)))
Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True)
        page=browser.new_page(viewport={"width":1280,"height":900},device_scale_factor=1)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(f"http://127.0.0.1:{server.server_port}/",wait_until="networkidle")
        expect(page.locator("#comparison article")).to_have_count(2)
        page.get_by_role("button",name="Select for comparison").click()
        expect(page.locator("#comparison article")).to_have_count(3)
        page.locator("#type").select_option("rent")
        expect(page.locator("#list article")).to_have_count(2)
        expect(page.locator("#comparison article")).to_have_count(0)
        page.reload(wait_until="networkidle")
        expect(page.locator("#comparison article")).to_have_count(2)
        assert not errors,errors
        Path("artifacts").mkdir(exist_ok=True)
        page.screenshot(path="artifacts/browser.png",full_page=True)
        browser.close()
        print("Browser interactions passed; screenshot captured.")
finally:
    server.shutdown()
