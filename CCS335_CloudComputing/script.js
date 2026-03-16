// Initial Data Mockups
let instances = [
    { id: 'i-0x1a2b', name: 'Web Server Prod', type: 't3.medium', status: 'running', cpu: 45 },
    { id: 'i-0x3c4d', name: 'Database Primary', type: 'm5.large', status: 'running', cpu: 78 },
    { id: 'i-0x5e6f', name: 'Cache Node', type: 't3.small', status: 'running', cpu: 22 },
    { id: 'i-0x7g8h', name: 'Worker Process', type: 'c5.large', status: 'stopped', cpu: 0 },
];

let baseCostRate = 245.50; // monthly so far
let liveUsageData = Array.from({length: 12}, () => Math.floor(Math.random() * 80) + 10);

// Elements
const tableBody = document.getElementById('instancesTableBody');
const totalCostEl = document.getElementById('totalCost');
const activeInstancesEl = document.getElementById('activeInstances');
const cpuUsageEl = document.getElementById('cpuUsage');
const cpuBarEl = document.getElementById('cpuBar');
const networkChartEl = document.getElementById('networkChart');
const liveChartEl = document.getElementById('liveChart');
const provisionBtn = document.getElementById('provisionBtn');

// Render Instances Table
function renderTable() {
    tableBody.innerHTML = '';
    let activeCount = 0;
    let totalCpu = 0;

    instances.forEach((inst, index) => {
        if (inst.status === 'running') {
            activeCount++;
            totalCpu += inst.cpu;
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="font-weight: 500;">${inst.name}</div>
                <div style="font-size: 12px; color: var(--text-muted);">${inst.id}</div>
            </td>
            <td>${inst.type}</td>
            <td><span class="status ${inst.status}">${inst.status === 'running' ? 'Running' : 'Stopped'}</span></td>
            <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 50px; background: var(--bg-dark); height: 4px; border-radius: 2px;">
                        <div style="width: ${inst.cpu}%; background: ${inst.cpu > 70 ? 'var(--danger)' : 'var(--accent-blue)'}; height: 100%; border-radius: 2px;"></div>
                    </div>
                    <span style="font-size: 13px;">${inst.cpu}%</span>
                </div>
            </td>
            <td>
                <button class="action-btn ${inst.status === 'running' ? 'stop' : ''}" onclick="toggleInstance(${index})">
                    ${inst.status === 'running' ? 'Stop' : 'Start'}
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Update Top Stats
    activeInstancesEl.innerText = activeCount;
    let avgCpu = activeCount === 0 ? 0 : Math.round(totalCpu / activeCount);
    cpuUsageEl.innerText = avgCpu;
    cpuBarEl.style.width = `${avgCpu}%`;
    cpuBarEl.style.background = avgCpu > 75 ? 'var(--danger)' : 'linear-gradient(90deg, var(--accent-blue), #8b5cf6)';
}

// Toggle Instance State
window.toggleInstance = function(index) {
    if (instances[index].status === 'running') {
        instances[index].status = 'stopped';
        instances[index].cpu = 0;
    } else {
        instances[index].status = 'running';
        instances[index].cpu = Math.floor(Math.random() * 40) + 10;
    }
    renderTable();
}

// Provision New Instance
provisionBtn.addEventListener('click', () => {
    const types = ['t3.micro', 't3.medium', 'c5.large', 'm5.large'];
    const randomType = types[Math.floor(Math.random() * types.length)];
    const newId = 'i-0x' + Math.random().toString(16).substr(2, 4);
    
    instances.push({
        id: newId,
        name: `New Server ${instances.length + 1}`,
        type: randomType,
        status: 'running',
        cpu: Math.floor(Math.random() * 50) + 10
    });
    
    // Add pop animation effect
    provisionBtn.innerText = 'Provisioned!';
    provisionBtn.style.backgroundColor = 'var(--success)';
    setTimeout(() => {
        provisionBtn.innerText = '+ Provision Instance';
        provisionBtn.style.backgroundColor = 'var(--accent-blue)';
    }, 1500);

    renderTable();
});

// Render Network Sparkline
function renderSparkline() {
    networkChartEl.innerHTML = '';
    for(let i=0; i<15; i++) {
        const bar = document.createElement('div');
        bar.className = 'spark-bar';
        bar.style.height = `${Math.floor(Math.random() * 100)}%`;
        networkChartEl.appendChild(bar);
    }
}

// Render Live Chart (Simulating Usage over time)
function renderLiveChart() {
    liveChartEl.innerHTML = '';
    liveUsageData.forEach(val => {
        const col = document.createElement('div');
        col.className = 'chart-col';
        col.style.height = `${val}%`;
        col.setAttribute('data-val', val + '%');
        liveChartEl.appendChild(col);
    });
}

// Simulation loop
setInterval(() => {
    // Increment cost based on active instances
    const activeRunning = instances.filter(i => i.status === 'running').length;
    if (activeRunning > 0) {
        baseCostRate += (activeRunning * 0.01);
        totalCostEl.innerText = baseCostRate.toFixed(2);
    }

    // Jiggle CPU values slightly
    instances.forEach(inst => {
        if(inst.status === 'running') {
            let change = Math.floor(Math.random() * 7) - 3; // -3 to +3
            inst.cpu = Math.max(0, Math.min(100, inst.cpu + change));
        }
    });

    // Update live chart data
    liveUsageData.shift();
    let nextVal = Math.floor(Math.random() * 60) + (activeRunning * 10);
    liveUsageData.push(Math.min(100, nextVal));

    // Re-render
    renderTable();
    renderLiveChart();
    
    // Animate sparkline randomly
    if(Math.random() > 0.5) renderSparkline();
    
}, 2000);

// Init
renderTable();
renderSparkline();
renderLiveChart();
