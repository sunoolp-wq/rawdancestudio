// node make_pdf.js → 입회원서_v7.pdf + 미리보기 png
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.join(__dirname,'form.html'));await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:path.join(__dirname,'입회원서_v7.pdf'),format:'A4',printBackground:true,preferCSSPageSize:true});
await p.setViewportSize({width:794,height:1123});await p.screenshot({path:path.join(__dirname,'preview.png'),fullPage:true});await b.close();})();
