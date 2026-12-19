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
        page.wait_for_selector("#route button")
        assert page.inner_text("#date").find("Day 1")>=0
        assert "SN 1234" in page.inner_text("#connections")
        page.wait_for_selector('#door summary')
        assert '屋企' in page.inner_text('#door')
        for i,key in enumerate(['Paddington','SN 1234','Bruxelles-Central','ibis'],1):
            row=page.locator('#door details').nth(i-1)
            row.locator('summary').click()
            assert key in row.inner_text() and row.locator('ol').is_visible()
            row.locator('summary').click()
        for n,code in enumerate(["SN 1234","IC 8202","IC 8303","IC 8404","SN 4321"],1):
            page.click(f"#journeyLinks button:nth-child({n})")
            assert code in page.inner_text("#connections")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert "屋企" in page.inner_text("#door") and "23:40" in page.inner_text("#connections")
        page.click("#journeyLinks button:first-child")
        assert page.eval_on_selector("#switch","el=>getComputedStyle(el).transform")=="none"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert page.get_attribute('#view','data-scene')=='walk'
        page.click('#route button:nth-child(3)')
        assert "皇家聖休伯特拱廊 → 聖凱瑟琳廣場" in page.inner_text("#leg")
        assert "Saint Catherine" in page.inner_text("#intro .english")
        assert page.get_attribute('#view','data-scene')=='meal'
        assert page.evaluate("sceneFor(['12:00','過山車',''])")=='ride'
        page.click("#route button:nth-child(2)")
        assert page.inner_text("#intro b")=="皇家聖休伯特拱廊"
        assert "Galeries" in page.get_attribute("#directions","href")
        assert "布魯塞爾大廣場 → 皇家聖休伯特拱廊" in page.inner_text("#leg")
        assert page.inner_text("#intro .english")==page.inner_text("#route button:nth-child(2) .english")
        assert page.inner_text("#intro").count("。")>=2
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.click("button[aria-label=下一日]")
        assert "布魯日" in page.inner_text("#date")
        page.click('nav button:last-child')
        assert page.inner_text('#city')=='安特衛普'
        assert page.inner_text("#intro .station")=="Antwerpen-Centraal"
        assert page.evaluate("Array.from(document.querySelectorAll('.english,.station,#leg')).every(el=>el.scrollWidth<=el.clientWidth+1)")
        page.click('#pack input')
        page.click('section button')
        for field,value in zip(page.locator('#fields input').all(),['07:00','測試','Test']):
            field.fill(value)
        page.select_option('#sceneType','ride')
        page.click('form .primary')
        assert page.get_attribute('#view','data-scene')=='ride'
        page.reload()
        page.wait_for_selector("#route button")
        assert page.is_checked('#pack input')
        assert page.get_attribute('#view','data-scene')=='walk'
        page.click('#route button:nth-child(3)')
        assert "皇家聖休伯特拱廊 → 聖凱瑟琳廣場" in page.inner_text("#leg")
        assert "Saint Catherine" in page.inner_text("#intro .english")
        assert page.get_attribute('#view','data-scene')=='meal'
        assert page.evaluate("sceneFor(['12:00','過山車',''])")=='ride'
        page.click("#route button:nth-child(2)")
        assert page.inner_text("#intro b")=="皇家聖休伯特拱廊"
        assert "Galeries" in page.get_attribute("#directions","href")
        assert "布魯塞爾大廣場 → 皇家聖休伯特拱廊" in page.inner_text("#leg")
        assert page.inner_text("#intro .english")==page.inner_text("#route button:nth-child(2) .english")
        assert page.inner_text("#intro").count("。")>=2
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.click("button[aria-label=下一日]")
        assert "布魯日" in page.inner_text("#date")
        page.click('nav button:last-child')
        assert page.inner_text('article b')=='測試'
        page.click('article button')
        page.once('dialog',lambda d:d.accept())
        page.click('#removeItem')
        assert page.locator('article').count()==4
        page.fill('#start','2026-11-30')
        page.click('nav button:first-child')
        assert page.get_attribute('#tour','data-season')=='autumn'
        page.click('button[aria-label=下一日]')
        assert page.get_attribute('#tour','data-season')=='winter'
        for theme in ['spring','summer','autumn','winter']:
            page.select_option('#season',theme)
            assert theme+'-pets.webp' in page.eval_on_selector('#view','el=>getComputedStyle(el).backgroundImage')
        page.reload()
        page.wait_for_selector("#route button")
        assert page.input_value('#season')=='winter'
        page.click("nav button:last-child")
        page.click("article:nth-child(2) button")
        page.click("#fields summary")
        for label,value in [("上車站本地名","Test A"),("車頭方向","Test Direction"),("落車站本地名","Test B")]:
            page.get_by_label(label).fill(value)
        page.click("form .primary")
        assert page.locator("#leg dd").all_inner_texts()[1:5]==["Test A","待核實","Test Direction","Test B"]
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        for n,station in enumerate(["Brugge","Gent-Sint-Pieters","Antwerpen-Centraal"],1):
            page.click(f"#trains button:nth-child({n})")
            assert page.inner_text("#intro .station")==station
            assert page.locator("#leg dd").all_inner_texts()[4]==station
        assert page.evaluate("readPlan(JSON.stringify(trip)).days.length") == 4
        page.once("dialog",lambda d:d.accept())
        page.set_input_files("#importFile",dict(name="trip.json",mimeType="application/json",buffer=b'{"days":[["New",[["12:00","Lunch","Cafe"]]]]}'))
        page.wait_for_selector("#restore")
        assert page.inner_text("#city")=="New"
        page.once("dialog",lambda d:d.accept())
        page.click("#restore")
        page.wait_for_selector("#trains button")
        if w==390:
            page.click('#private')
            for field in ['#secret','#repeat']:
                page.fill(field,'dummy-passphrase-123')
            page.click('#unlock')
            page.fill('#memo','TEST-PRIVATE')
            page.click('#saveVault')
            page.wait_for_selector('#vault',state='hidden')
            assert 'TEST-PRIVATE' not in page.evaluate('JSON.stringify(localStorage)')
            page.click('#private')
            page.fill('#secret','wrong')
            page.click('#unlock')
            page.get_by_text('密碼錯誤或檔案損壞。').wait_for()
            page.fill('#secret','dummy-passphrase-123')
            page.click('#unlock')
            page.wait_for_selector('#memo')
            assert page.input_value('#memo')=='TEST-PRIVATE'
            page.click('#lock')
            assert page.input_value('#memo')==''
            page.route("**/itinerary.json",lambda route:route.fulfill(json=shared))
            shared=page.evaluate("""()=>({days:[['Public',[['08:00','Station','Station']]]],encryptedNote:JSON.parse(localStorage.getItem('travel-private-v1'))})""")
            page.evaluate("localStorage.removeItem('travel-private-v1')")
            page.reload()
            page.click('#sharedNote')
            assert page.inner_text('#city')=='Public'
            page.fill('#secret','dummy-passphrase-123')
            page.click('#unlock')
            page.wait_for_selector('#memo')
            assert page.input_value('#memo')=='TEST-PRIVATE'
            assert page.is_hidden('#saveVault')
            page.click('#lock')
        page.close()
        print(w,h,'passed')
    browser.close()
