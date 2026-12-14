"""Browser smoke test for an FGS preview. No camera, CAPTCHA or lead required.

Usage with Python Playwright installed:
  python3 tests/fern-card.py http://localhost:3000/ chromium
  python3 tests/fern-card.py https://BRANCH.fernandez-growth-systems.pages.dev/ webkit

The feed is a synthetic canvas rendering the same trim used by the framing guide.
This exercises the real image matcher, WebGL pose and teardown, not physical optics.
"""
import sys
import time
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


def wait_for_js(page, expression, seconds=15):
    deadline = time.monotonic() + seconds
    while not page.evaluate(expression):
        assert time.monotonic() < deadline, expression
        page.wait_for_timeout(100)


FEED = """async () => {
    const image = new Image();
    image.src = './guide.png';
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    window.paint = (which) => {
        ctx.fillStyle = '#b8b4ad';
        ctx.fillRect(0,0,640,480);
        ctx.drawImage(image,68,96,504,288);
        if (which === 'qr') ctx.fillRect(68,96,277,288);
        if (which === 'art') ctx.fillRect(341,96,240,288);
    };
    paint('qr');
    window.feed = canvas.captureStream(24);
    window.pulse = setInterval(() => ctx.fillRect(0,0,2,2),80);
    window.devicesForTest = navigator.mediaDevices;
    devicesForTest.getUserMedia = async options => {
        if (options.audio) throw Error('Audio requested');
        return feed;
    };
}"""


def smoke(browser, profile, url):
    page = browser.new_page(**profile, service_workers='block')
    page.set_default_timeout(15000)
    page.route('**/api.web3forms.com/**', lambda route: route.abort())
    page.goto(url+'#review', wait_until='domcontentloaded')
    assert page.locator('#name').is_disabled()
    assert page.locator('.card-connect form').count() == 0
    page.locator('.card-invite a[href$="#examples"]').click()
    page.wait_for_url(url+'card/#examples', wait_until='load')
    page.locator('#plain').wait_for(state='visible')
    assert page.evaluate("""document.querySelector('h1').getBoundingClientRect().top >=
                            document.querySelector('header').getBoundingClientRect().bottom""")
    assert page.locator('iframe').count() == 0
    page.locator('.contact').click()
    page.wait_for_url(url+'#review', wait_until='domcontentloaded')
    page.locator('.card-invite .button').click()
    page.wait_for_url(url+'card/', wait_until='domcontentloaded')
    assert page.locator('iframe').count() == 0
    assert not page.evaluate("""performance.getEntriesByType('resource')
        .some(r=>/fern[.]mind|mindar-|camera[.]html/.test(r.name))""")
    page.locator('#invite .without').click()
    for button in page.locator('.choices button').all():
        button.click()
        assert button.get_attribute('aria-pressed') == 'true'
        assert page.locator('article:visible dd').count() == 3
    page.locator('#offer').click()
    page.evaluate("""() => {
        window.devicesForTest = navigator.mediaDevices;
        devicesForTest.getUserMedia = async () => {
            throw new DOMException('Denied', 'NotAllowedError');
        };
    }""")
    page.locator('#start').click()
    assert 'granted' in page.locator('#notice').inner_text()
    assert page.locator('#ai').is_visible()
    page.locator('#offer').click()
    page.evaluate(FEED)
    page.locator('#start').click()
    wait_for_js(page, "document.querySelector('#cue').textContent.includes('four corners')")
    page.wait_for_timeout(1800)
    assert page.locator('.recognized').count() == 0
    page.evaluate("paint('art')")
    page.locator('body.recognized').wait_for()
    y = page.locator('.choices').bounding_box()['y']
    page.evaluate("paint('qr')")
    wait_for_js(page, "document.querySelector('#cue').textContent.includes('lost')")
    assert abs(page.locator('.choices').bounding_box()['y'] - y) < 1
    page.evaluate("paint('card')")
    page.locator('body.recognized').wait_for()
    page.locator('.close').click()
    assert page.evaluate("feed.getVideoTracks()[0].readyState") == 'ended'
    assert page.locator('iframe').count() == 0
    page.evaluate('clearInterval(pulse)')
    page.locator('.contact').click()
    page.wait_for_url(url+'#review', wait_until='domcontentloaded')
    assert page.locator('.card-person').is_visible()
    page.close()


if __name__ == '__main__':
    origin = sys.argv[1].rstrip('/')+'/'
    hostname = urlsplit(origin).hostname
    assert hostname in ('localhost','127.0.0.1') or hostname.endswith('.fernandez-growth-systems.pages.dev')
    with sync_playwright() as pw:
        engine = sys.argv[2] if len(sys.argv)>2 else 'chromium'
        kind = getattr(pw,engine)
        args = {'executable_path':sys.argv[3]} if len(sys.argv)>3 else {}
        if engine == 'chromium':
            args['args'] = ['--enable-unsafe-swiftshader']
        browser = kind.launch(**args)
        smoke(browser,pw.devices['iPhone 14' if engine=='webkit' else 'Pixel 7'],origin)
        print(engine,browser.version,'PASS')
        browser.close()
