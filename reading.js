// Common reading controls for the 17 calligraphy entries.
(() => {
  const root = document.querySelector('.page');
  const nav = root.querySelector('.topnav');
  const control = (name, action) => {
    const button=document.createElement('button');
    button.type='button'; button.textContent=name; button.onclick=action;
    nav.append(button); return button;
  };
  const pair = (name,key) => {
    const b=control(name,()=>b.setAttribute('aria-pressed',root.classList.toggle(key)));
    b.setAttribute('aria-pressed','false');
  };
  if(root.querySelector('.reader__note')) pair('只读原文','original-only');
  pair('大字','large-type');
  const gallery=root.querySelector('.gallery');
  if(gallery){
    control('看图版',()=>gallery.scrollIntoView());
    const grid=control('单列',()=>{
      const wide=gallery.classList.toggle('wide-plates');
      grid.setAttribute('aria-pressed',wide);
      grid.textContent=wide?'多列':'单列';
      gallery.scrollIntoView();
    });
    grid.setAttribute('aria-pressed','false');
  }
  const roll=root.querySelector('.scroll');
  if(roll){
    control('读卷',()=>roll.scrollIntoView());
    const index=document.createElement('nav');
    index.className='read-step';index.setAttribute('aria-label','卷轴选字');
    index.innerHTML='<button aria-label="上一字">← 上一字</button><output>点字读释文</output><button aria-label="下一字">下一字 →</button>';
    roll.before(index);
    const [prev,next]=index.querySelectorAll('button'), out=index.querySelector('output');
    const letters=[...roll.querySelectorAll('.yfj-ch')];
    let pos=-1;
    function mark(){
      pos=letters.indexOf(roll.querySelector('.yfj-ch--active'));
      prev.disabled=pos<1;next.disabled=pos===letters.length-1;
      out.textContent=pos<0?'点字读释文':(pos+1)+' / '+letters.length;
    }
    function step(by){
      const letter=letters[pos+by];if(!letter)return;
      letter.click();letter.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    prev.onclick=()=>step(-1);next.onclick=()=>step(1);
    roll.addEventListener('click',mark);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')mark()});
    mark();
  }
})();
