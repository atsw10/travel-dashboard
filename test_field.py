import sys,json
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
srv=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=srv.serve_forever,daemon=True).start()
from urllib.parse import urlsplit,parse_qs
d=json.load(open('itinerary.json'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 for w,h in [(390,844),(844,390),(320,568)]:
  c=b.new_context(viewport=dict(width=w,height=h))
  p=c.new_page();p.set_default_timeout(4200)
  p.on('pageerror',lambda e:print('error',e))
  p.goto((sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:%s/'%srv.server_port)+'?day=4&v=field25')
  p.wait_for_selector('.holiday')
  def width():
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),p.evaluate('[...document.querySelectorAll("body *")].filter(a=>a.getBoundingClientRect().right>innerWidth+1).map(x=>x.id||x.className).slice(0,18)')
  click=lambda s:p.locator(s).evaluate('a=>a.click()')
  def dest():
   q=parse_qs(urlsplit(p.get_attribute('#intro .spotNav a:last-of-type','href')).query)
   assert 'origin' not in q
   return q['destination'][0]
  width()
  click('#route button:nth-child(2)')
  assert 'Atomium 1' in dest() and 'origin=' in p.get_attribute('#directions','href')
  assert 'Roi Baudouin' in p.inner_text('#leg')
  click('#route button:nth-child(5)')
  assert 'Elisabeth' in p.inner_text('#leg')
  click('#lines > details:first-of-type > summary')
  sub='#lines > details:first-of-type details:first-of-type '
  click(sub+'summary')
  width()
  click(sub+'button')
  p.wait_for_selector('#lines [aria-live] p')
  p.locator(sub+'select').select_option(index=1)
  assert 'CLEMENCEAU' in p.inner_text(sub+'[aria-live]')
  c.grant_permissions(['geolocation']);c.set_geolocation(dict(latitude=50.83627,longitude=4.338166))
  click(sub+'button')
  p.wait_for_function("document.querySelectorAll('#lines [aria-live] a').length>=4")
  assert '0 米' in p.inner_text(sub+'[aria-live]')
  c.set_offline(True)
  click('#lines > details:first-of-type details:nth-of-type(2) summary')
  assert 'HOUBA' in p.inner_text('#lines')
  c.set_offline(False)
  p.evaluate('trip.days[3][1].reverse();selected=5;render()')
  assert 'Atomium 1' in dest()
  p.evaluate('trip.days[3][1].reverse();day=4;render()')
  click('#route button:nth-child(6)')
  assert '17:56' in p.inner_text('#wood') and 'London' in dest()
  click('#route button:nth-child(7)')
  assert not p.locator('#intro .spotNav').count()
  for n,day in enumerate(d['days']):
   p.evaluate('n=>{day=n;render()}',n)
   for i,a in enumerate(day[1]):
    click('#route button:nth-child(%d)'%(i+1))
    if a[2]!='PRIVATE_MEETING_POINT':assert dest()
    width()
  p.evaluate('day=1;render()')
  assert 'Vogelmarkt' in p.text_content('#lines')
  print(w,h,'passed',flush=True)
  c.close()
