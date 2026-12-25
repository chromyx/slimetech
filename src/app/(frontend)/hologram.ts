import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import type { Models3D } from '@/payload-types'

export async function mount(
  canvas: HTMLCanvasElement,
  model: Models3D,
  signal: AbortSignal,
  ready: () => void,
  quiet = false,
) {
  if (signal.aborted || !model.url) return
  const response = await fetch(model.url, { signal })
  if (!response.ok) throw new Error('Model unavailable')
  const g = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '')
  if (signal.aborted) return
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(28, 1, 0.01, 20000)
  const root = new T.Group()
  root.add(g.scene)
  g.scene.scale.multiplyScalar(model.scale)
  if (model.upAxis === 'z') root.rotation.x = -Math.PI / 2
  scene.add(root)
  const box = new T.Box3().setFromObject(root),
    R = box.getSize(new T.Vector3()).length() / 2
  root.position.sub(box.getCenter(new T.Vector3()))
  const additive = { transparent: true, depthWrite: false, blending: T.AdditiveBlending }
  const surface = new T.ShaderMaterial({
    ...additive,
    side: T.DoubleSide,
    vertexShader: `varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec3 n,v;void main(){float f=pow(max(0.,1.-abs(dot(normalize(n),normalize(v)))),2.2);float scan=.84+.16*step(.5,fract(gl_FragCoord.y/3.));gl_FragColor=vec4(vec3(1.,.004,.002)*(.011+.085*f)*scan,1.);}`,
  })
  const lines = new T.LineBasicMaterial({ ...additive, color: 0xff1616, opacity: 0.46 })
  const edges = new Map<T.BufferGeometry, T.EdgesGeometry>()
  const meshes: T.Mesh[] = []
  root.traverse((o) => {
    if (o instanceof T.Mesh) meshes.push(o)
  })
  for (const mesh of meshes) {
    const geo = mesh.geometry
    if (!edges.has(geo)) {
      geo.computeVertexNormals()
      edges.set(geo, new T.EdgesGeometry(geo, 24))
    }
    mesh.material = surface
    mesh.add(new T.LineSegments(edges.get(geo), lines))
  }
  // KiCad emits board layers and components as siblings. Only lift discrete parts.
  const axis = model.upAxis
  const parts = g.scene.children.flatMap((node) => {
    const size = new T.Box3().setFromObject(node).getSize(new T.Vector3())
    if (Math.max(size.x, size.z) > R * 0.85 && !node.userData.explode) return []
    const delta = node.userData.explode ? new T.Vector3().fromArray(node.userData.explode) : new T.Vector3()
    if (!node.userData.explode) delta[axis] = (R * 0.22 + size.y * 1.65) / model.scale
    return [{ node, base: node.position.clone(), delta }]
  })
  for (let i = 0; i < 5; i++) {
    const radius = R * (0.54 + i * 0.15)
    const ring = new T.Mesh(
      new T.RingGeometry(
        radius,
        radius + R * (i === 3 ? 0.005 : 0.0025),
        220,
        1,
        0.8 * i,
        i % 2 ? 4.8 : Math.PI * 2,
      ),
      new T.MeshBasicMaterial({
        ...additive,
        color: 0xff0000,
        opacity: 0.38 - i * 0.054,
        side: T.DoubleSide,
      }),
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = -R * 0.12
    scene.add(ring)
  }
  const comp = new EffectComposer(renderer),
    bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.12, 0.35, 0.32)
  comp.addPass(new RenderPass(scene, camera))
  comp.addPass(bloom)
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    lift = 0,
    frame = 0,
    last = 0,
    visible = false,
    first = true
  function schedule() {
    if (visible && !frame && !document.hidden) frame = requestAnimationFrame(draw)
  }
  // Time to settle, in ms. The same on every screen, whatever its refresh rate.
  const settle = quiet ? 1100 : 280
  function draw(now: number) {
    frame = 0
    if (!visible || signal.aborted) return
    const rect = canvas.getBoundingClientRect()
    const travel = Math.min(
      1,
      Math.max(0, (innerHeight * 0.5 - rect.top - rect.height * 0.5) / (innerHeight * 0.55)),
    )
    const target = canvas.dataset.expanded === 'true' ? 1 : Math.sin(Math.PI * travel) * (quiet ? 0.4 : 1)
    const ease = 1 - Math.exp(-Math.min(50, now - last) / settle)
    last = now
    x += (tx - x) * ease
    y += (ty - y) * ease
    lift += (target - lift) * ease
    for (const p of parts) p.node.position.copy(p.base).addScaledVector(p.delta, lift)
    const angle = 0.62 + x * 0.35,
      elev = 0.52 - y * 0.22
    const dist = (R / Math.sin(0.24435)) * Math.max(0.84, 1.18 / camera.aspect)
    camera.position.setFromSphericalCoords(dist, Math.PI / 2 - elev, angle)
    camera.lookAt(0, R * (-0.07 + lift * 0.16), 0)
    comp.render()
    if (first) {
      first = false
      ready()
    }
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(target - lift) > 0.002) schedule()
  }
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(2, devicePixelRatio, 1450 / w))
    renderer.setSize(w, h, false)
    comp.setPixelRatio(renderer.getPixelRatio())
    comp.setSize(w, h)
    schedule()
  })
  resize.observe(canvas)
  const visibility = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    schedule()
  })
  visibility.observe(canvas)
  const changes = new MutationObserver(schedule)
  changes.observe(canvas, { attributes: true, attributeFilter: ['data-expanded'] })
  window.addEventListener(
    'pointermove',
    (e) => {
      if (visible && e.pointerType !== 'touch') {
        tx = e.clientX / innerWidth - 0.5
        ty = e.clientY / innerHeight - 0.5
        schedule()
      }
    },
    { signal },
  )
  window.addEventListener('scroll', schedule, { signal, passive: true })
  document.addEventListener('visibilitychange', schedule, { signal })
  signal.addEventListener(
    'abort',
    () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      changes.disconnect()
      resize.disconnect()
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.LineSegments) {
          o.geometry.dispose()
          o.material.dispose()
        }
      })
      bloom.dispose()
      comp.dispose()
      renderer.dispose()
    },
    { once: true },
  )
}
