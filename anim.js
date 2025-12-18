(function(){
    function uuidv4() {
        return 'xxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = Math.random() * 16 | 0;
            return r.toString(16);
        }) + Date.now().toString(16);
    }

    function $(sel, root=document) { return root.querySelector(sel); }
    function create(tag, cls){ let e=document.createElement(tag); if(cls) e.className=cls; return e; }

    const LS_KEY = 'lw5_events_batch';

    const State = {
        runId: null,
        seq: 0,
        stepInterval: 40,
        running: false,
        x: 0, y: 0,
        dirIndex: 0,
        stepSize: 1,
        bounds: { width: 0, height: 0, centerX: 0, centerY: 0 },
        animEl: null,
        ballEl: null,
        visitedQuads: new Set()
    };

    function pushLocal(eventObj) {
        let arr = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
        arr.push(eventObj);
        localStorage.setItem(LS_KEY, JSON.stringify(arr));
    }

    async function pushImmediate(eventObj) {
        try {
            const res = await fetch('save_event.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(eventObj)
            });
            const json = await res.json();
            return json;
        } catch (e) {
            console.error('Immediate save error', e);
            return null;
        }
    }

    async function sendBatchToServer(runId) {
        const batch = arr.filter(it => it.run_id === runId);
        if (!batch.length) return null;
        try {
            const res = await fetch('save_batch.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ run_id: runId, events: batch })
            });
            const json = await res.json();
            const remaining = arr.filter(it => it.run_id !== runId);
            localStorage.setItem(LS_KEY, JSON.stringify(remaining));
            return json;
        } catch (e) {
            console.error('Batch save error', e);
            return null;
        }
    }

    async function addEvent(actionText) {
        State.seq += 1;
        const clientTime = (new Date()).toISOString();
        const ev = {
            run_id: State.runId,
            seq_no: State.seq,
            client_time: clientTime,
            message: actionText
        };
        await pushImmediate(Object.assign({}, ev, { mode: 'immediate' }));
        pushLocal(Object.assign({}, ev, { mode: 'batch' }));
        appendMessage(`${State.seq}: ${actionText}`);
    }

    function appendMessage(txt) {
        const box = $('#messagesBox');
        if (!box) return;
        const p = document.createElement('div');
        p.textContent = txt;
        p.style.marginBottom = '2px';
        box.appendChild(p);
        box.scrollTop = box.scrollHeight;
    }

    function computeBounds() {
        const rect = State.animEl.getBoundingClientRect();
        State.bounds.width = rect.width - 10;
        State.bounds.height = rect.height - 10;
        State.bounds.centerX = State.bounds.width / 2;
        State.bounds.centerY = State.bounds.height / 2;

        State.x = 0;
        State.y = 0;
        updateBallPos();
    }

    function updateBallPos() {
        State.ballEl.style.left = (State.bounds.centerX + State.x) + 'px';
        State.ballEl.style.top = (State.bounds.centerY + State.y) + 'px';
    }

    const dirs = [
        {dx:-1, dy:0},
        {dx:0, dy:-1},
        {dx:1, dy:0},
        {dx:0, dy:1}
    ];

    function getQuadrant() {
        const ballCenterX = State.bounds.centerX + State.x;
        const ballCenterY = State.bounds.centerY + State.y;

        const left = ballCenterX < State.bounds.centerX;
        const top = ballCenterY < State.bounds.centerY;

        if (top && left) return 1;
        if (top && !left) return 2;
        if (!top && left) return 3;
        if (!top && !left) return 4;
        return 1;
    }

    function isWithinBounds() {
        const ballLeft = State.bounds.centerX + State.x - 10;
        const ballRight = State.bounds.centerX + State.x + 10;
        const ballTop = State.bounds.centerY + State.y - 10;
        const ballBottom = State.bounds.centerY + State.y + 10;

        return ballLeft >= 0 && ballRight <= State.bounds.width &&
            ballTop >= 0 && ballBottom <= State.bounds.height;
    }

    function stepOnce() {
        if (!State.running) return;

        const d = dirs[State.dirIndex % 4];

        State.x += d.dx * State.stepSize;
        State.y += d.dy * State.stepSize;

        State.stepSize += 1;

        const within = isWithinBounds();
        if (!within) {

            State.x -= d.dx * State.stepSize;
            State.y -= d.dy * State.stepSize;
            State.dirIndex = (State.dirIndex + 1) % 4; // зміна напрямку
            addEvent(`Hit wall, direction changed to ${['left','up','right','down'][State.dirIndex]}`);
        }

        updateBallPos();

        // визначаємо квадрант
        const quad = getQuadrant();
        State.visitedQuads.add(quad);

        addEvent(`Move to (${Math.round(State.x)},${Math.round(State.y)}), quadrant: ${quad}, step: ${State.stepSize}`);

        if (State.visitedQuads.size === 4) {
            stopAnimation('All 4 quadrants visited!');
        }
    }

    let timerHandle = null;
    function runAnimation() {
        if (State.running) return;
        State.running = true;

        State.stepSize = 1;
        State.visitedQuads.clear();

        timerHandle = setInterval(() => {
            stepOnce();
        }, State.stepInterval);

        addEvent('Animation started');
    }

    function stopAnimation(reason) {
        if (!State.running) return;
        State.running = false;
        if (timerHandle) clearInterval(timerHandle);

        addEvent('Animation stopped: ' + reason);

        const startBtn = $('#btnStart');
        const reloadBtn = $('#btnReload');
        if (startBtn) startBtn.style.display = 'none';
        if (reloadBtn) reloadBtn.style.display = 'inline-block';
    }

    function resetAnimation() {
        if (timerHandle) clearInterval(timerHandle);
        State.running = false;
        State.seq = 0;
        State.visitedQuads.clear();
        State.dirIndex = 0;
        State.stepSize = 1;
        State.x = 0;
        State.y = 0;

        computeBounds();

        const mb = $('#messagesBox');
        if (mb) mb.innerHTML = '';

        const startBtn = $('#btnStart');
        const reloadBtn = $('#btnReload');
        if (startBtn) {
            startBtn.style.display = 'inline-block';
            startBtn.disabled = false;
        }
        if (reloadBtn) reloadBtn.style.display = 'none';

        addEvent('Animation reset');
    }

    function onStart() {
        const btn = $('#btnStart');
        if (btn) {
            btn.disabled = true;
        }
        runAnimation();
    }

    function onReload() {
        resetAnimation();
    }

    function onPlay() {
        State.runId = uuidv4();
        State.seq = 0;

        const mb = $('#messagesBox');
        if (mb) mb.innerHTML = '';

        const work = $('#workArea');
        work.style.display = 'block';

        const playBtn = $('#animPlayBtn');
        if (playBtn) playBtn.classList.add('hidden');

        const startBtn = $('#btnStart');
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.style.display = 'inline-block';
        }

        const reloadBtn = $('#btnReload');
        if (reloadBtn) reloadBtn.style.display = 'none';

        computeBounds();

        addEvent('Work area opened (Play pressed)');
    }
    async function onClose() {
        addEvent('Work area closed');

        const runId = State.runId;

        await sendBatchToServer(runId);

        try {
            const res = await fetch('load_events.php?run_id=' + encodeURIComponent(runId));
            const json = await res.json();

            renderResultsTable(json);
        } catch (e) {
            console.error('Load events error', e);
        }

        $('#workArea').style.display = 'none';

        const playBtn = $('#animPlayBtn');
        if (playBtn) playBtn.classList.remove('hidden');

        State.runId = null;
        State.running = false;
        if (timerHandle) clearInterval(timerHandle);
    }

    function renderResultsTable(data) {
        const block5 = document.querySelector('.block-5');
        if (!block5) return;

        let container = $('#resultsContainer');
        if (!container) {
            container = create('div');
            container.id = 'resultsContainer';
            block5.appendChild(container);
        }
        container.innerHTML = '<h3>Saved Events Comparison</h3>';

        if (!data || data.length === 0) {
            container.innerHTML += '<p>No events found for this session.</p>';
            return;
        }

        const map = {};
        data.forEach(r => {
            const k = r.seq_no;
            if (!map[k]) map[k] = {};
            if (r.mode === 'immediate') map[k].immediate = r;
            else if (r.mode === 'batch') map[k].batch = r;
        });

        const tbl = create('table');
        tbl.className = 'results-table';
        const thead = create('thead');
        thead.innerHTML = '<tr><th>Seq</th><th>Immediate (server_time)</th><th>Batch (server_time)</th><th>Message</th></tr>';
        tbl.appendChild(thead);
        const tbody = create('tbody');

        Object.keys(map).sort((a,b)=>a-b).forEach(k=>{
            const row = create('tr');
            const imm = map[k].immediate;
            const bat = map[k].batch;
            const msg = (imm && imm.message) || (bat && bat.message) || '';
            const immTime = imm ? imm.server_time : 'Not saved';
            const batTime = bat ? bat.server_time : 'Not saved';
            row.innerHTML = `<td>${k}</td><td>${immTime}</td><td>${batTime}</td><td>${msg}</td>`;
            tbody.appendChild(row);
        });
        tbl.appendChild(tbody);
        container.appendChild(tbl);
    }

    function setupDOM() {
        const block3 = document.querySelector('.block-3');
        if (!block3) {
            console.error('Block 3 not found!');
            return;
        }

        const originalContent = block3.innerHTML;

        const work = create('div','work');
        work.id = 'workArea';

        const inner = create('div','work-inner');

        const controls = create('div','controls');
        controls.innerHTML = `
            <div style="flex: 1; margin-right: 10px;">
                <strong>Controls</strong>
            </div>
            <div id="messagesBox" class="messages"></div>
            <div style="margin-left: 10px;">
                <button id="btnStart">Start</button>
                <button id="btnReload" style="display:none">Reload</button>
            </div>
            <div style="margin-left: 10px;">
                <button id="btnClose">Close</button>
            </div>
        `;

        const animWrap = create('div','anim-wrap');
        const anim = create('div','anim');
        anim.id = 'animBox';

        for(let i=1; i<=4; i++) {
            const quad = create('div', `quad q${i}`);
            anim.appendChild(quad);
        }

        const ball = create('div','ball');
        ball.id = 'ball';
        anim.appendChild(ball);

        animWrap.appendChild(anim);
        inner.appendChild(controls);
        inner.appendChild(animWrap);
        work.appendChild(inner);

        block3.innerHTML = '';
        block3.appendChild(work);

        const playButtonContainer = create('div');
        playButtonContainer.style.marginTop = '10px';
        playButtonContainer.innerHTML = `
            <button id="animPlayBtn" style="padding: 8px 16px; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer;">
                Play Animation
            </button>
        `;
        block3.appendChild(playButtonContainer);

        work.dataset.originalContent = originalContent;

        State.animEl = anim;
        State.ballEl = ball;

        document.addEventListener('click', function(e){
            if (e.target && e.target.id === 'btnStart') onStart();
            if (e.target && e.target.id === 'btnReload') onReload();
            if (e.target && e.target.id === 'btnClose') onClose();
            if (e.target && e.target.id === 'animPlayBtn') onPlay();
        });

        setTimeout(computeBounds, 100);
        window.addEventListener('resize', computeBounds);
    }

    function initAnim() {
        setupDOM();
    }

    window.LW5Anim = { init: initAnim };

})();