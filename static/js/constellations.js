/**
 * Header AI / Robotics / Math Canvas Effects (.site-header)
 * Switch easily via HEADER_EFFECT below or in DevTools Console:
 *   setHeaderEffect('gnn-wave') | setHeaderEffect('self-attention') | setHeaderEffect('slam-graph') | setHeaderEffect('slam-graph-v2') | setHeaderEffect('physical-ai') | setHeaderEffect('gradient-flow') | setHeaderEffect('neural-pulse') | setHeaderEffect('robotic-arm')
 */
(() => {
  const HEADER_EFFECT = 'physical-ai'; // 'gnn-wave' | 'self-attention' | 'physical-ai' | 'slam-graph' | 'slam-graph-v2' | 'gradient-flow' | 'neural-pulse' | 'robotic-arm'

  const PALETTES = {
    sun: {
      node: '140, 21, 21',
      edge: '140, 21, 21',
      accent: '184, 40, 40',
      nodeAlpha: 0.3,
      edgeAlpha: 0.14,
      cursorAlpha: 0.38,
      flowAlpha: 0.32
    },
    earth: {
      node: '67, 93, 117',
      edge: '67, 93, 117',
      accent: '40, 67, 92',
      nodeAlpha: 0.36,
      edgeAlpha: 0.18,
      cursorAlpha: 0.44,
      flowAlpha: 0.38
    },
    moon: {
      node: '148, 163, 184',
      edge: '96, 165, 250',
      accent: '56, 189, 248',
      nodeAlpha: 0.55,
      edgeAlpha: 0.24,
      cursorAlpha: 0.58,
      flowAlpha: 0.55
    }
  };

  function getTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'moon' || attr === 'earth' ? attr : 'sun';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'constellation-sky';
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      zIndex: '-1',
      pointerEvents: 'none'
    });
    header.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mouse = { x: -9999, y: -9999, active: false };
    let currentEffect = HEADER_EFFECT;

    // Expose live switcher for quick testing in DevTools Console
    window.setHeaderEffect = (name) => {
      if (['gnn-wave', 'self-attention', 'physical-ai', 'slam-graph', 'slam-graph-v2', 'gradient-flow', 'neural-pulse', 'robotic-arm'].includes(name)) {
        currentEffect = name;
        initState();
      }
    };

    // --- State 1: Neural / Visual SLAM Feature Graph ---
    let slamNodes = [];
    const initSlam = () => {
      const count = Math.max(22, Math.min(54, Math.floor(W / 28)));
      slamNodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22,
        r: i % 5 === 0 ? 2.1 : 1.35,
        phase: Math.random() * Math.PI * 2
      }));
    };

    // --- State 2: Gradient Descent / Vector Flow Field ---
    let flowParticles = [];
    const spawnFlowParticle = () => {
      const x = Math.random() * W;
      const y = Math.random() * H;
      return {
        x,
        y,
        px: x,
        py: y,
        life: 60 + Math.random() * 140,
        maxLife: 200,
        speed: 0.7 + Math.random() * 0.7
      };
    };
    const initFlow = () => {
      const count = Math.max(40, Math.min(95, Math.floor(W / 16)));
      flowParticles = Array.from({ length: count }, spawnFlowParticle);
    };

    // --- State 3: Neural Network Forward / Backprop Pulse ---
    let nnLayers = [];
    let nnEdges = [];
    let nnPulses = [];
    let lastPulseSpawn = 0;

    const initNeural = () => {
      const layerCount = W < 700 ? 5 : 7;
      const padX = Math.max(48, W * 0.06);
      const stepX = (W - padX * 2) / Math.max(1, layerCount - 1);
      nnLayers = [];
      nnEdges = [];
      nnPulses = [];

      for (let l = 0; l < layerCount; l++) {
        const isEdgeLayer = l === 0 || l === layerCount - 1;
        const count = isEdgeLayer ? 3 : (l % 2 === 1 ? 4 : 3);
        const layerNodes = [];
        for (let i = 0; i < count; i++) {
          const yFrac = (i + 1) / (count + 1);
          layerNodes.push({
            layer: l,
            baseX: padX + l * stepX,
            baseY: 16 + yFrac * (H - 32),
            x: padX + l * stepX,
            y: 16 + yFrac * (H - 32),
            phase: Math.random() * Math.PI * 2,
            glow: 0
          });
        }
        nnLayers.push(layerNodes);
      }

      for (let l = 0; l < nnLayers.length - 1; l++) {
        for (const a of nnLayers[l]) {
          for (const b of nnLayers[l + 1]) {
            nnEdges.push({ a, b, weight: 0.4 + Math.random() * 0.6 });
          }
        }
      }
    };

    const spawnNeuralWave = (reverse = false) => {
      if (nnLayers.length < 2) return;
      const startLayer = reverse ? nnLayers.length - 1 : 0;
      const startNode = nnLayers[startLayer][Math.floor(Math.random() * nnLayers[startLayer].length)];
      startNode.glow = 1;
      for (const edge of nnEdges) {
        if ((!reverse && edge.a === startNode) || (reverse && edge.b === startNode)) {
          nnPulses.push({
            edge,
            t: 0,
            speed: 0.022 + Math.random() * 0.012,
            reverse
          });
        }
      }
    };

    // --- State 4: Dual Robotic Arms (2-Link Analytic Inverse Kinematics) ---
    let arms = [];
    const initArms = () => {
      const l1 = Math.min(58, Math.max(40, H * 0.38));
      const l2 = Math.min(48, Math.max(34, H * 0.32));
      arms = [
        {
          baseX: Math.max(70, W * 0.14),
          baseY: H - 4,
          l1,
          l2,
          elbowFlip: -1,
          tx: Math.max(70, W * 0.14) + 35,
          ty: H * 0.4,
          grip: 0.5
        },
        {
          baseX: Math.min(W - 70, W * 0.86),
          baseY: H - 4,
          l1,
          l2,
          elbowFlip: 1,
          tx: Math.min(W - 70, W * 0.86) - 35,
          ty: H * 0.4,
          grip: 0.5
        }
      ];
    };

    // --- State 1b: SLAM Graph v2 — Research Keyword Graph (Hidden in v1) ---
    const RESEARCH_KEYWORDS = [
      'Visual SLAM',
      'Multimodal',
      'World Models',
      'VLA',
      'Humanoid',
      'Embodied AI',
      '3D Vision'
    ];
    let kwNodes = [];

    const initSlamV2 = () => {
      const total = Math.max(24, Math.min(54, Math.floor(W / 26)));
      const kwSpacing = W / (RESEARCH_KEYWORDS.length + 1);
      kwNodes = [];

      // Place semantic keyword hubs evenly across header (avoiding center title overlap by using top/bottom/sides)
      RESEARCH_KEYWORDS.forEach((label, idx) => {
        const kx = kwSpacing * (idx + 1) + (Math.random() - 0.5) * 30;
        const ky = idx % 2 === 0 ? H * 0.28 : H * 0.72;
        kwNodes.push({
          x: kx,
          y: ky,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.12,
          r: 2.35,
          phase: Math.random() * Math.PI * 2,
          label,
          reveal: 0
        });
      });

      // Fill remaining nodes as pure ambient v1 nodes
      const ambCount = Math.max(16, total - kwNodes.length);
      for (let i = 0; i < ambCount; i++) {
        kwNodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.26,
          vy: (Math.random() - 0.5) * 0.2,
          r: i % 5 === 0 ? 1.9 : 1.3,
          phase: Math.random() * Math.PI * 2,
          label: null,
          reveal: 0
        });
      }
    };

    // --- State 5 (v3): Full-Header "PHYSICAL AI" Constellation Graph ---
    // Spreads "P H Y S I C A L   A I" evenly across the header with smooth multi-point
    // vector skeletons + ambient v1 SLAM nodes.
    const GLYPHS = {
      P: {
        pts: [[0, 1], [0, 0.5], [0, 0], [0.45, 0], [0.78, 0.12], [0.82, 0.32], [0.48, 0.48], [0, 0.48]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]],
        w: 0.85
      },
      H: {
        pts: [[0, 0], [0, 0.5], [0, 1], [0.82, 0], [0.82, 0.5], [0.82, 1]],
        edges: [[0, 1], [1, 2], [3, 4], [4, 5], [1, 4]],
        w: 0.85
      },
      Y: {
        pts: [[0, 0], [0.22, 0.26], [0.44, 0.52], [0.66, 0.26], [0.88, 0], [0.44, 1]],
        edges: [[0, 1], [1, 2], [4, 3], [3, 2], [2, 5]],
        w: 0.9
      },
      S: {
        pts: [[0.82, 0.14], [0.52, 0], [0.15, 0.08], [0.06, 0.28], [0.44, 0.48], [0.82, 0.68], [0.72, 0.9], [0.35, 1], [0.04, 0.86]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]],
        w: 0.85
      },
      I: {
        pts: [[0.15, 0], [0.45, 0], [0.45, 0.5], [0.45, 1], [0.15, 1], [0.75, 0], [0.75, 1]],
        edges: [[0, 1], [1, 5], [1, 2], [2, 3], [4, 3], [3, 6]],
        w: 0.6
      },
      C: {
        pts: [[0.82, 0.16], [0.5, 0], [0.16, 0.14], [0.02, 0.5], [0.16, 0.86], [0.5, 1], [0.82, 0.84]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]],
        w: 0.85
      },
      A: {
        pts: [[0, 1], [0.22, 0.58], [0.45, 0], [0.68, 0.58], [0.9, 1]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 3]],
        w: 0.9
      },
      L: {
        pts: [[0, 0], [0, 0.5], [0, 1], [0.4, 1], [0.78, 1]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
        w: 0.8
      },
      R: {
        pts: [[0, 1], [0, 0.5], [0, 0], [0.45, 0], [0.78, 0.12], [0.8, 0.32], [0.48, 0.48], [0, 0.48], [0.82, 1]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [6, 8]],
        w: 0.85
      },
      T: {
        pts: [[0, 0], [0.44, 0], [0.88, 0], [0.44, 0.5], [0.44, 1]],
        edges: [[0, 1], [1, 2], [1, 3], [3, 4]],
        w: 0.88
      },
      F: {
        pts: [[0, 1], [0, 0.5], [0, 0], [0.78, 0], [0.62, 0.5]],
        edges: [[0, 1], [1, 2], [2, 3], [1, 4]],
        w: 0.8
      },
      N: {
        pts: [[0, 1], [0, 0.5], [0, 0], [0.42, 0.5], [0.84, 1], [0.84, 0.5], [0.84, 0]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]],
        w: 0.86
      },
      E: {
        pts: [[0.78, 0], [0, 0], [0, 0.5], [0.62, 0.5], [0, 1], [0.78, 1]],
        edges: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5]],
        w: 0.8
      },
      G: {
        pts: [[0.82, 0.18], [0.5, 0], [0.16, 0.14], [0.02, 0.5], [0.16, 0.86], [0.5, 1], [0.82, 0.82], [0.82, 0.54], [0.48, 0.54]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]],
        w: 0.86
      },
      ' ': { pts: [], edges: [], w: 0.7 }
    };

    let paiNodes = [];
    let paiEdges = [];
    let paiAmbient = [];

    const initPhysicalAI = () => {
      paiNodes = [];
      paiEdges = [];

      const addWord = (word, startX, startY, charW, charH, gap) => {
        let curX = startX;
        for (const ch of word) {
          const g = GLYPHS[ch];
          if (!g) continue;
          const w = g.w * charW;
          const baseIdx = paiNodes.length;
          for (const [px, py] of g.pts) {
            const x = curX + px * charW;
            const y = startY + py * charH;
            paiNodes.push({
              baseX: x,
              baseY: y,
              x,
              y,
              phase: Math.random() * Math.PI * 2,
              r: 1.95
            });
          }
          for (const [a, b] of g.edges) {
            paiEdges.push([baseIdx + a, baseIdx + b]);
          }
          curX += w + gap;
        }
      };

      // Left of "Minh Le": Large "PHYSICAL"
      const leftZoneW = Math.max(200, W * 0.34);
      const pUnits = [...'PHYSICAL'].reduce((acc, ch) => acc + GLYPHS[ch].w + 0.34, -0.34);
      const pCharW = Math.min(40, Math.max(18, (leftZoneW - 36) / pUnits));
      const pCharH = Math.min(82, Math.max(52, H * 0.56));
      const pGap = pCharW * 0.34;
      const pWidth = [...'PHYSICAL'].reduce((acc, ch) => acc + GLYPHS[ch].w * pCharW + pGap, -pGap);
      const leftStartX = Math.max(22, (W * 0.36 - pWidth) * 0.5);
      const leftStartY = (H - pCharH) * 0.52;
      addWord('PHYSICAL', leftStartX, leftStartY, pCharW, pCharH, pGap);

      // Right of "Minh Le": Large "AI"
      const aiCharH = Math.min(86, Math.max(56, H * 0.58));
      const aiCharW = Math.min(54, Math.max(30, W * 0.042));
      const aiGap = aiCharW * 0.4;
      const aiWidth = (GLYPHS.A.w + GLYPHS.I.w) * aiCharW + aiGap;
      const rightZoneStart = W * 0.64;
      const rightZoneEnd = W - 125;
      const rightStartX = Math.max(rightZoneStart, rightZoneStart + (rightZoneEnd - rightZoneStart - aiWidth) * 0.5);
      const rightStartY = (H - aiCharH) * 0.54;
      addWord('AI', rightStartX, rightStartY, aiCharW, aiCharH, aiGap);

      const ambCount = Math.max(20, Math.min(38, Math.floor(W / 36)));
      paiAmbient = Array.from({ length: ambCount }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.18,
        r: 1.25,
        phase: Math.random() * Math.PI * 2
      }));
    };

    // --- State 7: Transformer Self-Attention Graph ---
    let attnNodes = [];
    const initSelfAttention = () => {
      const count = Math.max(24, Math.min(54, Math.floor(W / 28)));
      attnNodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.2,
        r: i % 5 === 0 ? 2.4 : 1.5,
        phase: Math.random() * Math.PI * 2,
        targets: []
      }));

      const minLongRange = Math.min(130, W * 0.16);
      for (let i = 0; i < count; i++) {
        const a = attnNodes[i];
        const farCandidates = [];
        const fallbackCandidates = [];
        for (let j = 0; j < count; j++) {
          if (i === j) continue;
          const b = attnNodes[j];
          const d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d >= minLongRange) farCandidates.push(j);
          else fallbackCandidates.push(j);
        }
        const pool = farCandidates.length >= 3 ? farCandidates : farCandidates.concat(fallbackCandidates);
        const kCount = 2 + (i % 2); // 2 or 3 long-range attention heads per node
        const picked = new Set();
        while (picked.size < Math.min(kCount, pool.length)) {
          const idx = pool[Math.floor(Math.random() * pool.length)];
          picked.add(idx);
        }
        a.targets = Array.from(picked).map((idx, k) => ({
          idx,
          weight: 0.48 + 0.52 * Math.random(),
          bend: (k % 2 === 0 ? 1 : -1) * (0.14 + Math.random() * 0.1)
        }));
      }
    };

    // --- State 8: GNN Activation Wave (Click-to-Propagate) ---
    let gnnNodes = [];
    let gnnPulses = [];
    let lastGnnWaveT = -999;
    const GNN_LINK_DIST = 128;

    const triggerGnnWave = (startIdx, nowSec, initialStrength = 1.0) => {
      if (startIdx < 0 || startIdx >= gnnNodes.length) return;
      lastGnnWaveT = nowSec;
      const visited = new Set([startIdx]);
      const startNode = gnnNodes[startIdx];
      startNode.act = Math.max(startNode.act, initialStrength);
      startNode.ring = Math.max(startNode.ring, initialStrength);

      for (let j = 0; j < gnnNodes.length; j++) {
        if (j === startIdx) continue;
        const b = gnnNodes[j];
        const d = Math.hypot(b.x - startNode.x, b.y - startNode.y);
        if (d < GNN_LINK_DIST) {
          visited.add(j);
          gnnPulses.push({
            fromIdx: startIdx,
            toIdx: j,
            startT: nowSec,
            dur: 0.22 + d / 460,
            hop: 1,
            strength: initialStrength * 0.85,
            visited
          });
        }
      }
    };

    const initGnnWave = () => {
      const count = Math.max(26, Math.min(58, Math.floor(W / 26)));
      gnnNodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.19,
        r: i % 5 === 0 ? 2.4 : 1.5,
        phase: Math.random() * Math.PI * 2,
        act: 0,
        ring: 0
      }));
      gnnPulses = [];
      lastGnnWaveT = -999;
    };

    const initState = () => {
      initSlam();
      initSlamV2();
      initFlow();
      initNeural();
      initArms();
      initPhysicalAI();
      initSelfAttention();
      initGnnWave();
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = header.getBoundingClientRect();
      const prevW = W;
      W = rect.width;
      H = rect.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (Math.abs(W - prevW) > 80 || slamNodes.length === 0) {
        initState();
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      const rect = header.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    }, { passive: true });

    window.addEventListener('click', (e) => {
      if (currentEffect !== 'gnn-wave' || gnnNodes.length === 0) return;
      const rect = header.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        let nearestIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < gnnNodes.length; i++) {
          const d = Math.hypot(gnnNodes[i].x - cx, gnnNodes[i].y - cy);
          if (d < bestDist) {
            bestDist = d;
            nearestIdx = i;
          }
        }
        triggerGnnWave(nearestIdx, performance.now() / 1000, 1.0);
      }
    }, { passive: true });

    resize();

    const LINK_DIST = 115;
    const CURSOR_DIST = 145;

    const renderSlam = (t, palette) => {
      ctx.clearRect(0, 0, W, H);
      for (const n of slamNodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        n.x = Math.max(0, Math.min(W, n.x));
        n.y = Math.max(0, Math.min(H, n.y));
      }

      for (let i = 0; i < slamNodes.length; i++) {
        const a = slamNodes[i];
        for (let j = i + 1; j < slamNodes.length; j++) {
          const b = slamNodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DIST) {
            const weight = 1 - dist / LINK_DIST;
            ctx.strokeStyle = `rgba(${palette.edge}, ${(palette.edgeAlpha * weight).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of slamNodes) {
        const cDist = mouse.active ? Math.hypot(mouse.x - n.x, mouse.y - n.y) : 9999;
        const nearCursor = cDist < CURSOR_DIST ? 1 - cDist / CURSOR_DIST : 0;

        if (nearCursor > 0) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(palette.cursorAlpha * nearCursor).toFixed(3)})`;
          ctx.lineWidth = 0.9 + nearCursor * 0.6;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        const pulse = 0.8 + 0.2 * Math.sin(t * 1.5 + n.phase);
        const alpha = (palette.nodeAlpha + nearCursor * 0.5) * pulse;
        ctx.fillStyle = `rgba(${nearCursor > 0.25 ? palette.accent : palette.node}, ${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + nearCursor * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderGradientFlow = (t, palette) => {
      ctx.clearRect(0, 0, W, H);

      // Subtle vector field ticks in background
      const stepX = 48;
      const stepY = 34;
      ctx.strokeStyle = `rgba(${palette.edge}, ${(palette.edgeAlpha * 0.75).toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let gx = 24; gx < W; gx += stepX) {
        for (let gy = 18; gy < H; gy += stepY) {
          let angle = Math.sin(gx * 0.012 + t * 0.35) * 0.7 + Math.cos(gy * 0.025 - t * 0.25) * 0.6;
          if (mouse.active) {
            const dx = mouse.x - gx;
            const dy = mouse.y - gy;
            const d = Math.hypot(dx, dy);
            if (d < 160 && d > 8) {
              const pull = (1 - d / 160) * 0.85;
              const targetAngle = Math.atan2(dy, dx);
              angle = angle * (1 - pull) + targetAngle * pull;
            }
          }
          const len = 5.5;
          ctx.moveTo(gx, gy);
          ctx.lineTo(gx + Math.cos(angle) * len, gy + Math.sin(angle) * len);
        }
      }
      ctx.stroke();

      // Flowing gradient descent particles
      for (let i = 0; i < flowParticles.length; i++) {
        const p = flowParticles[i];
        p.px = p.x;
        p.py = p.y;

        let vx = Math.cos(p.y * 0.032 + t * 0.45) * 0.9 + 0.55;
        let vy = Math.sin(p.x * 0.014 - t * 0.35) * 0.55;
        let nearMin = 0;

        // Cursor acts as a local minimum attracting nearby particles
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 165) {
            nearMin = 1 - d / 165;
            if (d > 6) {
              const nx = dx / d;
              const ny = dy / d;
              // Gradient descent pull + slight spiral swirl
              vx += (nx * 2.2 - ny * 0.65) * nearMin;
              vy += (ny * 2.2 + nx * 0.65) * nearMin;
            } else {
              p.life = 0; // Reached local minimum -> respawn
            }
          }
        }

        p.x += vx * p.speed;
        p.y += vy * p.speed;
        p.life -= 1;

        const outOfBounds = p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10;
        if (p.life <= 0 || outOfBounds) {
          flowParticles[i] = spawnFlowParticle();
          continue;
        }

        const fade = Math.min(1, p.life / 25);
        const alpha = (palette.flowAlpha + nearMin * 0.5) * fade;
        ctx.strokeStyle = `rgba(${nearMin > 0.2 ? palette.accent : palette.node}, ${Math.min(0.92, alpha).toFixed(3)})`;
        ctx.lineWidth = 1.2 + nearMin * 0.9;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
    };

    const renderNeuralPulse = (t, palette) => {
      ctx.clearRect(0, 0, W, H);

      // Gentle float on neurons
      for (const layer of nnLayers) {
        for (const n of layer) {
          n.x = n.baseX + Math.sin(t * 0.8 + n.phase) * 3;
          n.y = n.baseY + Math.cos(t * 0.9 + n.phase) * 2.5;
          n.glow *= 0.93;
        }
      }

      // Periodically trigger Forward (75%) or Backprop (25%) wave
      if (t - lastPulseSpawn > 1.1) {
        lastPulseSpawn = t;
        spawnNeuralWave(Math.random() < 0.25);
      }

      // Check hovered neuron
      let hoveredNode = null;
      if (mouse.active) {
        let bestDist = 42;
        for (const layer of nnLayers) {
          for (const n of layer) {
            const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
            if (d < bestDist) {
              bestDist = d;
              hoveredNode = n;
            }
          }
        }
      }
      if (hoveredNode) {
        hoveredNode.glow = Math.max(hoveredNode.glow, 0.9);
      }

      // Draw synaptic edges
      for (const e of nnEdges) {
        const isHighlighted = hoveredNode && (e.a === hoveredNode || e.b === hoveredNode);
        const alpha = isHighlighted
          ? palette.cursorAlpha
          : palette.edgeAlpha * e.weight;
        ctx.strokeStyle = `rgba(${isHighlighted ? palette.accent : palette.edge}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = isHighlighted ? 1.25 : 0.75;
        ctx.beginPath();
        ctx.moveTo(e.a.x, e.a.y);
        ctx.lineTo(e.b.x, e.b.y);
        ctx.stroke();
      }

      // Update & draw travelling activation pulses
      for (let i = nnPulses.length - 1; i >= 0; i--) {
        const p = nnPulses[i];
        p.t += p.speed;
        if (p.t >= 1) {
          const target = p.reverse ? p.edge.a : p.edge.b;
          target.glow = 1;
          // Propagate to next layer with probability to keep it clean
          for (const nextEdge of nnEdges) {
            if ((!p.reverse && nextEdge.a === target) || (p.reverse && nextEdge.b === target)) {
              if (Math.random() < 0.45 && nnPulses.length < 40) {
                nnPulses.push({
                  edge: nextEdge,
                  t: 0,
                  speed: 0.022 + Math.random() * 0.012,
                  reverse: p.reverse
                });
              }
            }
          }
          nnPulses.splice(i, 1);
          continue;
        }

        const prog = p.reverse ? 1 - p.t : p.t;
        const px = p.edge.a.x + (p.edge.b.x - p.edge.a.x) * prog;
        const py = p.edge.a.y + (p.edge.b.y - p.edge.a.y) * prog;
        ctx.fillStyle = `rgba(${palette.accent}, 0.85)`;
        ctx.beginPath();
        ctx.arc(px, py, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw neurons
      for (const layer of nnLayers) {
        for (const n of layer) {
          const alpha = palette.nodeAlpha + n.glow * 0.65;
          const r = 2.1 + n.glow * 1.4;
          ctx.fillStyle = `rgba(${n.glow > 0.25 ? palette.accent : palette.node}, ${Math.min(0.95, alpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const solve2LinkIK = (bx, by, tx, ty, l1, l2, flip) => {
      let dx = tx - bx;
      let dy = ty - by;
      const maxReach = l1 + l2 - 3;
      const minReach = Math.abs(l1 - l2) + 4;
      let dist = Math.hypot(dx, dy);
      if (dist > maxReach) {
        dx = (dx / dist) * maxReach;
        dy = (dy / dist) * maxReach;
        dist = maxReach;
      } else if (dist < minReach) {
        const angle = Math.atan2(dy, dx);
        dx = Math.cos(angle) * minReach;
        dy = Math.sin(angle) * minReach;
        dist = minReach;
      }
      const cosA = Math.max(-1, Math.min(1, (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist)));
      const baseAngle = Math.atan2(dy, dx);
      const a = Math.acos(cosA);
      const theta1 = baseAngle + flip * a;
      const ex = bx + Math.cos(theta1) * l1;
      const ey = by + Math.sin(theta1) * l1;
      const wx = bx + dx;
      const wy = by + dy;
      return { ex, ey, wx, wy, endAngle: Math.atan2(wy - ey, wx - ex) };
    };

    const renderRoboticArm = (t, palette) => {
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < arms.length; i++) {
        const arm = arms[i];
        const idleX = arm.baseX + (i === 0 ? 40 : -40) + Math.sin(t * 0.9 + i * 2) * 32;
        const idleY = H * 0.36 + Math.cos(t * 1.2 + i) * 18;

        let targetX = idleX;
        let targetY = idleY;
        let tracking = false;

        if (mouse.active) {
          const distToBase = Math.hypot(mouse.x - arm.baseX, mouse.y - arm.baseY);
          if (distToBase < 280) {
            targetX = mouse.x;
            targetY = Math.min(H - 12, mouse.y);
            tracking = true;
          }
        }

        arm.tx += (targetX - arm.tx) * 0.12;
        arm.ty += (targetY - arm.ty) * 0.12;
        arm.grip += ((tracking ? 0.15 : 0.65) - arm.grip) * 0.12;

        const { ex, ey, wx, wy, endAngle } = solve2LinkIK(
          arm.baseX, arm.baseY, arm.tx, arm.ty, arm.l1, arm.l2, arm.elbowFlip
        );

        const color = tracking ? palette.accent : palette.node;
        const alpha = tracking ? 0.72 : palette.nodeAlpha + 0.15;

        // Mounting pedestal
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(arm.baseX, arm.baseY, 6, Math.PI, 0);
        ctx.fill();

        // Links
        ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(arm.baseX, arm.baseY);
        ctx.lineTo(ex, ey);
        ctx.lineTo(wx, wy);
        ctx.stroke();

        // Parallel 2-finger gripper
        const spread = 3.5 + arm.grip * 4.5;
        const perp = endAngle + Math.PI / 2;
        const gx1 = wx + Math.cos(perp) * spread;
        const gy1 = wy + Math.sin(perp) * spread;
        const gx2 = wx - Math.cos(perp) * spread;
        const gy2 = wy - Math.sin(perp) * spread;
        const tipLen = 8;

        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(gx1, gy1);
        ctx.lineTo(gx1 + Math.cos(endAngle) * tipLen, gy1 + Math.sin(endAngle) * tipLen);
        ctx.moveTo(gx2, gy2);
        ctx.lineTo(gx2 + Math.cos(endAngle) * tipLen, gy2 + Math.sin(endAngle) * tipLen);
        ctx.moveTo(gx1, gy1);
        ctx.lineTo(gx2, gy2);
        ctx.stroke();

        // Joint circles
        ctx.fillStyle = `rgba(${palette.accent}, ${(alpha + 0.15).toFixed(3)})`;
        for (const [jx, jy, jr] of [[arm.baseX, arm.baseY, 3.2], [ex, ey, 3.0], [wx, wy, 2.4]]) {
          ctx.beginPath();
          ctx.arc(jx, jy, jr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle CAD target reticle at cursor
      if (mouse.active) {
        ctx.strokeStyle = `rgba(${palette.accent}, 0.35)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 7, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const renderSlamV2 = (t, palette) => {
      ctx.clearRect(0, 0, W, H);

      // 1. Update positions gently (identical calm drift to v1)
      for (const n of kwNodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 12 || n.x > W - 12) n.vx *= -1;
        if (n.y < 12 || n.y > H - 12) n.vy *= -1;
        n.x = Math.max(12, Math.min(W - 12, n.x));
        n.y = Math.max(12, Math.min(H - 12, n.y));
      }

      // 2. Draw distance-weighted SLAM edges
      for (let i = 0; i < kwNodes.length; i++) {
        const a = kwNodes[i];
        for (let j = i + 1; j < kwNodes.length; j++) {
          const b = kwNodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DIST) {
            const weight = 1 - dist / LINK_DIST;
            const boost = Math.max(a.reveal, b.reveal);
            const alpha = (palette.edgeAlpha + boost * 0.28) * weight;
            ctx.strokeStyle = `rgba(${boost > 0.2 ? palette.accent : palette.edge}, ${Math.min(0.8, alpha).toFixed(3)})`;
            ctx.lineWidth = 0.85 + boost * 0.55;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw nodes, cursor attention rays, and hidden research keyword labels on hover
      for (const n of kwNodes) {
        const cDist = mouse.active ? Math.hypot(mouse.x - n.x, mouse.y - n.y) : 9999;
        const nearCursor = cDist < CURSOR_DIST ? 1 - cDist / CURSOR_DIST : 0;

        // Smoothly reveal keyword label when hovered nearby
        const targetReveal = (n.label && cDist < 95) ? 1 - cDist / 95 : 0;
        n.reveal += (targetReveal - n.reveal) * 0.12;

        if (nearCursor > 0) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(palette.cursorAlpha * nearCursor).toFixed(3)})`;
          ctx.lineWidth = 0.9 + nearCursor * 0.6;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        const pulse = 0.8 + 0.2 * Math.sin(t * 1.5 + n.phase);
        const alpha = (palette.nodeAlpha + nearCursor * 0.45 + n.reveal * 0.35) * pulse;
        const isLit = nearCursor > 0.25 || n.reveal > 0.15;
        ctx.fillStyle = `rgba(${isLit ? palette.accent : palette.node}, ${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + nearCursor * 1.0 + n.reveal * 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Subtle outer ring + keyword label on hover
        if (n.label && n.reveal > 0.05) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(n.reveal * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 3.5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.font = '600 11px Quicksand, sans-serif';
          ctx.fillStyle = `rgba(${palette.accent}, ${(n.reveal * 0.92).toFixed(3)})`;
          ctx.textAlign = 'center';
          const labelY = n.y > H * 0.72 ? n.y - 10 : n.y + 16;
          ctx.fillText(n.label, n.x, labelY);
        }
      }
    };

    const renderPhysicalAI = (t, palette) => {
      if (W < 640) {
        renderSlam(t, palette);
        return;
      }

      ctx.clearRect(0, 0, W, H);

      // 1. Update ambient v1 SLAM nodes
      for (const a of paiAmbient) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        a.x = Math.max(0, Math.min(W, a.x));
        a.y = Math.max(0, Math.min(H, a.y));
      }

      // 2. Subtle living breathing on "PHYSICAL AI" nodes
      for (const n of paiNodes) {
        n.x = n.baseX + Math.sin(t * 0.85 + n.phase) * 1.4;
        n.y = n.baseY + Math.cos(t * 0.95 + n.phase) * 1.4;
      }

      // 3. Ambient-to-ambient & ambient-to-letter sparse v1 SLAM edges
      for (let i = 0; i < paiAmbient.length; i++) {
        const a = paiAmbient[i];
        for (let j = i + 1; j < paiAmbient.length; j++) {
          const b = paiAmbient[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 100) {
            const w = 1 - d / 100;
            ctx.strokeStyle = `rgba(${palette.edge}, ${(palette.edgeAlpha * 0.65 * w).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        for (const n of paiNodes) {
          const d = Math.hypot(a.x - n.x, a.y - n.y);
          if (d < 68) {
            const w = 1 - d / 68;
            ctx.strokeStyle = `rgba(${palette.edge}, ${(palette.edgeAlpha * 0.55 * w).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // 4. Crisp "PHYSICAL AI" constellation skeleton edges (brighten near cursor)
      for (const [ia, ib] of paiEdges) {
        const a = paiNodes[ia];
        const b = paiNodes[ib];
        const midX = (a.x + b.x) * 0.5;
        const midY = (a.y + b.y) * 0.5;
        const cDist = mouse.active ? Math.hypot(mouse.x - midX, mouse.y - midY) : 9999;
        const near = cDist < 170 ? 1 - cDist / 170 : 0;

        const alpha = palette.edgeAlpha * 1.25 + near * palette.cursorAlpha * 1.1;
        ctx.strokeStyle = `rgba(${near > 0.2 ? palette.accent : palette.edge}, ${Math.min(0.85, alpha).toFixed(3)})`;
        ctx.lineWidth = 1.0 + near * 0.7;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // 5. Draw ambient nodes + cursor rays
      for (const a of paiAmbient) {
        const cDist = mouse.active ? Math.hypot(mouse.x - a.x, mouse.y - a.y) : 9999;
        const near = cDist < 130 ? 1 - cDist / 130 : 0;
        if (near > 0) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(palette.cursorAlpha * 0.7 * near).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${palette.node}, ${(palette.nodeAlpha * 0.75 + near * 0.4).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r + near * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Draw "PHYSICAL AI" nodes + cursor rays
      for (const n of paiNodes) {
        const cDist = mouse.active ? Math.hypot(mouse.x - n.x, mouse.y - n.y) : 9999;
        const near = cDist < 145 ? 1 - cDist / 145 : 0;
        if (near > 0) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(palette.cursorAlpha * near).toFixed(3)})`;
          ctx.lineWidth = 0.85 + near * 0.5;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        const pulse = 0.82 + 0.18 * Math.sin(t * 1.5 + n.phase);
        const alpha = (palette.nodeAlpha * 1.15 + near * 0.55) * pulse;
        ctx.fillStyle = `rgba(${near > 0.2 ? palette.accent : palette.node}, ${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + near * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderSelfAttention = (t, palette) => {
      ctx.clearRect(0, 0, W, H);
      const LINK_DIST = 115;
      const CURSOR_DIST = 145;

      for (const n of attnNodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        n.x = Math.max(0, Math.min(W, n.x));
        n.y = Math.max(0, Math.min(H, n.y));
      }

      // Base v1 local proximity edges
      for (let i = 0; i < attnNodes.length; i++) {
        const a = attnNodes[i];
        for (let j = i + 1; j < attnNodes.length; j++) {
          const b = attnNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * palette.edgeAlpha;
            ctx.strokeStyle = `rgba(${palette.edge}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Determine active Query node: cursor hover takes priority, otherwise gentle idle cycle
      let queryIdx = -1;
      let queryStrength = 0;
      if (mouse.active) {
        let minDist = CURSOR_DIST;
        for (let i = 0; i < attnNodes.length; i++) {
          const d = Math.hypot(mouse.x - attnNodes[i].x, mouse.y - attnNodes[i].y);
          if (d < minDist) {
            minDist = d;
            queryIdx = i;
          }
        }
        if (queryIdx !== -1) {
          queryStrength = Math.min(1, (1 - minDist / CURSOR_DIST) * 1.45);
        }
      }

      if (queryIdx === -1 && attnNodes.length > 0) {
        const cycleDur = 3.2;
        const cycle = Math.floor(t / cycleDur);
        const frac = (t % cycleDur) / cycleDur;
        queryIdx = (cycle * 7) % attnNodes.length;
        queryStrength = Math.sin(Math.PI * frac) * 0.65;
      }

      const partnerBoost = new Map();
      if (queryIdx !== -1 && queryStrength > 0.02) {
        const q = attnNodes[queryIdx];
        for (const target of q.targets) {
          const b = attnNodes[target.idx];
          if (!b) continue;
          const strength = target.weight * queryStrength;
          partnerBoost.set(target.idx, Math.max(partnerBoost.get(target.idx) || 0, strength));

          const dx = b.x - q.x;
          const dy = b.y - q.y;
          const mx = (q.x + b.x) * 0.5;
          const my = (q.y + b.y) * 0.5;
          const cx = mx - dy * target.bend;
          const cy = Math.max(8, Math.min(H - 8, my + dx * target.bend));

          // Curved Transformer Attention arc
          ctx.strokeStyle = `rgba(${palette.accent}, ${(0.15 + strength * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.8 + strength * 1.35;
          ctx.beginPath();
          ctx.moveTo(q.x, q.y);
          ctx.quadraticCurveTo(cx, cy, b.x, b.y);
          ctx.stroke();

          // Traveling attention token pulse along the Bezier curve
          const p = (t * 0.75 + target.weight) % 1;
          const inv = 1 - p;
          const px = inv * inv * q.x + 2 * inv * p * cx + p * p * b.x;
          const py = inv * inv * q.y + 2 * inv * p * cy + p * p * b.y;
          ctx.fillStyle = `rgba(${palette.accent}, ${(strength * 0.88).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, 1.4 + strength * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle Query ring
        ctx.strokeStyle = `rgba(${palette.accent}, ${(queryStrength * 0.6).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(q.x, q.y, q.r + 4.2, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw all nodes + subtle cursor rays
      for (let i = 0; i < attnNodes.length; i++) {
        const n = attnNodes[i];
        const cDist = mouse.active ? Math.hypot(mouse.x - n.x, mouse.y - n.y) : 9999;
        const nearCursor = cDist < CURSOR_DIST ? 1 - cDist / CURSOR_DIST : 0;
        if (nearCursor > 0) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(palette.cursorAlpha * nearCursor * 0.7).toFixed(3)})`;
          ctx.lineWidth = 0.8 + nearCursor * 0.45;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        const isQuery = i === queryIdx ? queryStrength : 0;
        const isKey = partnerBoost.get(i) || 0;
        const attnGlow = Math.max(isQuery, isKey);

        if (isKey > 0.1) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(isKey * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 3.0, 0, Math.PI * 2);
          ctx.stroke();
        }

        const pulse = 0.8 + 0.2 * Math.sin(t * 1.5 + n.phase);
        const alpha = (palette.nodeAlpha + nearCursor * 0.35 + attnGlow * 0.55) * pulse;
        const colorRgb = attnGlow > 0.15 || nearCursor > 0.3 ? palette.accent : palette.node;
        ctx.fillStyle = `rgba(${colorRgb}, ${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + nearCursor * 0.8 + attnGlow * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderGnnWave = (t, palette) => {
      ctx.clearRect(0, 0, W, H);

      // Gentle auto-wave when idle so the header stays alive
      if (t - lastGnnWaveT > 4.2 && gnnPulses.length === 0 && gnnNodes.length > 0) {
        const autoIdx = Math.floor(Math.random() * gnnNodes.length);
        triggerGnnWave(autoIdx, t, 0.82);
      }

      // Update nodes & decay activation
      for (const n of gnnNodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        n.x = Math.max(0, Math.min(W, n.x));
        n.y = Math.max(0, Math.min(H, n.y));
        n.act *= 0.945;
        n.ring *= 0.935;
      }

      // Advance GNN message-passing pulses (hop-by-hop BFS)
      const nextPulses = [];
      for (const p of gnnPulses) {
        const prog = (t - p.startT) / p.dur;
        if (prog < 1) {
          nextPulses.push(p);
        } else {
          const target = gnnNodes[p.toIdx];
          if (target) {
            target.act = Math.max(target.act, p.strength);
            target.ring = Math.max(target.ring, p.strength);
            if (p.hop < 4 && p.strength > 0.22) {
              for (let j = 0; j < gnnNodes.length; j++) {
                if (p.visited.has(j)) continue;
                const nb = gnnNodes[j];
                const d = Math.hypot(nb.x - target.x, nb.y - target.y);
                if (d < GNN_LINK_DIST) {
                  p.visited.add(j);
                  nextPulses.push({
                    fromIdx: p.toIdx,
                    toIdx: j,
                    startT: t,
                    dur: 0.22 + d / 460,
                    hop: p.hop + 1,
                    strength: p.strength * 0.78,
                    visited: p.visited
                  });
                }
              }
            }
          }
        }
      }
      gnnPulses = nextPulses;

      // Draw graph edges (lit edges glow during activation)
      for (let i = 0; i < gnnNodes.length; i++) {
        const a = gnnNodes[i];
        for (let j = i + 1; j < gnnNodes.length; j++) {
          const b = gnnNodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < GNN_LINK_DIST) {
            const distFactor = 1 - dist / GNN_LINK_DIST;
            const actBoost = Math.max(a.act, b.act) * 0.35;
            if (actBoost > 0.06) {
              ctx.strokeStyle = `rgba(${palette.accent}, ${Math.min(0.65, distFactor * (palette.edgeAlpha + actBoost)).toFixed(3)})`;
              ctx.lineWidth = 0.75 + actBoost * 1.1;
            } else {
              ctx.strokeStyle = `rgba(${palette.edge}, ${(distFactor * palette.edgeAlpha).toFixed(3)})`;
              ctx.lineWidth = 0.75;
            }
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw traveling GNN message-passing pulses
      for (const p of gnnPulses) {
        const a = gnnNodes[p.fromIdx];
        const b = gnnNodes[p.toIdx];
        if (!a || !b) continue;
        const prog = Math.max(0, Math.min(1, (t - p.startT) / p.dur));
        const px = a.x + (b.x - a.x) * prog;
        const py = a.y + (b.y - a.y) * prog;

        ctx.strokeStyle = `rgba(${palette.accent}, ${(p.strength * 0.75).toFixed(3)})`;
        ctx.lineWidth = 1.1 + p.strength * 1.1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = `rgba(${palette.accent}, ${Math.min(0.95, p.strength * 0.95).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.7 + p.strength * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw nodes, expanding activation ripples, and subtle cursor rays
      for (const n of gnnNodes) {
        const cDist = mouse.active ? Math.hypot(mouse.x - n.x, mouse.y - n.y) : 9999;
        const nearCursor = cDist < CURSOR_DIST ? 1 - cDist / CURSOR_DIST : 0;
        if (nearCursor > 0) {
          ctx.strokeStyle = `rgba(${palette.accent}, ${(palette.cursorAlpha * nearCursor * 0.65).toFixed(3)})`;
          ctx.lineWidth = 0.8 + nearCursor * 0.4;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        if (n.ring > 0.06) {
          const expand = (1 - n.ring) * 14 + 3;
          ctx.strokeStyle = `rgba(${palette.accent}, ${(n.ring * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + expand, 0, Math.PI * 2);
          ctx.stroke();
        }

        const pulse = 0.8 + 0.2 * Math.sin(t * 1.5 + n.phase);
        const alpha = (palette.nodeAlpha + nearCursor * 0.35 + n.act * 0.6) * pulse;
        const isLit = n.act > 0.14 || nearCursor > 0.3;
        ctx.fillStyle = `rgba(${isLit ? palette.accent : palette.node}, ${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + nearCursor * 0.8 + n.act * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = (now) => {
      const t = now / 1000;
      const palette = PALETTES[getTheme()];
      if (currentEffect === 'gnn-wave') {
        renderGnnWave(t, palette);
      } else if (currentEffect === 'self-attention') {
        renderSelfAttention(t, palette);
      } else if (currentEffect === 'slam-graph') {
        renderSlam(t, palette);
      } else if (currentEffect === 'slam-graph-v2') {
        renderSlamV2(t, palette);
      } else if (currentEffect === 'physical-ai') {
        renderPhysicalAI(t, palette);
      } else if (currentEffect === 'neural-pulse') {
        renderNeuralPulse(t, palette);
      } else if (currentEffect === 'robotic-arm') {
        renderRoboticArm(t, palette);
      } else {
        renderGradientFlow(t, palette);
      }
      requestAnimationFrame(render);
    };

    requestAnimationFrame(render);
  });
})();
