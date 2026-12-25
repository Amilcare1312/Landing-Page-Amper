// Gera as artes 1080x1350 dos posts: node marketing/gerar-artes.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', 'ebook');
const b64 = f => fs.readFileSync(path.join(root, f)).toString('base64');
const logo = `data:image/png;base64,${b64('img/amper-logo-branca.png')}`;
const font = (n, f) => `@font-face{font-family:'${n}';src:url(data:font/woff2;base64,${b64('fonts/' + f)})}`;
const posts = [
  ['01-solar-residencial', 'Energia solar', 'Antes do preço, pergunte quem vai projetar.', 'Sistema dimensionado para o seu consumo, com responsabilidade técnica.'],
  ['02-spda', 'Laudo de SPDA', 'Seu para-raios ainda protege o prédio?', 'Inspeção e laudo conforme a NBR 5419.'],
  ['03-icms', 'Crédito de ICMS', 'Sua indústria aproveita o ICMS da conta de luz?', 'O laudo técnico mede quanto da energia vai para a produção.'],
  ['04-termografia', 'Inspeção termográfica', 'O aquecimento aparece antes da parada.', 'Encontre pontos quentes nos quadros com a instalação em funcionamento.'],
  ['05-solar-comercial', 'Solar para empresas', 'A conta de luz pesa no custo fixo?', 'Projeto fotovoltaico a partir do consumo real da sua empresa.'],
  ['06-projetos', 'Projetos elétricos', 'Vai ampliar a empresa? Confira a elétrica antes.', 'Projetos elétricos comerciais e industriais.'],
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [nome, tag, titulo, sub] of posts) {
    await p.setContent(`<meta charset="utf-8"><style>${font('T', 'BricolageGrotesque.woff2')}${font('C', 'Figtree.woff2')}
body{margin:0;width:1080px;height:1350px;background:#0A3B30;color:#fff;font-family:C;padding:90px;box-sizing:border-box;display:flex;flex-direction:column}
.tag{align-self:flex-start;background:#F7A21B;color:#0A3B30;font-size:34px;font-weight:700;padding:14px 30px;border-radius:40px}
h1{font-family:T;font-size:100px;line-height:1.08;margin:100px 0 44px}
p{font-size:42px;line-height:1.4;color:#DCEDE5;margin:0}
footer{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font-size:34px}
img{width:200px}</style>
<div class="tag">${tag}</div><h1>${titulo}</h1><p>${sub}</p>
<footer><div>WhatsApp<br><b style="font-size:46px">(48) 98802-4167</b></div><img src="${logo}"></footer>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, 'artes', nome + '.jpg'), quality: 92 });
  }
  await b.close();
})();
