import React,{useEffect,useMemo,useState} from 'react';
import {supabase,isCloudConfigured} from './supabase';
import {MENU,TABLES} from './menu';
import {ChefHat,ClipboardList,ShoppingBag,Plus,Minus,Check,ArrowLeftRight,Combine,Printer,RefreshCw,Utensils,Wifi,WifiOff} from 'lucide-react';

const money=n=>'₹'+Number(n||0).toFixed(0);
const uid=()=>crypto.randomUUID();
const initialOrders=[
 {id:'demo-1001',table:1,created_at:new Date().toISOString(),status:'new',items:[{id:'a1',menu_id:'p-chilli',name:'Paneer Chilli',qty:1,price:180,done:false},{id:'a2',menu_id:'veg-hakka',name:'Veg Hakka Noodles',qty:2,price:150,done:false}],notes:''}
];
function App(){
 const params=new URLSearchParams(location.search);
 const [page,setPage]=useState(params.get('view')||'menu');
 const [table,setTable]=useState(Math.min(TABLES,Math.max(1,Number(params.get('table')||1))));
 const [cart,setCart]=useState({});
 const [orders,setOrders]=useState(initialOrders);
 const [loading,setLoading]=useState(false);
 const [note,setNote]=useState('');
 const [notice,setNotice]=useState('');
 const [selected,setSelected]=useState([]);
 const [transferFrom,setTransferFrom]=useState(1);
 const [transferTo,setTransferTo]=useState(2);
 const [cashPaid,setCashPaid]=useState({});
 const [cloudError,setCloudError]=useState('');
 const cartItems=Object.entries(cart).filter(([,q])=>q>0).map(([id,qty])=>{const x=MENU.flatMap(c=>c.items).find(i=>i.id===id);return {...x,qty}});
 const total=cartItems.reduce((s,i)=>s+i.price*i.qty,0);
 const say=t=>{setNotice(t);setTimeout(()=>setNotice(''),2600)};
 async function refresh(){
   if(!isCloudConfigured)return;
   setLoading(true);
   const {data,error}=await supabase.from('orders').select('*').neq('status','paid').order('created_at',{ascending:true});
   if(error)setCloudError(error.message); else {setOrders(data||[]);setCloudError('');}
   setLoading(false);
 }
 useEffect(()=>{if(isCloudConfigured){refresh();const ch=supabase.channel('orders-live').on('postgres_changes',{event:'*',schema:'public',table:'orders'},refresh).subscribe();return()=>supabase.removeChannel(ch)}},[]);
 async function submitOrder(){
   if(!cartItems.length)return;
   const order={id:uid(),table,created_at:new Date().toISOString(),status:'new',items:cartItems.map(i=>({id:uid(),menu_id:i.id,name:i.name,qty:i.qty,price:i.price,done:false})),notes:note};
   if(isCloudConfigured){
     const {error}=await supabase.from('orders').insert(order);
     if(error){say('ऑर्डर पाठवताना अडचण: '+error.message);return;}
   } else setOrders(o=>[...o,order]);
   setCart({});setNote('');say('ऑर्डर किचनला पाठवली!');
 }
 async function updateOrder(order){
   if(isCloudConfigured){const {error}=await supabase.from('orders').update(order).eq('id',order.id);if(error){say(error.message);return;}}
   else setOrders(os=>os.map(o=>o.id===order.id?order:o));
 }
 async function finishOrder(order){
   const next={...order,status:'ready'};await updateOrder(next);
 }
 async function payOrder(order){
   if(isCloudConfigured){const {error}=await supabase.from('orders').update({status:'paid'}).eq('id',order.id);if(error)say(error.message);}
   else setOrders(os=>os.filter(o=>o.id!==order.id));
   say('बिल सेटल केले.');
 }
 async function transfer(){
   const list=orders.filter(o=>o.table===transferFrom);
   for(const o of list)await updateOrder({...o,table:transferTo});
   say(`टेबल ${transferFrom} वरील ऑर्डर टेबल ${transferTo} ला हलवली.`);
 }
 async function club(){
   const chosen=orders.filter(o=>selected.includes(o.id));
   if(chosen.length<2){say('किमान 2 ऑर्डर निवडा.');return;}
   const merged={id:uid(),table:chosen[0].table,created_at:new Date().toISOString(),status:chosen.every(o=>o.status==='ready')?'ready':'new',notes:'Clubbed: '+chosen.map(o=>'T'+o.table).join(', '),items:chosen.flatMap(o=>o.items.map(i=>({...i,id:uid(),source_table:o.table})))};
   if(isCloudConfigured){const {error}=await supabase.from('orders').insert(merged);if(error){say(error.message);return;}await supabase.from('orders').update({status:'paid'}).in('id',selected);}
   else setOrders(os=>[...os.filter(o=>!selected.includes(o.id)),merged]);
   setSelected([]);say('ऑर्डर एकत्र केल्या.');
 }
 const nav=[['menu','QR Menu',ShoppingBag],['kitchen','Kitchen',ChefHat],['cash','Cash Counter',ClipboardList]];
 return <div className="app">
  <header><div className="brand"><div className="logo">CK</div><div><b>CHILLI KING</b><small>ORDER MANAGEMENT</small></div></div><div className="status">{isCloudConfigured?<><Wifi size={16}/> Live Database</>:<><WifiOff size={16}/> Demo Mode</>}</div></header>
  <nav>{nav.map(([id,label,Icon])=><button key={id} className={page===id?'active':''} onClick={()=>{setPage(id);setSelected([])}}><Icon size={17}/>{label}</button>)}</nav>
  {!isCloudConfigured&&<div className="demo">DEMO MODE — सध्या ऑर्डर या ब्राउझरमध्येच सेव्ह होतात. वेगवेगळ्या मोबाईल/स्क्रीनवर Live Sync साठी Supabase सेटअप आवश्यक आहे.</div>}
  {cloudError&&<div className="error">{cloudError}</div>}
  {notice&&<div className="toast">{notice}</div>}
  {page==='menu'&&<main className="customer">
   <div className="hero"><span>WELCOME TO</span><h1>CHILLI KING</h1><p>Freshly made. Served hot.</p></div>
   <div className="tablepick"><label>तुमचा टेबल नंबर</label><select value={table} onChange={e=>setTable(+e.target.value)}>{Array.from({length:TABLES},(_,i)=><option value={i+1} key={i}>Table {i+1}</option>)}</select></div>
   {MENU.map(cat=><section className="menu-section" key={cat.category}><h2>{cat.category}</h2><div className="menu-grid">{cat.items.map(item=><article className="menu-item" key={item.id}><div><span className={item.veg?'veg':'nonveg'}>{item.veg?'●':'◆'}</span><b>{item.name}</b><strong>{money(item.price)}</strong></div><div className="qty"><button onClick={()=>setCart(c=>({...c,[item.id]:Math.max(0,(c[item.id]||0)-1)}))}><Minus size={15}/></button><span>{cart[item.id]||0}</span><button onClick={()=>setCart(c=>({...c,[item.id]:(c[item.id]||0)+1}))}><Plus size={15}/></button></div></article>)}</div></section>)}
   <section className="checkout"><h2>Your Order</h2>{cartItems.length?cartItems.map(i=><div className="cartline" key={i.id}><span>{i.name} × {i.qty}</span><b>{money(i.price*i.qty)}</b></div>):<p className="muted">मेनूमधून पदार्थ निवडा.</p>}<textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Special instructions (optional)"/><div className="grand"><span>Total</span><b>{money(total)}</b></div><button className="primary full" disabled={!cartItems.length} onClick={submitOrder}>Place Order <ShoppingBag size={18}/></button></section>
  </main>}
  {page==='kitchen'&&<main className="dashboard"><div className="dashhead"><div><span className="eyebrow">LIVE KITCHEN DISPLAY</span><h1>Kitchen Dashboard</h1><p>प्रत्येक पदार्थ तयार झाल्यावर Done करा.</p></div><button className="outline" onClick={refresh}><RefreshCw size={16}/> Refresh</button></div>
   <div className="order-grid">{orders.filter(o=>o.status!=='paid'&&o.status!=='ready').map(o=><article className="kitchen-card" key={o.id}><div className="order-top"><div><span className="table-tag">TABLE {o.table}</span><small>{new Date(o.created_at).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</small></div><span className="pill new">NEW ORDER</span></div>{o.notes&&<p className="order-note">{o.notes}</p>}{o.items.map(item=><div className={'kitchen-item '+(item.done?'done':'')} key={item.id}><div><b>{item.name}</b><strong>× {item.qty}</strong>{item.source_table&&<small>From Table {item.source_table}</small>}</div><button onClick={()=>updateOrder({...o,items:o.items.map(x=>x.id===item.id?{...x,done:!x.done}:x)})}>{item.done?<><Check size={17}/> Done</>: 'Mark Done'}</button></div>)}<button className="primary full" disabled={!o.items.every(i=>i.done)} onClick={()=>finishOrder(o)}>Mark Order Ready <Check size={18}/></button></article>)}</div>
   {!orders.some(o=>o.status!=='paid'&&o.status!=='ready')&&<div className="empty"><ChefHat size={38}/><h3>सध्या नवीन ऑर्डर नाहीत</h3><p>नवीन ऑर्डर आली की इथे दिसेल.</p></div>}
   <h2 className="subhead">Ready Orders</h2><div className="ready-list">{orders.filter(o=>o.status==='ready').map(o=><div key={o.id}><b>Table {o.table}</b><span>{o.items.map(i=>`${i.name} ×${i.qty}`).join(' • ')}</span><span className="pill ready">READY</span></div>)}</div>
  </main>}
  {page==='cash'&&<main className="dashboard"><div className="dashhead"><div><span className="eyebrow">BILLING & TABLE CONTROL</span><h1>Cash Counter</h1><p>ऑर्डर एकत्र करा, टेबल बदला आणि बिल प्रिंट करा.</p></div><button className="outline" onClick={refresh}><RefreshCw size={16}/> Refresh</button></div>
   <section className="tool-panel"><div><h3><ArrowLeftRight size={18}/> Table Transfer</h3><div className="inline-controls"><select value={transferFrom} onChange={e=>setTransferFrom(+e.target.value)}>{Array.from({length:TABLES},(_,i)=><option value={i+1}>Table {i+1}</option>)}</select><span>→</span><select value={transferTo} onChange={e=>setTransferTo(+e.target.value)}>{Array.from({length:TABLES},(_,i)=><option value={i+1}>Table {i+1}</option>)}</select><button className="outline" onClick={transfer}>Transfer</button></div></div><div><h3><Combine size={18}/> Club Orders</h3><p className="muted">खालील ऑर्डर निवडून एकत्र करा.</p><button className="outline" disabled={selected.length<2} onClick={club}>Combine {selected.length} Orders</button></div></section>
   <div className="bill-grid">{orders.filter(o=>o.status!=='paid').map(o=><article className="bill-card" key={o.id}><div className="bill-head"><label><input type="checkbox" checked={selected.includes(o.id)} onChange={e=>setSelected(s=>e.target.checked?[...s,o.id]:s.filter(x=>x!==o.id))}/> <b>Table {o.table}</b></label><span className={'pill '+(o.status==='ready'?'ready':'new')}>{o.status==='ready'?'READY':'IN KITCHEN'}</span></div><small>{new Date(o.created_at).toLocaleString('en-IN')}</small>{o.items.map(i=><div className="bill-line" key={i.id}><span>{i.name} × {i.qty}</span><b>{money(i.price*i.qty)}</b></div>)}<div className="bill-total"><span>Total</span><b>{money(o.items.reduce((s,i)=>s+i.qty*i.price,0))}</b></div><div className="bill-actions"><button className="outline" onClick={()=>window.print()}><Printer size={16}/> Print Bill</button><button className="primary" onClick={()=>payOrder(o)}>Settle / Paid</button></div></article>)}</div>
   {!orders.length&&<div className="empty"><ClipboardList size={38}/><h3>सध्या ऑर्डर नाहीत</h3></div>}
  </main>}
  <footer>CHILLI KING · Sangli <span>•</span> {isCloudConfigured?'Connected to cloud':'Local preview'}</footer>
 </div>
}
export default App;
