// Vercel serverless API. Requires RESEND_API_KEY, RESEND_FROM_EMAIL,
// META_WHATSAPP_TOKEN, META_PHONE_NUMBER_ID, META_TEMPLATE_NAME and
// META_TEMPLATE_LANGUAGE. Create an approved WhatsApp template with one
// {{1}} variable for the order summary. No secret keys in browser code.
const prices={turmeric:{'100 g':48,'200 g':95},coriander:{'100 g':46,'200 g':90},chilli:{'100 g':67,'200 g':132},pepper:{'100 g':182}};
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 try{
 const x=req.body||{};
 if(!x.name||!x.phone||!x.email||!x.address||!Array.isArray(x.items)||!x.items.length||x.items.length>30)return res.status(400).json({error:'Missing or invalid order details'});
 if(JSON.stringify(x).length>15000)return res.status(413).json({error:'Order too large'});
 let total=0;const lines=[];
 for(const i of x.items){const unit=prices[i.id]?.[i.size];if(!unit||!Number.isInteger(i.qty)||i.qty<1||i.qty>99)return res.status(400).json({error:'Invalid cart item'});total+=unit*i.qty;lines.push(`${i.id} ${i.size} x ${i.qty}: INR ${unit*i.qty}`)}
 const orderId='SIL-'+Date.now().toString(36).toUpperCase();
 const summary=`Order ${orderId}\nCustomer: ${x.name}\nMobile: ${x.phone}\nEmail: ${x.email}\nAddress: ${x.address}\n${lines.join('\n')}\nProducts total: INR ${total}\nDelivery: ${total>=499?'Free':'INR 49'}\nOrder total: INR ${total+(total>=499?0:49)}\nPAYMENT NOT VERIFIED — verify before dispatch.`;
 const required=['RESEND_API_KEY','RESEND_FROM_EMAIL','META_WHATSAPP_TOKEN','META_PHONE_NUMBER_ID','META_TEMPLATE_NAME'];
 if(required.some(k=>!process.env[k]))return res.status(503).json({error:'Automatic notifications are not configured on the server'});
 const [email,whatsapp]=await Promise.allSettled([
 fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.RESEND_FROM_EMAIL,to:['care@siloti.in'],subject:`New Siloti order ${orderId} — payment unverified`,text:summary})}),
 fetch(`https://graph.facebook.com/v22.0/${process.env.META_PHONE_NUMBER_ID}/messages`,{method:'POST',headers:{Authorization:`Bearer ${process.env.META_WHATSAPP_TOKEN}`,'Content-Type':'application/json'},body:JSON.stringify({messaging_product:'whatsapp',to:'918810680691',type:'template',template:{name:process.env.META_TEMPLATE_NAME,language:{code:process.env.META_TEMPLATE_LANGUAGE||'en'},components:[{type:'body',parameters:[{type:'text',text:summary.slice(0,900)}]}]}})})
 ]);
 const ok=async p=>p.status==='fulfilled'&&p.value.ok;
 const emailOk=await ok(email),whatsappOk=await ok(whatsapp);
 if(!emailOk||!whatsappOk){console.error('Notification failure',orderId,email.status==='fulfilled'?await email.value.text():email.reason,whatsapp.status==='fulfilled'?await whatsapp.value.text():whatsapp.reason);return res.status(502).json({error:'One or more notifications could not be delivered. Please contact Siloti to confirm your order.'})}
 return res.status(200).json({orderId,status:'awaiting_payment_verification'});
 }catch(e){console.error(e);return res.status(500).json({error:'Could not process order'})}
}
