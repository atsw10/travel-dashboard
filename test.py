from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
server = ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w,h in [(320,568),(390,844),(568,320),(844,390),(1280,800)]:
        page=browser.new_page(viewport=dict(width=w,height=h))
        page.set_default_timeout(2000)
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.click('nav button:last-child')
        assert page.inner_text('#city')=='安特衛普'
        page.click('#pack input')
        page.click('section button')
        for field,value in zip(page.locator('#fields input').all(),['07:00','測試','Test']):
            field.fill(value)
        page.click('form .primary')
        page.reload()
        assert page.is_checked('#pack input')
        page.click('nav button:last-child')
        assert page.inner_text('article b')=='測試'
        page.click('article button')
        page.once('dialog',lambda d:d.accept())
        page.click('#removeItem')
        assert page.locator('article').count()==4
        page.close()
        print(w,h,'passed')
    browser.close()
