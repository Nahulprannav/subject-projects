// Elements
const packetBody = document.getElementById('packetBody');
const ppsValue = document.getElementById('ppsValue');
const btnPause = document.getElementById('btnPause');
const alertBanner = document.getElementById('alertBanner');
const threatsBlocked = document.getElementById('threatsBlocked');
const idsLogs = document.getElementById('idsLogs');

let isPaused = false;
let packetCount = 0;
let threatsCount = 34;

btnPause.addEventListener('click', () => {
    isPaused = !isPaused;
    btnPause.innerText = isPaused ? 'Resume' : 'Pause';
    btnPause.classList.toggle('btn-outline');
    if(isPaused) {
        btnPause.style.background = 'var(--brand)';
        btnPause.style.color = '#fff';
    } else {
        btnPause.style.background = '';
    }
});

// Network Data Generators
const ips = ["192.168.1.10", "192.168.1.55", "10.0.0.5", "172.16.0.4", "8.8.8.8", "104.21.44.11"];
const protos = [
    { name: 'TCP', class: 'tcp', ports: [80, 443, 22, 3306] },
    { name: 'UDP', class: 'udp', ports: [53, 123, 161] },
    { name: 'ICMP', class: 'icmp', ports: [0] }
];

function getRandomIp() { return ips[Math.floor(Math.random() * ips.length)]; }

function addLog(msg, type = 'normal') {
    const log = document.createElement('div');
    log.className = `log-item ${type}`;
    const time = new Date().toISOString().split('T')[1].slice(0, 11);
    log.innerText = `[${time}] ${msg}`;
    idsLogs.appendChild(log);
    idsLogs.scrollTop = idsLogs.scrollHeight;
}

function generatePacket() {
    if (isPaused) return;

    const source = getRandomIp();
    const dest = getRandomIp();
    const protoObj = protos[Math.floor(Math.random() * protos.length)];
    const port = protoObj.ports[Math.floor(Math.random() * protoObj.ports.length)];
    const length = Math.floor(Math.random() * 1500) + 40;
    
    // Simulate anomaly (DDoS or Port Scan)
    const isAnomaly = Math.random() > 0.95;
    
    let infoStr = `${port} > ${Math.floor(Math.random()*60000)+1024} Len=${length}`;
    if(protoObj.name === 'ICMP') infoStr = 'Echo (ping) request';
    
    if (isAnomaly) {
        infoStr = `[MALFORMED] Attempted exploit sig#8821`;
        if(!isPaused) {
            triggerAlert(source, dest);
        }
    }

    const tr = document.createElement('tr');
    tr.className = isAnomaly ? 'row-malicious' : `row-${protoObj.class}`;
    
    const time = new Date().toISOString().split('T')[1].slice(0, 11);

    tr.innerHTML = `
        <td>${time}</td>
        <td>${source}</td>
        <td>${dest}</td>
        <td><span class="badge-proto badge-${protoObj.class}">${protoObj.name}</span></td>
        <td>${length}</td>
        <td style="${isAnomaly ? 'color: var(--danger); font-weight: bold;' : ''}">${infoStr}</td>
    `;

    packetBody.prepend(tr);
    
    // Keep max 50 rows
    if(packetBody.children.length > 50) {
        packetBody.lastChild.remove();
    }

    packetCount++;
}

window.dismissAlert = () => {
    alertBanner.classList.add('hidden');
};

function triggerAlert(src, dst) {
    alertBanner.classList.remove('hidden');
    document.getElementById('alertTitle').innerText = "IDS Rule Triggered: Signature Match";
    document.getElementById('alertDesc').innerText = `Malicious packet dropped from ${src} targeting ${dst}.`;
    
    threatsCount++;
    threatsBlocked.innerText = threatsCount;
    
    addLog(`[IDS] Blocked malicious traffic from ${src}`, 'alert');
    
    // Flash the node
    const threatNode = document.querySelector('.threat-node');
    threatNode.style.animation = 'none';
    setTimeout(() => threatNode.style.animation = 'pulseDanger 0.5s', 10);
    
    // Hide alert automatically after 5s
    setTimeout(() => dismissAlert(), 5000);
}

// PPS updating loop
setInterval(() => {
    if(!isPaused) {
        ppsValue.innerText = (1200 + Math.floor(Math.random() * 300)).toLocaleString();
        document.getElementById('activeConns').innerText = (800 + Math.floor(Math.random() * 150)).toLocaleString();
    }
}, 1000);

// Fast packet loop
setInterval(generatePacket, 150);
