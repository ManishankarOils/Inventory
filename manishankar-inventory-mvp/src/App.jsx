
import React, { useEffect, useState } from 'react'

export default function App(){
  const [message, setMessage] = useState("Welcome to Manishankar Oils — Inventory MVP");
  const [data, setData] = useState(null);

  useEffect(()=>{
    const raw = localStorage.getItem('manishankar-inventory-mvp-v1');
    if(raw){
      try{
        const parsed = JSON.parse(raw);
        setData(parsed);
        setMessage("Demo loaded from browser storage. Use the real app to manage POs, SOs, and stock.");
      }catch(e){
        setMessage("Demo ready — no data found in browser storage. You can import a JSON export.");
      }
    } else {
      setMessage("Demo ready — no data found in browser storage. You can import a JSON export.");
    }
  },[]);

  return (
    <div style={{padding:20}}>
      <h1>{message}</h1>
      <p>This is a packaged demo you can run locally or deploy to free hosting (Vercel/Netlify).</p>
      <p>What I created for you:</p>
      <ul>
        <li>A single-file MVP React app (stored in the canvas) — full features: PO, SO, movements, stock snapshot, price book.</li>
        <li>This packaged project contains a lightweight starter that loads the saved demo state (if any) from your browser localStorage.</li>
      </ul>
      <h3>Next actions (pick one)</h3>
      <ol>
        <li><b>Run locally</b> — unzip, run <code>npm install</code>, then <code>npm run dev</code>. Open <code>http://localhost:5173</code>.</li>
        <li><b>Deploy to a free host</b> — I can give step-by-step instructions to publish it on Vercel (zero coding needed).</li>
        <li><b>Ask me to customize</b> — I will modify the MVP (add GST fields, combo packs, reports) and send a new zip.</li>
      </ol>
      <p>Tell me which option you prefer and I will guide you, step-by-step in plain language.</p>
      <hr/>
      <h3>Quick snapshot (if demo data present)</h3>
      {data ? (
        <div>
          <p><b>SKUs:</b> {data.skus?.map(s=>s.name).join(', ')}</p>
          <p><b>Total movements:</b> {data.movements?.length || 0}</p>
          <p><b>Purchase Orders:</b> {data.purchaseOrders?.length || 0}</p>
          <p><b>Sales Orders:</b> {data.salesOrders?.length || 0}</p>
        </div>
      ) : <p>No demo data loaded.</p>}
    </div>
  )
}
