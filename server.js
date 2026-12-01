require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'change-this-password';
const SESSION_SECRET = process.env.SESSION_SECRET || 'development-secret-change-me';
const DB_FILE = path.join(__dirname, 'data', 'enquiries.json');
app.use(express.json({limit:'30kb'}));
app.use(express.static(path.join(__dirname, 'public')));
function readDB(){ try{return JSON.parse(fs.readFileSync(DB_FILE,'utf8'));}catch{return [];} }
function writeDB(rows){fs.writeFileSync(DB_FILE,JSON.stringify(rows,null,2));}
// Lightweight token login for this starter. For production, use a proper auth provider/session system.
const tokens = new Set();
function adminOnly(req,res,next){ if(tokens.has(req.headers.authorization?.replace('Bearer ',''))) return next(); return res.status(401).json({error:'Please sign in as administrator.'}); }
app.post('/api/enquiries', (req,res)=>{
 const {studentName,phone,grade,subject,message}=req.body||{};
 if(!studentName||!phone||!grade) return res.status(400).json({error:'Name, phone and class/grade are required.'});
 const row={id:crypto.randomUUID(),studentName:String(studentName).trim().slice(0,100),phone:String(phone).trim().slice(0,30),grade:String(grade).trim().slice(0,50),subject:String(subject||'').trim().slice(0,100),message:String(message||'').trim().slice(0,1000),createdAt:new Date().toISOString(),status:'New'};
 const rows=readDB(); rows.unshift(row); writeDB(rows); res.status(201).json({message:'Enquiry submitted successfully! We will contact you soon.'});
});
app.post('/api/admin/login',(req,res)=>{
 const {password}=req.body||{}; if(password!==ADMIN_PASSWORD) return res.status(401).json({error:'Incorrect password.'});
 const token=crypto.createHmac('sha256',SESSION_SECRET).update(crypto.randomUUID()).digest('hex');tokens.add(token);res.json({token});
});
app.get('/api/admin/enquiries',adminOnly,(req,res)=>res.json(readDB()));
app.patch('/api/admin/enquiries/:id',adminOnly,(req,res)=>{const rows=readDB();const item=rows.find(x=>x.id===req.params.id);if(!item)return res.status(404).json({error:'Enquiry not found.'});if(['New','Contacted','Closed'].includes(req.body.status))item.status=req.body.status;writeDB(rows);res.json(item);});
app.delete('/api/admin/enquiries/:id',adminOnly,(req,res)=>{const rows=readDB();const next=rows.filter(x=>x.id!==req.params.id);if(next.length===rows.length)return res.status(404).json({error:'Enquiry not found.'});writeDB(next);res.json({message:'Deleted'});});
app.get('/api/health',(req,res)=>res.json({ok:true,service:'Gaurai Classes'}));
app.listen(PORT,()=>console.log(`Gaurai Classes running at http://localhost:${PORT}`));
