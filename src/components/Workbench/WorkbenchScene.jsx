import React, { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox, useTexture } from '@react-three/drei'
import laptopShot from '../../assets/workbench/laptop.webp'
import phoneShot from '../../assets/workbench/phone.webp'

// A workbench at night, lit by one lamp. Everything is built here in code, so there are no model files.
// One unit is roughly 10cm and the desk surface is y = 0.
// It only draws when something changes (frameloop='demand'), so it costs nothing while the page is still.

const FOV = 32
const START = new THREE.Vector3(-0.9, 2.8, 9.7)
const START_TARGET = new THREE.Vector3(0.15, 1.15, 0)
const NAVY = '#2c4161'
const BRASS = '#c8935a'

const clamp01 = (value) => Math.min(1, Math.max(0, value))
const ease = (t) => t * t * (3 - 2 * t)

const useScreenTexture = (url) => {
  const texture = useTexture(url)
  const gl = useThree((state) => state.gl)
  return useMemo(() => {
    const copy = texture.clone()
    copy.colorSpace = THREE.SRGBColorSpace
    copy.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy())
    copy.needsUpdate = true
    return copy
  }, [texture, gl])
}

const drawWood = () => {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const context = canvas.getContext('2d')
  context.fillStyle = '#6b452c'
  context.fillRect(0, 0, 1024, 512)
  // A small fixed-seed generator, so the grain is the same on every visit.
  let seed = 7
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  for (let i = 0; i < 260; i++) {
    const y = random() * 512
    const sway = 3 + random() * 9
    const phase = random() * 6
    context.strokeStyle = random() > 0.5 ? `rgba(38,20,10,${0.05 + random() * 0.16})` : `rgba(190,130,84,${0.04 + random() * 0.1})`
    context.lineWidth = 0.6 + random() * 2.6
    context.beginPath()
    for (let x = 0; x <= 1024; x += 32) context.lineTo(x, y + Math.sin((x / 1024) * Math.PI * 2 + phase) * sway)
    context.stroke()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2, 1)
  texture.anisotropy = 8
  return texture
}

const Room = () => {
  const wood = useMemo(drawWood, [])
  useEffect(() => () => wood.dispose(), [wood])
  return (
    <>
      <mesh position={[0, 3, -3.4]} receiveShadow>
        <planeGeometry args={[40, 18]} />
        <meshStandardMaterial color='#2a4064' roughness={0.95} />
      </mesh>
      <mesh position={[0, -0.11, -0.4]} receiveShadow>
        <boxGeometry args={[24, 0.22, 6]} />
        <meshStandardMaterial map={wood} roughness={0.55} />
      </mesh>
    </>
  )
}

// A cylinder running from one point to another.
const Rod = ({ from, to, radius = 0.045, color = BRASS }) => {
  const { position, quaternion, length } = useMemo(() => {
    const start = new THREE.Vector3(...from)
    const end = new THREE.Vector3(...to)
    const direction = end.clone().sub(start)
    return {
      position: start.clone().add(end).multiplyScalar(0.5),
      quaternion: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize()),
      length: direction.length(),
    }
  }, [from, to])
  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[radius, radius, length, 16]} />
      <meshStandardMaterial color={color} metalness={0.85} roughness={0.32} />
    </mesh>
  )
}

const LAMP = { base: [-1.75, 0.1, -1.7], elbow: [-2.05, 1.75, -1.7], head: [-0.85, 3.0, -1.15], aim: [0.35, 0, 0.55] }

const Lamp = ({ shadowSize }) => {
  const target = useMemo(() => {
    const object = new THREE.Object3D()
    object.position.set(...LAMP.aim)
    return object
  }, [])
  const tilt = useMemo(() => {
    const down = new THREE.Vector3(...LAMP.aim).sub(new THREE.Vector3(...LAMP.head)).normalize()
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), down)
  }, [])
  // The arm stops at the cap on top of the shade.
  const cap = useMemo(() => new THREE.Vector3(0, 0.32, 0).applyQuaternion(tilt).add(new THREE.Vector3(...LAMP.head)).toArray(), [tilt])

  return (
    <group>
      <mesh position={[LAMP.base[0], 0.05, LAMP.base[2]]} castShadow receiveShadow>
        <cylinderGeometry args={[0.46, 0.5, 0.1, 48]} />
        <meshStandardMaterial color={NAVY} metalness={0.4} roughness={0.45} />
      </mesh>
      <Rod from={LAMP.base} to={LAMP.elbow} />
      <Rod from={LAMP.elbow} to={cap} />
      <mesh position={LAMP.elbow} castShadow>
        <sphereGeometry args={[0.09, 24, 16]} />
        <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.3} />
      </mesh>

      <group position={LAMP.head} quaternion={tilt}>
        <mesh castShadow>
          <cylinderGeometry args={[0.15, 0.46, 0.55, 48, 1, true]} />
          <meshStandardMaterial color='#3a547c' metalness={0.35} roughness={0.4} side={THREE.FrontSide} />
        </mesh>
        <mesh scale={0.985}>
          <cylinderGeometry args={[0.15, 0.46, 0.55, 48, 1, true]} />
          <meshBasicMaterial userData={{ power: 'lamp' }} color='#ffd9a0' side={THREE.BackSide} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.1, 0.15, 0.08, 32]} />
          <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <sphereGeometry args={[0.13, 24, 16]} />
          <meshBasicMaterial userData={{ power: 'lamp' }} color='#fff1d6' toneMapped={false} />
        </mesh>
        <pointLight userData={{ power: 'lamp' }} position={[0, -0.45, 0]} color='#ffb765' intensity={5} distance={9} />
      </group>

      <primitive object={target} />
      <spotLight
        userData={{ power: 'lamp' }}
        position={LAMP.head}
        target={target}
        color='#ffc07a'
        intensity={95}
        angle={0.85}
        penumbra={0.9}
        decay={2}
        castShadow
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
        shadow-camera-near={0.6}
        shadow-camera-far={12}
      />
    </group>
  )
}

const KEY_ROWS = [14, 14, 13, 12]
const Keys = () => {
  const mesh = useRef(null)
  const count = KEY_ROWS.reduce((total, row) => total + row, 0) + 1
  useLayoutEffect(() => {
    const matrix = new THREE.Matrix4()
    let index = 0
    KEY_ROWS.forEach((keys, row) => {
      const width = 2.7 / keys
      for (let key = 0; key < keys; key++) {
        matrix.makeScale(width - 0.035, 1, 1).setPosition(-1.35 + width * (key + 0.5), 0, row * 0.2)
        mesh.current.setMatrixAt(index++, matrix)
      }
    })
    matrix.makeScale(1.3, 1, 1).setPosition(0, 0, 0.8)
    mesh.current.setMatrixAt(index, matrix)
    mesh.current.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} position={[0, 0.142, -0.82]} frustumCulled={false}>
      <boxGeometry args={[1, 0.024, 0.165]} />
      <meshStandardMaterial color='#0d1420' roughness={0.7} />
    </instancedMesh>
  )
}

const aluminium = { color: '#9aa6b5', metalness: 0.75, roughness: 0.38 }

const Laptop = ({ screenRef, onOpen }) => {
  const screen = useScreenTexture(laptopShot)
  const setCursor = (cursor) => () => { document.body.style.cursor = cursor }
  useEffect(() => () => { document.body.style.cursor = '' }, [])

  return (
    <group position={[0.1, 0, 0.1]} rotation={[0, -0.24, 0]}>
      <RoundedBox args={[3.2, 0.12, 2.2]} radius={0.05} smoothness={4} position={[0, 0.07, 0]} castShadow receiveShadow>
        <meshStandardMaterial {...aluminium} />
      </RoundedBox>
      <Keys />
      <mesh position={[0, 0.1315, 0.66]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.15, 0.66]} />
        <meshStandardMaterial color='#8793a3' metalness={0.6} roughness={0.5} />
      </mesh>

      <group position={[0, 0.12, -1.06]} rotation={[-0.3, 0, 0]}>
        <RoundedBox args={[3.2, 2.1, 0.07]} radius={0.034} smoothness={4} position={[0, 1.05, 0]} castShadow>
          <meshStandardMaterial {...aluminium} />
        </RoundedBox>
        <mesh position={[0, 1.06, 0.0365]}>
          <planeGeometry args={[3.12, 2.0]} />
          <meshStandardMaterial color='#05080d' roughness={0.35} />
        </mesh>
        <mesh
          ref={screenRef}
          position={[0, 1.07, 0.039]}
          onClick={onOpen}
          onPointerOver={setCursor('pointer')}
          onPointerOut={setCursor('')}
        >
          <planeGeometry args={[3.008, 1.88]} />
          <meshBasicMaterial userData={{ power: 'laptop' }} map={screen} toneMapped={false} />
        </mesh>
        <pointLight userData={{ power: 'laptop' }} position={[0, 1.0, 0.9]} color='#f3ead6' intensity={1.6} distance={4} />
      </group>
    </group>
  )
}

const Phone = () => {
  const screen = useScreenTexture(phoneShot)
  return (
    <group position={[2.2, 0, 0.6]} rotation={[0, -0.32, 0]}>
      <RoundedBox args={[0.62, 0.08, 0.6]} radius={0.035} smoothness={4} position={[0, 0.04, -0.12]} castShadow receiveShadow>
        <meshStandardMaterial color={NAVY} roughness={0.5} metalness={0.3} />
      </RoundedBox>
      <Rod from={[0, 0.06, -0.3]} to={[0, 0.8, -0.34]} radius={0.04} />
      <group position={[0, 0.09, 0]} rotation={[-0.3, 0, 0]}>
        <RoundedBox args={[0.8, 1.66, 0.085]} radius={0.04} smoothness={5} position={[0, 0.83, 0]} castShadow>
          <meshStandardMaterial color='#0b1018' metalness={0.6} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.83, 0.0435]}>
          <planeGeometry args={[0.725, 1.57]} />
          <meshBasicMaterial userData={{ power: 'phone' }} map={screen} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

const Mug = () => (
  <group position={[-1.85, 0, 0.7]}>
    <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.29, 0.26, 0.62, 48, 1, true]} />
      <meshStandardMaterial color='#47658f' roughness={0.35} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0.02, 0]}>
      <cylinderGeometry args={[0.26, 0.26, 0.03, 48]} />
      <meshStandardMaterial color='#47658f' roughness={0.35} />
    </mesh>
    <mesh position={[0, 0.54, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.28, 48]} />
      <meshStandardMaterial color='#2a150b' roughness={0.15} />
    </mesh>
    <mesh position={[-0.3, 0.32, 0]} castShadow>
      <torusGeometry args={[0.16, 0.04, 16, 32]} />
      <meshStandardMaterial color='#47658f' roughness={0.35} />
    </mesh>
  </group>
)

const Notebook = () => (
  <group position={[0.75, 0, 1.75]} rotation={[0, 0.16, 0]}>
    <RoundedBox args={[1.5, 0.07, 0.95]} radius={0.03} smoothness={3} position={[0, 0.036, 0]} castShadow receiveShadow>
      <meshStandardMaterial color='#26406a' roughness={0.8} />
    </RoundedBox>
    <mesh position={[0.5, 0.0725, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[0.05, 0.95]} />
      <meshStandardMaterial color={BRASS} roughness={0.6} />
    </mesh>
    <Rod from={[-0.5, 0.11, 0.25]} to={[0.28, 0.11, -0.2]} radius={0.033} color='#f3b35d' />
  </group>
)

// Switches the desk on once it is first shown: the lamp flickers, then the screens wake.
const POWER_ON = {
  lamp: (t) => (t < 0.35 ? 0 : t < 0.43 ? 0.5 : t < 0.55 ? 0.08 : ease(clamp01((t - 0.55) / 0.7))),
  laptop: (t) => ease(clamp01((t - 1.0) / 0.6)),
  phone: (t) => ease(clamp01((t - 1.35) / 0.5)),
}
const POWER_TIME = 1.9 // seconds

const PowerOn = ({ started }) => {
  const scene = useThree((state) => state.scene)
  const invalidate = useThree((state) => state.invalidate)
  const parts = useRef([])
  const time = useRef(0)

  useLayoutEffect(() => {
    const found = []
    scene.traverse((object) => {
      const part = object.userData.power ? object : object.material?.userData?.power ? object.material : null
      if (!part) return
      const { power } = part.userData
      const lit = part.isLight ? part.intensity : part.color.clone()
      found.push((t) => {
        const level = POWER_ON[power](t)
        if (part.isLight) part.intensity = lit * level
        else part.color.copy(lit).multiplyScalar(level)
      })
    })
    parts.current = found
    found.forEach((set) => set(time.current))
    return () => found.forEach((set) => set(POWER_TIME))
  }, [scene])

  useEffect(() => { if (started) invalidate() }, [started, invalidate])

  useFrame((_, delta) => {
    if (!started || time.current >= POWER_TIME) return
    time.current = Math.min(POWER_TIME, time.current + Math.min(delta, 0.05))
    parts.current.forEach((set) => set(time.current))
    invalidate()
  })
  return null
}

// Moves the camera. While pinned, scrolling carries it from the whole desk to the laptop screen.
const CameraRig = ({ motion, screenRef, onReady }) => {
  const { camera, size, invalidate } = useThree()
  const now = useRef({ progress: null, x: 0, y: 0 })
  const end = useRef(null)
  const scratch = useMemo(() => ({ from: new THREE.Vector3(), to: new THREE.Vector3(), target: new THREE.Vector3() }), [])
  const framesLeft = useRef(3)

  useEffect(() => {
    motion.current.invalidate = invalidate
    invalidate()
    const current = motion.current
    return () => { current.invalidate = undefined }
  }, [motion, invalidate, size])

  useFrame(({ gl }, delta) => {
    const { progress, pinned, x, y } = motion.current
    const state = now.current
    if (state.progress === null) Object.assign(state, { progress, x, y })
    const follow = 1 - Math.exp(-Math.min(delta, 0.05) * 9)
    state.progress += (progress - state.progress) * follow
    state.x += (x - state.x) * follow * 0.6
    state.y += (y - state.y) * follow * 0.6

    if (!end.current && screenRef.current) {
      screenRef.current.updateWorldMatrix(true, false)
      const position = screenRef.current.getWorldPosition(new THREE.Vector3())
      end.current = { position, normal: screenRef.current.getWorldDirection(new THREE.Vector3()) }
    }
    if (!end.current) return

    const aspect = size.width / size.height
    const { from, to, target } = scratch
    const t = pinned ? ease(clamp01(state.progress / 0.9)) : 0
    const halfAngle = Math.tan(THREE.MathUtils.degToRad(FOV / 2))

    // The further the aspect ratio is from wide, the further back the camera stands.
    from.copy(START).sub(START_TARGET).multiplyScalar(pinned ? Math.max(1, 1.6 / aspect) : Math.max(0.82, 1.1 / aspect))
    // Side to side: the pointer on desktop, the scroll position on phones.
    from.applyAxisAngle(THREE.Object3D.DEFAULT_UP, (pinned ? -state.x * 0.07 : 0.16 - state.progress * 0.75) * (1 - t))
    from.y += -state.y * 0.18 * (1 - t)
    from.add(START_TARGET)
    if (!pinned) from.x += 0.15

    const distance = Math.max(0.94 / halfAngle, 1.504 / (halfAngle * aspect)) * 1.03
    to.copy(end.current.normal).multiplyScalar(distance).add(end.current.position)
    camera.position.lerpVectors(from, to, t)
    target.lerpVectors(START_TARGET, end.current.position, t)
    camera.lookAt(target)

    // Shifts the picture right so the desk sits beside the text, then back to the middle.
    const shift = pinned ? 0.19 * (1 - t) : 0
    camera.setViewOffset(size.width, size.height, -shift * size.width, 0, size.width, size.height)

    const moving = Math.abs(progress - state.progress) > 0.0004 || Math.abs(x - state.x) > 0.002 || Math.abs(y - state.y) > 0.002
    if (framesLeft.current > 0 && --framesLeft.current === 0) {
      gl.shadowMap.autoUpdate = false // nothing on the desk moves, so the shadows are kept
      onReady()
    }
    if (moving || framesLeft.current > 0) invalidate()
  })

  return null
}

const WorkbenchScene = ({ motion, compact, started, onReady, onOpen }) => {
  const screenRef = useRef(null)
  return (
    <Canvas
      frameloop='demand'
      shadows='percentage'
      dpr={[1, 1.5]}
      camera={{ fov: FOV, near: 0.1, far: 60, position: START.toArray() }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y' }}
    >
      <color attach='background' args={['#0a1424']} />
      <hemisphereLight args={['#a9bcd9', '#2a2018', 1.1]} />
      <directionalLight position={[6, 5, 4]} color='#7fa6e6' intensity={0.45} />
      {/* Lamplight catching the wall behind the desk. */}
      <pointLight userData={{ power: 'lamp' }} position={[0.4, 2.3, -2.1]} color='#ffb56b' intensity={7} distance={7} />
      <Environment resolution={64} frames={1} environmentIntensity={0.4}>
        <Lightformer position={[-3, 4, 2]} scale={[3, 3, 1]} color='#ffc27d' intensity={3} target={[0, 0, 0]} />
        <Lightformer position={[5, 3, 3]} scale={[4, 4, 1]} color='#6f95d6' intensity={1.4} target={[0, 0, 0]} />
      </Environment>
      <Suspense fallback={null}>
        <Room />
        <Lamp shadowSize={compact ? 1024 : 2048} />
        <Laptop screenRef={screenRef} onOpen={onOpen} />
        <Phone />
        <Mug />
        <Notebook />
        <PowerOn started={started} />
        <CameraRig motion={motion} screenRef={screenRef} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}

export default WorkbenchScene
