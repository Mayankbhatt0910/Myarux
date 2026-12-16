import { useEffect, useRef } from 'react'

const { PI, sin, cos, min, max, floor, acos, tan, sqrt } = Math

// Exact same 4 shapes: [x, y, z, rx, ry, rz, isZYX]
const shapes = [
  t => { const a = PI * (1 - t); return [cos(a) * 4.4, sin(a) * 2.4 - 3.1, sin(t * PI) * 0.6, 0, t * 2 - 1, a - PI / 2, 1] },
  (t, s) => [2.6 + sin(t * PI * 2) * 0.5, (t - 0.5) * 8, cos(t * PI * 2) * 0.5, 0, t * PI * 3 + s * 0.3, PI / 2, 0],
  (t, s) => { const a = t * PI * 4 + s * 0.25; return [cos(a) * 1.3 + 2, (t - 0.5) * 8, sin(a) * 1.3 - 1, 0, -a, PI / 2, 0] },
  (t, s) => { const a = t * PI * 6 + s * 0.2, r = 3.6 - t * 2; return [cos(a) * r, sin(a) * r, -t * 7, 0, 0.9, a - PI / 2, 1] }
]

const VS = `
attribute vec3 aPos;
attribute vec3 aNorm;
uniform mat4 uVP;
uniform mat4 uModel;
varying vec3 vPos;
varying vec3 vNorm;
void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vPos = wp.xyz;
  vNorm = normalize(mat3(uModel) * aNorm);
  gl_Position = uVP * wp;
}`

const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec3 uColor;
uniform float uOpacity;
uniform float uRough;
uniform float uMetal;
varying vec3 vPos;
varying vec3 vNorm;

const float INV_PI = 0.318309886;

vec3 pbrLight(vec3 N, vec3 V, vec3 L, vec3 lCol, vec3 diff, vec3 F0, float a2) {
  float NdotL = max(dot(N, L), 0.0);
  if (NdotL <= 0.0) return vec3(0.0);
  vec3 H = normalize(V + L);
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = max(dot(V, H), 0.0);
  float d = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = a2 * INV_PI / max(d * d, 0.0001);
  float k = (uRough + 1.0);
  k = (k * k) * 0.125;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);
  vec3 spec = (D * G * F) / max(4.0 * NdotV * NdotL, 0.001);
  return (diff * INV_PI + spec) * lCol * NdotL;
}

void main() {
  vec3 N = normalize(vNorm);
  vec3 V = normalize(vec3(0.0, 0.0, 8.0) - vPos);
  vec3 base = pow(uColor, vec3(2.2));
  vec3 diff = base * (1.0 - uMetal);
  vec3 F0 = mix(vec3(0.04), base, uMetal);
  float a = max(0.04, uRough * uRough);
  float a2 = a * a;

  // Ambient (#cfe0e3, intensity 2.4)
  vec3 col = diff * pow(vec3(0.8118, 0.8784, 0.8902), vec3(2.2)) * (2.4 * INV_PI);
  // Key light ([-4, 5, 6], #ffffff, intensity 2.3)
  col += pbrLight(N, V, normalize(vec3(-4.0, 5.0, 6.0)), vec3(2.3), diff, F0, a2);
  // Fill light ([5, -2, 1], #0F4650, intensity 1.2)
  col += pbrLight(N, V, normalize(vec3(5.0, -2.0, 1.0)), pow(vec3(0.0588, 0.2745, 0.3137), vec3(2.2)) * 1.2, diff, F0, a2);

  vec3 srgb = pow(max(col, 0.0), vec3(1.0 / 2.2));
  gl_FragColor = vec4(srgb * uOpacity, uOpacity);
}`

function smoothstep(x) {
  if (x <= 0) return 0
  if (x >= 1) return 1
  return x * x * (3 - 2 * x)
}

function eulerToQuat(out, rx, ry, rz, isZYX) {
  const c1 = cos(rx * 0.5), s1 = sin(rx * 0.5)
  const c2 = cos(ry * 0.5), s2 = sin(ry * 0.5)
  const c3 = cos(rz * 0.5), s3 = sin(rz * 0.5)
  if (isZYX) {
    out[0] = s1 * c2 * c3 - c1 * s2 * s3
    out[1] = c1 * s2 * c3 + s1 * c2 * s3
  } else {
    out[0] = s1 * c2 * c3 + c1 * s2 * s3
    out[1] = c1 * s2 * c3 - s1 * c2 * s3
  }
  out[2] = c1 * c2 * s3 - s1 * s2 * c3
  out[3] = c1 * c2 * c3 + s1 * s2 * s3
}

function slerp(out, a, b, t) {
  let bx = b[0], by = b[1], bz = b[2], bw = b[3]
  let dot = a[0] * bx + a[1] * by + a[2] * bz + a[3] * bw
  if (dot < 0) { dot = -dot; bx = -bx; by = -by; bz = -bz; bw = -bw }
  let s0, s1
  if (dot > 0.9995) {
    s0 = 1 - t; s1 = t
  } else {
    const th = acos(dot), inv = 1 / sin(th)
    s0 = sin((1 - t) * th) * inv
    s1 = sin(t * th) * inv
  }
  let x = a[0] * s0 + bx * s1, y = a[1] * s0 + by * s1, z = a[2] * s0 + bz * s1, w = a[3] * s0 + bw * s1
  const len = 1 / (sqrt(x * x + y * y + z * z + w * w) || 1)
  out[0] = x * len; out[1] = y * len; out[2] = z * len; out[3] = w * len
}

function compose(out, px, py, pz, q, sc) {
  const x = q[0], y = q[1], z = q[2], w = q[3]
  const x2 = x + x, y2 = y + y, z2 = z + z
  const xx = x * x2, xy = x * y2, xz = x * z2
  const yy = y * y2, yz = y * z2, zz = z * z2
  const wx = w * x2, wy = w * y2, wz = w * z2
  out[0] = (1 - (yy + zz)) * sc; out[1] = (xy + wz) * sc;       out[2] = (xz - wy) * sc;       out[3] = 0
  out[4] = (xy - wz) * sc;       out[5] = (1 - (xx + zz)) * sc; out[6] = (yz + wx) * sc;       out[7] = 0
  out[8] = (xz + wy) * sc;       out[9] = (yz - wx) * sc;       out[10] = (1 - (xx + yy)) * sc; out[11] = 0
  out[12] = px;                  out[13] = py;                  out[14] = pz;                  out[15] = 1
}

function mul4(out, a, b) {
  for (let c = 0; c < 4; c++) {
    const o = c * 4, b0 = b[o], b1 = b[o + 1], b2 = b[o + 2], b3 = b[o + 3]
    out[o]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3
    out[o + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3
    out[o + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3
    out[o + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3
  }
}

function makeBox(w, h, d) {
  const hx = w / 2, hy = h / 2, hz = d / 2
  const faces = [
    [[0, 0, 1],  [-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]],
    [[0, 0, -1], [hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]],
    [[1, 0, 0],  [hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]],
    [[-1, 0, 0], [-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]],
    [[0, 1, 0],  [-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]],
    [[0, -1, 0], [-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]]
  ]
  const pos = [], norm = [], idx = []
  faces.forEach(([n, ...verts], fi) => {
    verts.forEach(v => { pos.push(...v); norm.push(...n) })
    const b = fi * 4
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3)
  })
  return { pos: new Float32Array(pos), norm: new Float32Array(norm), idx: new Uint16Array(idx) }
}

function makeSphere(r, segs) {
  const pos = [], norm = [], idx = []
  for (let j = 0; j <= segs; j++) {
    const th = (j * PI) / segs, st = sin(th), ct = cos(th)
    for (let i = 0; i <= segs; i++) {
      const ph = (i * 2 * PI) / segs
      const nx = -cos(ph) * st, ny = ct, nz = sin(ph) * st
      pos.push(nx * r, ny * r, nz * r)
      norm.push(nx, ny, nz)
    }
  }
  const row = segs + 1
  for (let j = 0; j < segs; j++) {
    for (let i = 0; i < segs; i++) {
      const a = j * row + i, b = a + row
      idx.push(a, b, a + 1, b, b + 1, a + 1)
    }
  }
  return { pos: new Float32Array(pos), norm: new Float32Array(norm), idx: new Uint16Array(idx) }
}

export default function Scene({ progress }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' })
    if (!gl) return

    const compile = (type, src) => {
      const sh = gl.createShader(type)
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      return sh
    }
    const prog = gl.createProgram()
    const vs = compile(gl.VERTEX_SHADER, VS)
    const fs = compile(gl.FRAGMENT_SHADER, FS)
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const aPos = gl.getAttribLocation(prog, 'aPos')
    const aNorm = gl.getAttribLocation(prog, 'aNorm')
    const uVP = gl.getUniformLocation(prog, 'uVP')
    const uModel = gl.getUniformLocation(prog, 'uModel')
    const uColor = gl.getUniformLocation(prog, 'uColor')
    const uOpacity = gl.getUniformLocation(prog, 'uOpacity')
    const uRough = gl.getUniformLocation(prog, 'uRough')
    const uMetal = gl.getUniformLocation(prog, 'uMetal')

    const makeMesh = geo => {
      const pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, geo.pos, gl.STATIC_DRAW)
      const nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferData(gl.ARRAY_BUFFER, geo.norm, gl.STATIC_DRAW)
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.idx, gl.STATIC_DRAW)
      return { pb, nb, ib, count: geo.idx.length }
    }
    const bindMesh = m => {
      gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib)
    }

    const box = makeMesh(makeBox(0.07, 1.4, 0.75))
    const sphere = makeMesh(makeSphere(1, 24))

    const count = window.innerWidth < 768 ? 84 : 110
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = [0, 0]
    let groupRx = 0, groupRy = 0, pVal = 0, elapsed = 0, last = performance.now(), raf = 0, vpWidth = 10
    const vp = new Float32Array(16)
    const mGroup = new Float32Array(16), mLocal = new Float32Array(16), mWorld = new Float32Array(16)
    const qa = [0, 0, 0, 1], qb = [0, 0, 0, 1], q = [0, 0, 0, 1], qGroup = [0, 0, 0, 1], qId = [0, 0, 0, 1]

    const resize = () => {
      const dpr = min(window.devicePixelRatio || 1, 1.5)
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      canvas.width = max(1, floor(w * dpr))
      canvas.height = max(1, floor(h * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      const aspect = w / max(1, h)
      const f = 1 / tan((45 * PI) / 360)
      const near = 0.1, far = 100, nf = 1 / (near - far)
      const proj = new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0])
      const view = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -8, 1])
      mul4(vp, proj, view)
      vpWidth = 2 * tan((45 * PI) / 360) * 8 * aspect
    }

    const onMove = e => { mouse[0] = e.clientX / window.innerWidth - 0.5; mouse[1] = e.clientY / window.innerHeight - 0.5 }
    const onVis = () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0 }
      else { last = performance.now(); if (!raf) raf = requestAnimationFrame(tick) }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)

    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.CULL_FACE)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)

    const tick = now => {
      const delta = min(0.1, (now - last) / 1000)
      last = now
      elapsed += delta
      const s = still ? 0 : elapsed
      pVal += ((progress?.current || 0) - pVal) * min(1, delta * 4)

      groupRy += (mouse[0] * 0.3 - groupRy) * 0.05
      groupRx += (mouse[1] * 0.2 - groupRx) * 0.05
      const gScale = max(0.5, min(1, vpWidth / 10))

      // Group XYZ rotation (rz = 0)
      const cx = cos(groupRx * 0.5), sx = sin(groupRx * 0.5)
      const cy = cos(groupRy * 0.5), sy = sin(groupRy * 0.5)
      qGroup[0] = sx * cy; qGroup[1] = cx * sy; qGroup[2] = sx * sy; qGroup[3] = cx * cy
      compose(mGroup, 0, 0, 0, qGroup, gScale)

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniformMatrix4fv(uVP, false, vp)

      // 1. Opaque sphere (#0F4650)
      const ballScale = max(0, pVal - 2) * 0.3
      if (ballScale > 0.001) {
        gl.disable(gl.BLEND)
        gl.depthMask(true)
        bindMesh(sphere)
        gl.uniform3f(uColor, 15 / 255, 70 / 255, 80 / 255)
        gl.uniform1f(uOpacity, 1.0)
        gl.uniform1f(uRough, 0.2)
        gl.uniform1f(uMetal, 0.5)
        compose(mLocal, 0, -1.3, -1, qId, ballScale)
        mul4(mWorld, mGroup, mLocal)
        gl.uniformMatrix4fv(uModel, false, mWorld)
        gl.drawElements(gl.TRIANGLES, sphere.count, gl.UNSIGNED_SHORT, 0)
      }

      // 2. Translucent slats (#9FB8BD, opacity 0.38)
      gl.enable(gl.BLEND)
      gl.depthMask(false)
      bindMesh(box)
      gl.uniform3f(uColor, 159 / 255, 184 / 255, 189 / 255)
      gl.uniform1f(uOpacity, 0.38)
      gl.uniform1f(uRough, 0.35)
      gl.uniform1f(uMetal, 0.2)

      const k = max(0, min(2, floor(pVal)))
      const f = smoothstep(pVal - k)
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1)
        const sc = still ? 1 : max(0, min(1, s * 1.5 - t))
        if (sc <= 0.001) continue
        const sa = shapes[k](t, s)
        const sb = shapes[k + 1](t, s)
        const px = sa[0] + (sb[0] - sa[0]) * f
        const py = sa[1] + (sb[1] - sa[1]) * f
        const pz = sa[2] + (sb[2] - sa[2]) * f
        eulerToQuat(qa, sa[3], sa[4], sa[5], sa[6])
        eulerToQuat(qb, sb[3], sb[4], sb[5], sb[6])
        slerp(q, qa, qb, f)
        // Local rotateY(sin(s * 1.4 - t * 10) * 0.35)
        const ry = sin(s * 1.4 - t * 10) * 0.175
        const cr = cos(ry), sr = sin(ry)
        const qx = q[0], qy = q[1], qz = q[2], qw = q[3]
        q[0] = qx * cr - qz * sr
        q[1] = qy * cr + qw * sr
        q[2] = qz * cr + qx * sr
        q[3] = qw * cr - qy * sr
        compose(mLocal, px, py, pz, q, sc)
        mul4(mWorld, mGroup, mLocal)
        gl.uniformMatrix4fv(uModel, false, mWorld)
        gl.drawElements(gl.TRIANGLES, box.count, gl.UNSIGNED_SHORT, 0)
      }
      gl.depthMask(true)

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
      ;[box, sphere].forEach(m => { gl.deleteBuffer(m.pb); gl.deleteBuffer(m.nb); gl.deleteBuffer(m.ib) })
      gl.deleteShader(vs); gl.deleteShader(fs); gl.deleteProgram(prog)
    }
  }, [progress])

  return <canvas ref={ref} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
}