async (page) => {
  const url='file:///projects/sandbox/opzsi/bundle/final/index.html';
  const res={};
  for (const w of [1440,900,560,390,360]) {
    await page.setViewportSize({width:w,height:900});
    await page.goto(url,{waitUntil:'load'}); await page.waitForTimeout(600);
    res[w]=await page.evaluate(()=>{
      const sel='a[href],button,summary';
      const bad=[]; let n=0;
      document.querySelectorAll(sel).forEach(e=>{
        const b=e.getBoundingClientRect(); const cs=getComputedStyle(e);
        if(cs.display==='none'||b.width===0) return; n++;
        const isLang=e.hasAttribute('data-lang');
        if(b.height<43.95||(isLang&&b.width<51.95)) bad.push((e.textContent.trim().slice(0,28)||e.className)+' '+b.width.toFixed(1)+'x'+b.height.toFixed(1));
      });
      return {interactive:n,under:bad,scrollW:document.documentElement.scrollWidth,clientW:document.documentElement.clientWidth};
    });
  }
  return res;
}
