import React, {useEffect, useState} from 'react';
import {supabase, isCloudConfigured} from './supabase';
import {MENU, TABLES} from './menu';
import {
  ChefHat, ClipboardList, ShoppingBag, Plus, Minus, Check,
  ArrowLeftRight, Combine, Printer, RefreshCw, Wifi, WifiOff,
  LogIn, LogOut, ShieldCheck
} from 'lucide-react';

const money = n => '₹' + Number(n || 0).toFixed(0);
const uid = () => crypto.randomUUID();

const initialOrders = [
  {
    id:'demo-1001',
    table:1,
    created_at:new Date().toISOString(),
    status:'new',
    items:[
      {id:'a1',menu_id:'p-chilli',name:'Paneer Chilli',qty:1,price:180,done:false},
      {id:'a2',menu_id:'veg-hakka',name:'Veg Hakka Noodles',qty:2,price:150,done:false}
    ],
    notes:''
  }
];

function App(){
  const params = new URLSearchParams(location.search);

  const [page,setPage] = useState('menu');
  const [table,setTable] = useState(
    Math.min(TABLES,Math.max(1,Number(params.get('table')||1)))
  );

  const [cart,setCart] = useState({});
  const [orders,setOrders] = useState(initialOrders);
  const [loading,setLoading] = useState(false);
  const [note,setNote] = useState('');
  const [notice,setNotice] = useState('');
  const [selected,setSelected] = useState([]);
  const [transferFrom,setTransferFrom] = useState(1);
  const [transferTo,setTransferTo] = useState(2);
  const [cloudError,setCloudError] = useState('');

  const [session,setSession] = useState(null);
  const [profile,setProfile] = useState(null);
  const [authLoading,setAuthLoading] = useState(true);
  const [loginOpen,setLoginOpen] = useState(params.get('login')==='1');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [loginError,setLoginError] = useState('');
  const [loginLoading,setLoginLoading] = useState(false);

  const isAdmin = profile?.role === 'admin';
  const isKitchen = profile?.role === 'kitchen';
  const isCash = profile?.role === 'cash';
  const isStaff = !!profile;

  const cartItems = Object.entries(cart)
    .filter(([,q])=>q>0)
    .map(([id,qty])=>{
      const x = MENU.flatMap(c=>c.items).find(i=>i.id===id);
      return x ? {...x,qty} : null;
    })
    .filter(Boolean);

  const total = cartItems.reduce((s,i)=>s+i.price*i.qty,0);

  function say(t){
    setNotice(t);
    setTimeout(()=>setNotice(''),3000);
  }

  // Load the logged-in user's role
  async function loadProfile(user){
    if(!user || !isCloudConfigured){
      setProfile(null);
      return;
    }

    const {data,error} = await supabase
      .from('profiles')
      .select('role,display_name')
      .eq('user_id',user.id)
      .maybeSingle();

    if(error || !data){
      setProfile(null);
      setSession(null);
      await supabase.auth.signOut();
      setLoginError('या खात्याला Role मिळालेला नाही.');
      return;
    }

    if(!['admin','kitchen','cash'].includes(data.role)){
      setProfile(null);
      setSession(null);
      await supabase.auth.signOut();
      setLoginError('या खात्याला प्रवेशाची परवानगी नाही.');
      return;
    }

    setProfile(data);
    setLoginOpen(false);
    setLoginError('');
    setPassword('');

    if(data.role==='admin') setPage('admin');
    if(data.role==='kitchen') setPage('kitchen');
    if(data.role==='cash') setPage('cash');
  }

  // Restore login session
  useEffect(()=>{
    if(!isCloudConfigured){
      setAuthLoading(false);
      return;
    }

    let alive = true;

    supabase.auth.getSession().then(async ({data})=>{
      if(!alive) return;

      const current = data.session;
      setSession(current);

      if(current?.user){
        await loadProfile(current.user);
      }

      if(alive) setAuthLoading(false);
    });

    const {data:{subscription}} =
      supabase.auth.onAuthStateChange((event,newSession)=>{
        if(!alive) return;

        setSession(newSession);

        if(!newSession){
          setProfile(null);
          setPage('menu');
        }else if(event==='SIGNED_IN'){
          setTimeout(()=>{
            if(alive) loadProfile(newSession.user);
          },0);
        }
      });

    return ()=>{
      alive=false;
      subscription.unsubscribe();
    };
  },[]);

  async function login(e){
    e.preventDefault();
    setLoginError('');

    if(!isCloudConfigured){
      setLoginError('Supabase Connection सेट केलेले नाही.');
      return;
    }

    setLoginLoading(true);

    const {data,error} = await supabase.auth.signInWithPassword({
      email:email.trim(),
      password
    });

    if(error){
      setLoginError('Login अयशस्वी. Email किंवा Password तपासा.');
      setLoginLoading(false);
      return;
    }

    setSession(data.session);
    await loadProfile(data.user);
    setLoginLoading(false);
  }

  async function logout(){
    const {error} = await supabase.auth.signOut();

    if(error){
      say('Logout करताना अडचण: '+error.message);
      return;
    }

    setSession(null);
    setProfile(null);
    setPage('menu');
    setLoginOpen(false);
    setSelected([]);
    setPassword('');
    say('Logout झाले.');
  }

  // Role-based navigation
  function goTo(id){
    if(!profile) return;

    if(isAdmin ||
      (isKitchen && id==='kitchen') ||
      (isCash && id==='cash')){
      setPage(id);
      setSelected([]);
    }
  }

  const cartNav = [
    ['menu','QR Menu',ShoppingBag]
  ];

  const staffNav = isAdmin
    ? [
        ['admin','Admin',ShieldCheck],
        ['menu','QR Menu',ShoppingBag],
        ['kitchen','Kitchen',ChefHat],
        ['cash','Cash Counter',ClipboardList]
      ]
    : isKitchen
      ? [['kitchen','Kitchen',ChefHat]]
      : isCash
        ? [['cash','Cash Counter',ClipboardList]]
        : [];

  // Load orders for authenticated staff
  async function refresh(){
    if(!isCloudConfigured || !session || !profile) return;

    setLoading(true);

    const {data,error} = await supabase
      .from('orders')
      .select('*')
      .neq('status','paid')
      .order('created_at',{ascending:true});

    if(error){
      setCloudError(error.message);
    }else{
      setOrders(data||[]);
      setCloudError('');
    }

    setLoading(false);
  }

  useEffect(()=>{
    if(!session || !profile || !isCloudConfigured) return;

    refresh();

    const channel = supabase
      .channel('orders-live')
      .on(
        'postgres_changes',
        {event:'*',schema:'public',table:'orders'},
        refresh
      )
      .subscribe();

    return ()=>supabase.removeChannel(channel);
  },[session?.user?.id,profile?.role]);

  // Customer places order
  async function submitOrder(){
    if(!cartItems.length) return;

    const order = {
      id:uid(),
      table,
      created_at:new Date().toISOString(),
      status:'new',
      items:cartItems.map(i=>({
        id:uid(),
        menu_id:i.id,
        name:i.name,
        qty:i.qty,
        price:i.price,
        done:false
      })),
      notes:note
    };

    if(isCloudConfigured){
      const {error} = await supabase.from('orders').insert(order);

      if(error){
        say('ऑर्डर पाठवताना अडचण: '+error.message);
        return;
      }
    }else{
      setOrders(o=>[...o,order]);
    }

    setCart({});
    setNote('');
    say('ऑर्डर किचनला पाठवली!');
  }

  async function updateOrder(order){
    if(!isStaff) return;

    if(isCloudConfigured){
      const {error} = await supabase
        .from('orders')
        .update(order)
        .eq('id',order.id);

      if(error){
        say(error.message);
        return false;
      }
    }else{
      setOrders(os=>os.map(o=>o.id===order.id?order:o));
    }

    return true;
  }

  // Kitchen actions
  async function finishOrder(order){
    if(!isKitchen && !isAdmin) return;

    await updateOrder({...order,status:'ready'});
  }

  // Cash Counter actions
  async function payOrder(order){
    if(!isCash && !isAdmin) return;

    if(isCloudConfigured){
      const {error} = await supabase
        .from('orders')
        .update({status:'paid'})
        .eq('id',order.id);

      if(error){
        say(error.message);
        return;
      }
    }else{
      setOrders(os=>os.filter(o=>o.id!==order.id));
    }

    say('बिल सेटल केले.');
  }

  async function transfer(){
    if(!isCash && !isAdmin) return;

    const list = orders.filter(o=>o.table===transferFrom);

    for(const o of list){
      const ok = await updateOrder({...o,table:transferTo});
      if(!ok) return;
    }

    say(`टेबल ${transferFrom} वरील ऑर्डर टेबल ${transferTo} ला हलवली.`);
  }

  async function club(){
    if(!isCash && !isAdmin) return;

    const chosen = orders.filter(o=>selected.includes(o.id));

    if(chosen.length<2){
      say('किमान 2 ऑर्डर निवडा.');
      return;
    }

    const merged = {
      id:uid(),
      table:chosen[0].table,
      created_at:new Date().toISOString(),
      status:chosen.every(o=>o.status==='ready')?'ready':'new',
      notes:'Clubbed: '+chosen.map(o=>'T'+o.table).join(', '),
      items:chosen.flatMap(o=>o.items.map(i=>({
        ...i,
        id:uid(),
        source_table:o.table
      })))
    };

    if(isCloudConfigured){
      const {error} = await supabase.from('orders').insert(merged);

      if(error){
        say(error.message);
        return;
      }

      const {error:paidError} = await supabase
        .from('orders')
        .update({status:'paid'})
        .in('id',selected);

      if(paidError){
        say(paidError.message);
        return;
      }
    }else{
      setOrders(os=>[
        ...os.filter(o=>!selected.includes(o.id)),
        merged
      ]);
    }

    setSelected([]);
    say('ऑर्डर एकत्र केल्या.');
  }

  if(authLoading){
    return (
      <div className="login-screen">
        <div className="login-box">
          <h2>CHILLI KING</h2>
          <p>Login तपासत आहे...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header>
        <div className="brand">
          <div className="logo">CK</div>
          <div>
            <b>CHILLI KING</b>
            <small>ORDER MANAGEMENT</small>
          </div>
        </div>

        <div className="header-actions">
          <div className="status">
            {isCloudConfigured
              ? <><Wifi size={16}/> Live Database</>
              : <><WifiOff size={16}/> Demo Mode</>}
          </div>

          {isStaff ? (
            <button className="header-button" onClick={logout}>
              <LogOut size={16}/> Logout
            </button>
          ) : (
            <button
              className="header-button"
              onClick={()=>setLoginOpen(v=>!v)}
            >
              <LogIn size={16}/> Staff Login
            </button>
          )}
        </div>
      </header>

      {isStaff && (
        <nav>
          {staffNav.map(([id,label,Icon])=>(
            <button
              key={id}
              className={page===id?'active':''}
              onClick={()=>goTo(id)}
            >
              <Icon size={17}/>{label}
            </button>
          ))}
        </nav>
      )}

      {!isCloudConfigured && (
        <div className="demo">
          DEMO MODE — Live Orders साठी Supabase सेटअप आवश्यक आहे.
        </div>
      )}

      {cloudError && <div className="error">{cloudError}</div>}
      {notice && <div className="toast">{notice}</div>}

      {/* STAFF LOGIN */}
      {loginOpen && !isStaff && (
        <main className="login-screen">
          <form className="login-box" onSubmit={login}>
            <div className="login-logo">CK</div>
            <span className="eyebrow">STAFF ACCESS</span>
            <h1>Staff Login</h1>
            <p className="muted">
              तुमचा Login Email आणि Password टाका.
            </p>

            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={e=>setEmail(e.target.value)}
              placeholder="Enter email"
              autoComplete="username"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e=>setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />

            {loginError && <div className="error">{loginError}</div>}

            <button
              className="primary full"
              disabled={loginLoading}
              type="submit"
            >
              {loginLoading?'Logging in...':'Login'}
            </button>

            <button
              type="button"
              className="outline login-back"
              onClick={()=>{
                setLoginOpen(false);
                setLoginError('');
              }}
            >
              Back to Menu
            </button>
          </form>
        </main>
      )}

      {/* CUSTOMER MENU */}
      {!loginOpen && !isStaff && (
        <main className="customer">
          <div className="hero">
            <span>WELCOME TO</span>
            <h1>CHILLI KING</h1>
            <p>Freshly made. Served hot.</p>
          </div>

          <div className="tablepick">
            <label>तुमचा टेबल नंबर</label>
            <select
              value={table}
              onChange={e=>setTable(+e.target.value)}
            >
              {Array.from({length:TABLES},(_,i)=>(
                <option value={i+1} key={i}>Table {i+1}</option>
              ))}
            </select>
          </div>

          {MENU.map(cat=>(
            <section className="menu-section" key={cat.category}>
              <h2>{cat.category}</h2>
              <div className="menu-grid">
                {cat.items.map(item=>(
                  <article className="menu-item" key={item.id}>
                    <div>
                      <span className={item.veg?'veg':'nonveg'}>
                        {item.veg?'●':'◆'}
                      </span>
                      <b>{item.name}</b>
                      <strong>{money(item.price)}</strong>
                    </div>

                    <div className="qty">
                      <button onClick={()=>setCart(c=>({
                        ...c,
                        [item.id]:Math.max(0,(c[item.id]||0)-1)
                      }))}>
                        <Minus size={15}/>
                      </button>

                      <span>{cart[item.id]||0}</span>

                      <button onClick={()=>setCart(c=>({
                        ...c,
                        [item.id]:(c[item.id]||0)+1
                      }))}>
                        <Plus size={15}/>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="checkout">
            <h2>Your Order</h2>

            {cartItems.length
              ? cartItems.map(i=>(
                  <div className="cartline" key={i.id}>
                    <span>{i.name} × {i.qty}</span>
                    <b>{money(i.price*i.qty)}</b>
                  </div>
                ))
              : <p className="muted">मेनूमधून पदार्थ निवडा.</p>}

            <textarea
              value={note}
              onChange={e=>setNote(e.target.value)}
              placeholder="Special instructions (optional)"
            />

            <div className="grand">
              <span>Total</span>
              <b>{money(total)}</b>
            </div>

            <button
              className="primary full"
              disabled={!cartItems.length}
              onClick={submitOrder}
            >
              Place Order <ShoppingBag size={18}/>
            </button>
          </section>
        </main>
      )}

      {/* ADMIN DASHBOARD */}
      {isAdmin && page==='admin' && (
        <main className="dashboard">
          <div className="dashhead">
            <div>
              <span className="eyebrow">ADMIN CONTROL</span>
              <h1>Admin Dashboard</h1>
              <p>Welcome, {profile.display_name || 'Admin'}</p>
            </div>

            <button className="outline" onClick={refresh}>
              <RefreshCw size={16}/> Refresh
            </button>
          </div>

          <div className="admin-grid">
            <button
              className="admin-tile"
              onClick={()=>goTo('menu')}
            >
              <ShoppingBag size={30}/>
              <b>QR Menu</b>
              <span>Customer Menu पाहा</span>
            </button>

            <button
              className="admin-tile"
              onClick={()=>goTo('kitchen')}
            >
              <ChefHat size={30}/>
              <b>Kitchen Dashboard</b>
              <span>Kitchen Orders पाहा</span>
            </button>

            <button
              className="admin-tile"
              onClick={()=>goTo('cash')}
            >
              <ClipboardList size={30}/>
              <b>Cash Counter</b>
              <span>Billing आणि Table Control</span>
            </button>
          </div>

          <h2 className="subhead">System Information</h2>
          <div className="admin-info">
            <p><b>Login:</b> {session?.user?.email}</p>
            <p><b>Role:</b> Administrator</p>
            <p><b>Database:</b> {isCloudConfigured?'Connected':'Demo Mode'}</p>
            <p><b>Active Orders:</b> {orders.length}</p>
          </div>
        </main>
      )}

      {/* KITCHEN DASHBOARD */}
      {isKitchen && page==='kitchen' && (
        <main className="dashboard">
          <div className="dashhead">
            <div>
              <span className="eyebrow">LIVE KITCHEN DISPLAY</span>
              <h1>Kitchen Dashboard</h1>
              <p>प्रत्येक पदार्थ तयार झाल्यावर Done करा.</p>
            </div>

            <button className="outline" onClick={refresh}>
              <RefreshCw size={16}/> Refresh
            </button>
          </div>

          <div className="order-grid">
            {orders.filter(o=>o.status!=='paid'&&o.status!=='ready').map(o=>(
              <article className="kitchen-card" key={o.id}>
                <div className="order-top">
                  <div>
                    <span className="table-tag">TABLE {o.table}</span>
                    <small>
                      {new Date(o.created_at).toLocaleTimeString('en-IN',{
                        hour:'2-digit',minute:'2-digit'
                      })}
                    </small>
                  </div>
                  <span className="pill new">NEW ORDER</span>
                </div>

                {o.notes && <p className="order-note">{o.notes}</p>}

                {o.items.map(item=>(
                  <div
                    className={'kitchen-item '+(item.done?'done':'')}
                    key={item.id}
                  >
                    <div>
                      <b>{item.name}</b>
                      <strong>× {item.qty}</strong>
                      {item.source_table && (
                        <small>From Table {item.source_table}</small>
                      )}
                    </div>

                    <button
                      onClick={()=>updateOrder({
                        ...o,
                        items:o.items.map(x=>
                          x.id===item.id
                            ? {...x,done:!x.done}
                            : x
                        )
                      })}
                    >
                      {item.done
                        ? <><Check size={17}/> Done</>
                        : 'Mark Done'}
                    </button>
                  </div>
                ))}

                <button
                  className="primary full"
                  disabled={!o.items.every(i=>i.done)}
                  onClick={()=>finishOrder(o)}
                >
                  Mark Order Ready <Check size={18}/>
                </button>
