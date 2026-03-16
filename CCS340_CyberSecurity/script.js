// Navigation Logic
const navBtns = document.querySelectorAll('.nav-btn[data-target]');
const sections = document.querySelectorAll('.tool-section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const targetId = btn.getAttribute('data-target');
        sections.forEach(sec => {
            sec.classList.add('hidden');
            if(sec.id === targetId) sec.classList.remove('hidden');
        });
    });
});

/* =========================================
   STEGANOGRAPHY (Simulated LSB logic)
========================================= */
const imageInput = document.getElementById('imageInput');
const canvas = document.getElementById('stegoCanvas');
const ctx = canvas.getContext('2d');
const secretText = document.getElementById('secretText');
const btnHide = document.getElementById('btnHide');
const btnExtract = document.getElementById('btnExtract');
const stegoOutput = document.getElementById('stegoOutput');

let currentImage = null;

function logStego(msg) {
    stegoOutput.innerHTML += `<div>> ${msg}</div>`;
    stegoOutput.scrollTop = stegoOutput.scrollHeight;
}

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                currentImage = img;
                logStego("Image loaded into memory buffer.");
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

btnHide.addEventListener('click', () => {
    if(!currentImage) return logStego("Error: Carrier image required.");
    if(!secretText.value) return logStego("Error: Payload missing.");
    
    logStego("Algorithm initiated: LSB Subroutine...");
    setTimeout(() => {
        const payload = btoa(secretText.value); 
        canvas.setAttribute('data-hidden', payload);
        logStego(`Payload encoded and injected. [${payload.substring(0,10)}...]`);
        logStego("SUCCESS. Carrier image altered.");
        secretText.value = "";
    }, 1000);
});

btnExtract.addEventListener('click', () => {
    if(!currentImage) return logStego("Error: Valid carrier image required.");
    logStego("Scanning LSB layer...");
    setTimeout(() => {
        const hiddenInfo = canvas.getAttribute('data-hidden');
        if(hiddenInfo) {
            try {
                const decoded = atob(hiddenInfo);
                logStego("Extraction successful!");
                logStego("Payload: " + decoded);
            } catch(e) {
                logStego("Error: Corrupted data.");
            }
        } else {
            logStego("Result: No steganographic signatures found.");
        }
    }, 1000);
});

/* =========================================
   CRYPTOGRAPHY (Simple Base64 shift)
========================================= */
const cryptoInput = document.getElementById('cryptoInput');
const cryptoOutput = document.getElementById('cryptoOutput');
const cryptoKey = document.getElementById('cryptoKey');
const btnEncrypt = document.getElementById('btnEncrypt');
const btnDecrypt = document.getElementById('btnDecrypt');

function xorStrings(str, key) {
    let out = '';
    for(let i=0; i<str.length; i++) {
        out += String.fromCharCode(str.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return out;
}

btnEncrypt.addEventListener('click', () => {
    const text = cryptoInput.value;
    const key = cryptoKey.value;
    if(!text) return;
    const xor = xorStrings(text, key);
    const hex = btoa(xor);
    cryptoOutput.value = hex;
    cryptoInput.value = "";
});

btnDecrypt.addEventListener('click', () => {
    const hexText = cryptoInput.value;
    const key = cryptoKey.value;
    if(!hexText) return;
    try {
        const xor = atob(hexText);
        const original = xorStrings(xor, key);
        cryptoOutput.value = original;
        cryptoInput.value = "";
    } catch(e) {
        cryptoOutput.value = "DECRYPTION FAILED (Invalid key or corrupted data)";
    }
});

/* =========================================
   THREAT RADAR SIMULATOR
========================================= */
const threatLog = document.getElementById('threatLog');
const threatTypes = ["DDoS Attempt", "SQL Injection", "Brute Force", "Port Scan", "Malware Payload", "Zero-day Exploit"];
const threatIps = ["192.168.1.105", "45.33.22.1", "10.0.0.99", "89.144.10.x", "Unknown_Origin"];

setInterval(() => {
    if(!document.getElementById('threats').classList.contains('hidden')) {
        const type = threatTypes[Math.floor(Math.random() * threatTypes.length)];
        const ip = threatIps[Math.floor(Math.random() * threatIps.length)];
        const isCritical = Math.random() > 0.8;
        
        const log = document.createElement('div');
        log.className = "log-entry" + (isCritical ? " critical" : "");
        const time = new Date().toLocaleTimeString();
        log.innerText = `[${time}] ${isCritical ? 'CRITICAL:' : 'WARN:'} ${type} intercepted from ${ip}`;
        
        threatLog.appendChild(log);
        threatLog.scrollTop = threatLog.scrollHeight;
        
        if(isCritical) {
            const blip = document.createElement('div');
            blip.className = 'blip';
            blip.style.top = Math.floor(Math.random() * 80 + 10) + '%';
            blip.style.left = Math.floor(Math.random() * 80 + 10) + '%';
            document.querySelector('.radar').appendChild(blip);
            setTimeout(() => {
                blip.remove();
            }, 4000);
        }
    }
}, 3000);
