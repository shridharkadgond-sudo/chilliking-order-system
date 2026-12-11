import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
// Replace these sample entries with the exact Chilli King menu and prices.
export const MENU = [
  {category:'Starters', items:[
    {id:'p-chilli',name:'Paneer Chilli',price:180,veg:true},
    {id:'veg-crispy',name:'Veg Crispy',price:160,veg:true},
    {id:'chicken-crispy',name:'Chicken Crispy',price:220,veg:false}
  ]},
  {category:'Rice & Noodles', items:[
    {id:'veg-hakka',name:'Veg Hakka Noodles',price:150,veg:true},
    {id:'chicken-hakka',name:'Chicken Hakka Noodles',price:190,veg:false},
    {id:'veg-fried-rice',name:'Veg Fried Rice',price:150,veg:true}
  ]},
  {category:'Burgers',items:[
    {id:'veg-burger',name:'Veg Burger',price:99,veg:true},
    {id:'cheese-burger',name:'Cheese Burger',price:129,veg:true}
  ]},
  {category:'Pasta & Beverages',items:[
    {id:'white-pasta',name:'White Sauce Pasta',price:180,veg:true},
    {id:'cold-coffee',name:'Cold Coffee',price:110,veg:true},
    {id:'oreo-shake',name:'Oreo Milkshake',price:140,veg:true}
  ]}
];
export const TABLES = 10;
import { createClient } from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isCloudConfigured = Boolean(url && key);
export const supabase = isCloudConfigured ? createClient(url, key) : null;
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans','Noto Sans Devanagari',sans-serif;color:#f6f2eb;background:#111}*{box-sizing:border-box}body{margin:0;background:#111}button,select,textarea{font:inherit}button{cursor:pointer;border:0}.app{min-height:100vh;max-width:1500px;margin:auto}header{height:76px;padding:0 5%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #333;background:#171717}.brand{display:flex;align-items:center;gap:12px}.logo{width:42px;height:42px;border-radius:12px;background:#d93622;color:#fff;display:grid;place-items:center;font-weight:900;font-size:17px}.brand b{display:block;letter-spacing:2px;font-size:15px}.brand small{font-size:9px;color:#999;letter-spacing:2px}.status{font-size:12px;color:#bdbdbd;display:flex;align-items:center;gap:7px}nav{display:flex;gap:8px;padding:12px 5%;background:#171717;border-bottom:1px solid #333}nav button{background:transparent;color:#aaa;padding:11px 16px;border-radius:9px;display:flex;align-items:center;gap:8px;font-weight:600}nav button.active{background:#d93622;color:white}.demo,.error{margin:16px auto 0;width:90%;padding:12px 15px;border-radius:9px;background:#3a2b12;color:#ffd68a;font-size:12px}.error{background:#421e1e;color:#ffb4a8}.toast{position:fixed;z-index:10;top:90px;left:50%;transform:translateX(-50%);background:#f5eee4;color:#181818;padding:13px 20px;border-radius:10px;box-shadow:0 8px 30px #0008;font-weight:700}.customer{max-width:850px;margin:auto;padding:25px 20px 60px}.hero{text-align:center;padding:36px 15px 30px;background:linear-gradient(130deg,#3b1712,#171717);border:1px solid #54251c;border-radius:18px;margin-bottom:20px}.hero span,.eyebrow{color:#f18b56;font-size:11px;font-weight:800;letter-spacing:2px}.hero h1{font-size:clamp(32px,7vw,54px);margin:6px 0;color:#fff;letter-spacing:3px}.hero p{margin:0;color:#c9b8aa}.tablepick{display:flex;align-items:center;justify-content:space-between;background:#1d1d1d;padding:14px 16px;border-radius:12px;margin:16px 0 25px}.tablepick label{font-weight:700}.select,.tablepick select,select{background:#292929;color:#fff;border:1px solid #555;border-radius:8px;padding:10px}.menu-section{margin:25px 0}.menu-section h2{font-size:19px;border-bottom:1px solid #393939;padding-bottom:10px}.menu-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.menu-item{background:#1c1c1c;border:1px solid #333;border-radius:12px;padding:14px;display:flex;justify-content:space-between;gap:8px;align-items:center}.menu-item>div:first-child{display:grid;grid-template-columns:14px 1fr;gap:5px 7px;align-items:center}.menu-item b{font-size:14px}.menu-item strong{grid-column:2;color:#f5a16e}.veg{color:#39bd76;font-size:11px}.nonveg{color:#ed5a4a;font-size:11px}.qty{display:flex;align-items:center;gap:7px}.qty button{background:#343434;color:white;border-radius:7px;width:28px;height:28px;display:grid;place-items:center}.qty span{min-width:14px;text-align:center}.checkout{background:#1c1c1c;border:1px solid #444;border-radius:15px;padding:18px;margin-top:30px}.checkout h2{margin-top:0}.cartline,.grand{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #333}.muted{color:#999;font-size:13px}.checkout textarea{width:100%;margin-top:15px;min-height:65px;background:#292929;border:1px solid #444;border-radius:8px;padding:11px;color:white}.grand{font-size:19px;border:0;padding:15px 0}.grand b,.bill-total b{color:#ff9a68}.primary{background:#d93622;color:white;border-radius:9px;padding:11px 15px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:8px}.primary:disabled{opacity:.4;cursor:not-allowed}.full{width:100%;padding:14px}.dashboard{padding:30px 5% 60px}.dashhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:25px}.dashhead h1{font-size:30px;margin:5px 0}.dashhead p{color:#999;margin:0}.outline{background:#242424;border:1px solid #555;color:#eee;border-radius:9px;padding:10px 13px;display:inline-flex;align-items:center;gap:7px}.order-grid,.bill-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:16px}.kitchen-card,.bill-card{background:#1d1d1d;border:1px solid #393939;border-radius:14px;padding:16px}.order-top,.bill-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:13px}.order-top>div{display:flex;flex-direction:column;gap:5px}.table-tag{font-size:19px;font-weight:900}.order-top small,.bill-card small{color:#999}.pill{font-size:10px;letter-spacing:1px;padding:6px 9px;border-radius:20px;font-weight:800}.pill.new{background:#4b3216;color:#ffc36e}.pill.ready{background:#153d2a;color:#7ce0a5}.kitchen-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:15px 0;border-top:1px solid #393939}.kitchen-item>div{display:flex;flex-direction:column;gap:4px}.kitchen-item b{font-size:18px}.kitchen-item strong{font-size:23px;color:#ff9a68}.kitchen-item button{min-width:104px;background:#333;color:#fff;border-radius:8px;padding:10px;font-weight:700}.kitchen-item.done{opacity:.5}.kitchen-item.done button{background:#174b30;color:#9af0b8}.kitchen-card>.primary{margin-top:12px}.order-note{color:#ffcf8a;font-size:13px}.empty{text-align:center;padding:55px 10px;color:#888}.empty h3{color:#ddd}.subhead{margin:35px 0 12px}.ready-list>div{display:flex;align-items:center;gap:15px;padding:12px;background:#1c1c1c;border-radius:9px;margin:7px 0}.ready-list>div span:nth-child(2){flex:1;color:#bbb;font-size:13px}.tool-panel{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:20px}.tool-panel>div{background:#1d1d1d;border:1px solid #393939;border-radius:12px;padding:15px}.tool-panel h3{display:flex;align-items:center;gap:8px;margin:0 0 12px}.inline-controls{display:flex;gap:8px;align-items:center}.inline-controls select{min-width:0;flex:1}.bill-head label{display:flex;align-items:center;gap:9px;font-size:18px}.bill-head input{accent-color:#d93622;width:17px;height:17px}.bill-line{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid #333;font-size:14px}.bill-total{display:flex;justify-content:space-between;padding:14px 0;font-size:19px;font-weight:800}.bill-actions{display:flex;justify-content:space-between;gap:8px}.bill-actions button{flex:1}footer{text-align:center;color:#777;border-top:1px solid #333;padding:20px;font-size:11px;letter-spacing:1px}footer span{color:#d93622}@media(max-width:650px){header{padding:0 16px}nav{padding:9px 10px;justify-content:space-around}nav button{padding:10px 9px;font-size:12px}.customer{padding:15px 12px 40px}.menu-grid{grid-template-columns:1fr}.dashhead{align-items:flex-start;gap:12px}.dashhead h1{font-size:24px}.tool-panel{grid-template-columns:1fr}.dashboard{padding:22px 12px}.order-grid,.bill-grid{grid-template-columns:1fr}.ready-list>div{align-items:flex-start;flex-wrap:wrap}.ready-list>div span:nth-child(2){flex-basis:100%;order:3}}@media print{header,nav,.demo,.dashhead,.tool-panel,.bill-actions,footer{display:none!important}body,.app{background:white;color:black}.dashboard{padding:0}.bill-grid{display:block}.bill-card{break-inside:avoid;background:white;color:black;border:1px solid #aaa;margin:10px auto;max-width:320px}.bill-line{border-color:#ddd}.pill{border:1px solid #999;color:black!important;background:white!important}}
build-image version: 97f3482a3294ee84c6e06c1312f7b4e1efeb03ff (noble-new-builds)
buildbot version: c84936e30a6a1d964a97a785197040abba7f897e
Building with cache
Starting to prepare the repo for build
Preparing Git Reference refs/heads/main
Installing dependencies
mise by @jdx – installing 1 tool
mise ⇢ python@3.14.3  7ms · already installed
mise ████████████████ 1/1 · installed 0 tools · 1 already installed in 9ms
mise ~/.config/mise/config.toml tools: python@3.14.3
mise by @jdx – installing 1 tool
mise ⇢ ruby@3.4.13  6ms · already installed
mise ████████████████ 1/1 · installed 0 tools · 1 already installed in 7ms
mise ~/.config/mise/config.toml tools: ruby@3.4.13
mise by @jdx – installing 1 tool
mise ⇢ go@1.26.2  4ms · already installed
mise ████████████████ 1/1 · installed 0 tools · 1 already installed in 5ms
mise ~/.config/mise/config.toml tools: go@1.26.2
v24.24.0 is already installed.
Now using node v24.24.0 (npm v11.21.3)
Enabling Node.js Corepack
No npm workspaces detected
Installing npm packages using npm version 11.21.3
up to date in 1s
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   esbuild@0.25.12 (postinstall: node install.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
npm packages installed
Successfully installed dependencies
Detected 1 framework(s)
"vite" at version "6.4.6"
Starting build script
Section completed: initializing
Failed during stage 'building site': Build script returned non-zero exit code: 2
​
Netlify Build                                                 
────────────────────────────────────────────────────────────────
