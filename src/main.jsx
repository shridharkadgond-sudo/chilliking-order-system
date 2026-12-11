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
