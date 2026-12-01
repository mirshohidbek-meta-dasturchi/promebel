// Vercel Serverless Function: POST /api/order
const catalog = require('../data/products.json');
const rate = new Map();
const escapeHtml = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
module.exports = async (req, res) => {
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if (req.method !== 'POST') { res.setHeader('Allow','POST'); return res.status(405).json({ok:false,error:'Faqat POST so‘rovi ruxsat etiladi.'}); }
  const token=process.env.BOT_TOKEN, chatId=process.env.CHAT_ID;
  if(!token||!chatId) return res.status(500).json({ok:false,error:'Server sozlamalari to‘liq emas. Administrator bilan bog‘laning.'});
  const ip=(req.headers['x-forwarded-for']||'unknown').split(',')[0].trim(), now=Date.now();
  const recent=(rate.get(ip)||[]).filter(t=>now-t<60000);
  if(recent.length>=5) return res.status(429).json({ok:false,error:'Juda ko‘p so‘rov. Bir ozdan keyin urinib ko‘ring.'});
  recent.push(now); rate.set(ip,recent);
  try {
    const b=req.body||{};
    const name=String(b.name||'').trim(), phone=String(b.phone||'').trim(), address=String(b.address||'').trim();
    const payment=String(b.payment||''), note=String(b.note||'').trim();
    if(name.length<3||name.length>100||address.length<8||address.length>500||!/^(\+?[\d\s()\-]){9,20}$/.test(phone)||note.length>1000)
      return res.status(400).json({ok:false,error:'Ism, telefon yoki manzil ma’lumotlarini tekshiring.'});
    const allowed=['Naqd pul','Karta orqali','Yetkazilganda to‘lash'];
    if(!allowed.includes(payment)) return res.status(400).json({ok:false,error:'To‘lov usuli noto‘g‘ri.'});
    if(!Array.isArray(b.items)||b.items.length<1||b.items.length>20) return res.status(400).json({ok:false,error:'Mahsulotlar ro‘yxati noto‘g‘ri.'});
    let total=0, lines=[];
    for(const item of b.items){
      const id=Number(item.id), qty=Number(item.quantity), p=catalog.find(x=>x.id===id);
      if(!p||!Number.isInteger(qty)||qty<1||qty>30) return res.status(400).json({ok:false,error:'Mahsulot yoki miqdor noto‘g‘ri.'});
      total+=p.price*qty;
      lines.push(`🪑 ${escapeHtml(p.name)} — ${qty} dona × ${p.price.toLocaleString('uz-UZ')} so‘m`);
    }
    if(total<=0||total>1000000000) return res.status(400).json({ok:false,error:'Buyurtma summasi noto‘g‘ri.'});
    const message=[
      '🛒 <b>YANGI BUYURTMA — PROMEBEL</b>','',
      `👤 <b>Ism:</b> ${escapeHtml(name)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      `📍 <b>Manzil:</b> ${escapeHtml(address)}`,'',
      '<b>🪑 Mahsulotlar:</b>',...lines,'',
      `📦 <b>Jami mahsulot:</b> ${b.items.reduce((s,x)=>s+Number(x.quantity),0)} dona`,
      `💰 <b>Umumiy narx:</b> ${total.toLocaleString('uz-UZ')} so‘m`,
      `💳 <b>To‘lov usuli:</b> ${escapeHtml(payment)}`,
      `📝 <b>Izoh:</b> ${escapeHtml(note||'Yo‘q')}`
    ].join('\n');
    const tg=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chatId,text:message,parse_mode:'HTML',disable_web_page_preview:true})});
    const result=await tg.json();
    if(!tg.ok||!result.ok) return res.status(502).json({ok:false,error:'Telegramga yuborishda xatolik. Keyinroq qayta urinib ko‘ring.'});
    return res.status(200).json({ok:true});
  } catch(e) { return res.status(500).json({ok:false,error:'Serverda kutilmagan xatolik yuz berdi.'}); }
};
