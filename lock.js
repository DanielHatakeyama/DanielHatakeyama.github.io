// Encrypts home.private.html (never committed) into index.html.
// Password: ~/.config/homepage-password. After editing either one: node lock.js, then commit and push.
const fs=require('fs'),c=require('crypto'),os=require('os');
const pw=fs.readFileSync(os.homedir()+'/.config/homepage-password','utf8').trim();
if(pw.length<14)throw Error('Use at least 14 characters: anyone can download the locked page and guess offline');
const n=600000,salt=c.randomBytes(16),iv=c.randomBytes(12),k=c.pbkdf2Sync(pw,salt,n,32,'sha256'),e=c.createCipheriv('aes-256-gcm',k,iv);
const data=Buffer.concat([e.update(fs.readFileSync('home.private.html')),e.final(),e.getAuthTag()]);
const b=x=>x.toString('base64');
fs.writeFileSync('index.html',fs.readFileSync('login.html','utf8').replace('/*DATA*/null',()=>JSON.stringify({n,salt:b(salt),iv:b(iv),data:b(data)})));
console.log('Locked');
