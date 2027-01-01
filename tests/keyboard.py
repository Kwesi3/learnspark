#!/usr/bin/env python3
"""Keyboard-only path: Tab from Home to the first plan step, open practice with Enter, answer with the
keyboard, move to the next question. Every focused control must be visible, named, and show a focus outline.
Runs on desktop and phone sizes. Usage: python3 tests/keyboard.py"""
import asyncio, os, sys
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from e2e_smoke import serve, NEW, PORT

INFO = """()=>{const e=document.activeElement;if(!e||e===document.body)return null;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);
  const name=(e.getAttribute('aria-label')||e.textContent||e.value||e.getAttribute('title')||'').replace(/\\s+/g,' ').trim();
  return {tag:e.tagName,name:name.slice(0,60),vis:r.width>0&&r.height>0,ring:(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0)||cs.boxShadow!=='none',
    next:!!e.closest('.dp-next'),opt:!!e.closest('.opts, .opt-list')||e.classList.contains('opt'),nextBtn:e.id==='nextBtn'};}"""

async def run():
    fails = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for label, opts in [('desktop', {'viewport': {'width': 1366, 'height': 900}}), ('phone', p.devices['Pixel 7'])]:
            ctx = await b.new_context(**opts); pg = await ctx.new_page()
            await pg.goto('http://127.0.0.1:%d/index.html' % PORT); await pg.wait_for_timeout(400)
            await pg.evaluate(NEW % 4); await pg.wait_for_timeout(400)
            await pg.evaluate("document.activeElement&&document.activeElement.blur();window.scrollTo(0,0)")
            seen, reached = [], False
            for i in range(80):
                await pg.keyboard.press('Tab'); f = await pg.evaluate(INFO)
                if not f: continue
                seen.append(f)
                if not f['name']: fails.append('%s: focused %s has no name' % (label, f['tag']))
                if not f['vis']: fails.append('%s: focused "%s" is not visible' % (label, f['name']))
                if not f['ring']: fails.append('%s: no focus outline on "%s"' % (label, f['name']))
                if f['next']: reached = True; break
            if not reached: fails.append('%s: Tab never reached the "Start here" step (%d stops)' % (label, len(seen)))
            else: print('  ✓ %s: Tab reaches “Start here” in %d presses; every stop is visible, named and outlined' % (label, len(seen)))
            await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500)
            started = await pg.evaluate("!!document.getElementById('actBody')||!!document.querySelector('.sg, .study, .fs-card')")
            print('  ✓ %s: Enter opens the step' % label) if started else fails.append('%s: Enter did not open the step' % label)
            # a multiple-choice question, answered by keyboard only
            await pg.evaluate("""(()=>{const sk=STRANDS[4].read.find(s=>s.ela);beginPractice('read',sk.code);for(let i=0;i<30;i++){const q=makeQ(sk.gen);if(q.type==='mc'){SESSION.q=q;SESSION.answered=false;const b=document.getElementById('actBody');b.innerHTML='';renderQuestion(q,b);break;}}document.activeElement&&document.activeElement.blur();})()""")
            got = False
            for i in range(40):
                await pg.keyboard.press('Tab'); f = await pg.evaluate(INFO)
                if f and f['opt']: got = True; break
            if got:
                await pg.keyboard.press('Enter'); await pg.wait_for_timeout(300)
                f = await pg.evaluate(INFO); answered = await pg.evaluate('SESSION.answered')
                if answered and f and f['nextBtn']:
                    await pg.keyboard.press('Enter'); await pg.wait_for_timeout(300)
                    moved = await pg.evaluate('!SESSION.answered')
                    print('  ✓ %s: an answer choice is reached by Tab, chosen with Enter, focus moves to Next, Enter loads the next question' % label) if moved else fails.append('%s: Enter on Next did nothing' % label)
                else: fails.append('%s: after answering, focus is not on Next (answered=%s)' % (label, answered))
            else: fails.append('%s: Tab never reached an answer choice' % label)
            await ctx.close()
        await b.close()
    for f in fails: print('  ✗', f)
    return not fails

if __name__ == '__main__':
    srv = serve(); ok = asyncio.run(run()); srv.shutdown()
    print('Keyboard test passed' if ok else 'Keyboard test FAILED'); sys.exit(0 if ok else 1)
