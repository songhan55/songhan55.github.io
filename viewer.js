// The indexed mesh is a local script so the viewer also works from a file:// URL.
// A small orthographic software renderer only draws on input, including on PCs without WebGL.
window.cadModels = {};
function attachViewer(panel, name, tr, icon) {
  let disposed = false;
  let release;
  const src = './assets/models/' + name + '.js';
  panel.textContent = tr(['모델 불러오는 중…', 'Loading model…']);
  function fallback() {
    if (disposed) return;
    panel.innerHTML = '<img alt="' + tr(['서보 마운트와 힌지', 'Servo mount and hinge']) +
      '" src="./assets/kinetic-mount.webp"><p class="note">' + tr(['3D 모델을 열 수 없어 렌더링 이미지를 표시합니다.', 'Showing the rendered image because the model could not be loaded.']) + '</p>';
  }
  function setup() {
    if (disposed) return;
    const tips = tr(['드래그 또는 방향키로 회전', 'Drag or use arrow keys to rotate']);
    const buttons = [
      ['left', 'right', ['왼쪽으로 회전', 'Rotate left']],
      ['right', 'right', ['오른쪽으로 회전', 'Rotate right']],
      ['out', 'minus', ['축소', 'Zoom out']],
      ['in', 'plus', ['확대', 'Zoom in']],
      ['center', 'reset', ['처음 각도로', 'Reset view']]
    ];
    panel.innerHTML = '<canvas tabindex="0" aria-label="3D CAD · ' + tips + '"></canvas>' +
      '<div class="viewbar"><span>' + tips + '</span><div class="viewbtns">' +
      buttons.map(([key, glyph, label]) => '<button type="button" class="icon-btn" data-view="' + key +
        '" title="' + tr(label) + '" aria-label="' + tr(label) + '">' +
        '<span class="rotate-' + key + '">' + icon(glyph) + '</span></button>').join('') + '</div></div>';
    const canvas = panel.querySelector('canvas');
    const context = canvas.getContext('2d');
    if (!context || !cadModels[name]) { fallback(); return; }
    const [n, faceCount, encoded] = cadModels[name];
    const raw = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    const verts = new Int16Array(raw.buffer, 0, 3*n);
    const faces = new Uint16Array(raw.buffer, 6*n, faceCount*3);
    const colors = raw.subarray(6*(n + faceCount));
    const x = new Float32Array(n), y = new Float32Array(n), z = new Float32Array(n);
    const palette = [[163,184,209],[28,99,230],[68,88,123],[51,61,81]];
    let angle, pitch, zoom, drag, request, frame, depth;

    function reset() {
      angle = -2.30;
      pitch = .45;
      zoom = 1;
    }
    function draw() {
      request = 0;
      const w = canvas.width, h = canvas.height;
      if (!frame || !w || !h) return;
      const rgba = frame.data;
      rgba.fill(0);
      depth.fill(-Infinity);
      const ca = Math.cos(angle), sa = Math.sin(angle), cp = Math.cos(pitch), sp = Math.sin(pitch);
      let x1 = Infinity, x2 = -Infinity, y1 = Infinity, y2 = -Infinity;
      for (let i=0; i<n; i++) {
        const a = verts[i*3], b = verts[i*3+1], c = verts[i*3+2];
        const forward = ca*a + sa*b;
        x[i] = ca*b - sa*a;
        y[i] = sp*forward - cp*c;
        z[i] = cp*forward + sp*c;
        x1 = Math.min(x1,x[i]); x2 = Math.max(x2,x[i]);
        y1 = Math.min(y1,y[i]); y2 = Math.max(y2,y[i]);
      }
      const scale = .84*zoom*Math.min(w/(x2-x1),h/(y2-y1));
      for (let i=0; i<n; i++) {
        x[i] = w/2 + (x[i]-(x1+x2)/2)*scale;
        y[i] = h/2 + (y[i]-(y1+y2)/2)*scale;
        z[i] *= scale;
      }
      // Barycentric coverage and a depth buffer keep overlapping parts in the right order.
      for (let f=0; f<faceCount; f++) {
        const a=faces[f*3], b=faces[f*3+1], c=faces[f*3+2];
        const ax=x[a], ay=y[a], az=z[a];
        const bx=x[b]-ax, by=y[b]-ay, bz=z[b]-az;
        const cx=x[c]-ax, cy=y[c]-ay, cz=z[c]-az;
        const area=bx*cy-by*cx;
        if (area>=-1e-7) continue;
        const left=Math.max(0,Math.ceil(Math.min(ax,x[b],x[c])));
        const top=Math.max(0,Math.ceil(Math.min(ay,y[b],y[c])));
        const right=Math.min(w-1,Math.floor(Math.max(ax,x[b],x[c])));
        const bottom=Math.min(h-1,Math.floor(Math.max(ay,y[b],y[c])));
        if (right<left || bottom<top) continue;
        const nx=bz*cy-by*cz, ny=bx*cz-bz*cx, nz=-area;
        const length=Math.sqrt(nx*nx+ny*ny+nz*nz);
        const light=.47+.68*Math.max(0,(-.32*nx-.76*ny+.56*nz)/length);
        const shine=68*Math.pow(Math.max(0,(-.18*nx-.42*ny+.889*nz)/length),28);
        const material=palette[colors[f]];
        const r=material[0]*light+shine, g=material[1]*light+shine, blue=material[2]*light+shine;
        for (let iy=top; iy<=bottom; iy++) {
          for (let ix=left; ix<=right; ix++) {
            const u=((ix-ax)*cy-(iy-ay)*cx)/area;
            const v=(bx*(iy-ay)-by*(ix-ax))/area;
            if (u<0 || v<0 || u+v>1) continue;
            const k=iy*w+ix;
            const d=az+u*bz+v*cz;
            if (d<=depth[k]) continue;
            depth[k]=d;
            rgba[k*4]=r; rgba[k*4+1]=g; rgba[k*4+2]=blue; rgba[k*4+3]=255;
          }
        }
      }
      context.putImageData(frame,0,0);
    }
    function redraw() {
      pitch = Math.min(1.56,Math.max(-1.56,pitch));
      zoom = Math.min(3, Math.max(.5,zoom));
      if (!request) request = requestAnimationFrame(draw);
    }
    function move(key) {
      if (key === 'left') angle -= .27;
      if (key === 'right') angle += .27;
      if (key === 'up') pitch += .19;
      if (key === 'down') pitch -= .19;
      if (key === 'in') zoom *= 1.22;
      if (key === 'out') zoom /= 1.22;
      if (key === 'center') reset();
      redraw();
    }
    reset();
    const observer = new ResizeObserver(() => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const factor = Math.min(2, 1400/w);
      canvas.width = Math.round(w*factor);
      canvas.height = Math.round(h*factor);
      depth = new Float32Array(canvas.width*canvas.height);
      frame = context.createImageData(canvas.width,canvas.height);
      redraw();
    });
    observer.observe(canvas);
    panel.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => move(btn.dataset.view)));
    canvas.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = {x:e.clientX,y:e.clientY,id:e.pointerId};
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      angle -= (e.clientX - drag.x)*.012;
      pitch += (e.clientY - drag.y)*.012;
      drag.x=e.clientX; drag.y=e.clientY;
      redraw();
    });
    canvas.addEventListener('lostpointercapture', () => drag=null);
    canvas.addEventListener('touchstart', e => {
      // Only the model owns this gesture, so no synthetic tap should follow a drag.
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    canvas.addEventListener('keydown', e => {
      const key = ({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'in','=':'in','-':'out',Home:'center'})[e.key];
      if (key) { e.preventDefault(); move(key); }
    });
    release = () => { observer.disconnect(); cancelAnimationFrame(request); };
  }
  if (cadModels[name]) setup();
  else {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => { script.remove(); setup(); };
    script.onerror = () => { script.remove(); fallback(); };
    document.head.append(script);
  }
  return () => { disposed = true; release?.(); };
}
