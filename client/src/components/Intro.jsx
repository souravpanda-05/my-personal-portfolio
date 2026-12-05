
import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { AnimatePresence, motion } from 'framer-motion'

const matrixCharacters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ<>[]{}/01'

const rainColumns = Array.from({ length: 32 }, (_, index) => ({
  left: `${(index / 32) * 100}%`,
  duration: 4 + (index % 5) * 0.8,
  delay: (index % 8) * 0.35,
  characters: Array.from({ length: 32 }, (_, j) =>
    matrixCharacters[(index * 7 + j * 11) % matrixCharacters.length]
  ).join('\n'),
}))

function MatrixRain() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
      {rainColumns.map((column, index) => (
        <motion.div
          key={index}
          className="absolute top-[-100%] whitespace-pre font-mono text-[10px] leading-5 text-[#A3FF12] sm:text-xs"
          style={{ left: column.left }}
          animate={{
            y: ['0vh', '220vh'],
            opacity: [0.1, 0.8, 0.15],
          }}
          transition={{
            duration: column.duration,
            delay: column.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {column.characters}
        </motion.div>
      ))}
    </div>
  )
}

function MatrixCore() {
  const coreRef = useRef(null)
  const ringRef = useRef(null)

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.14
      coreRef.current.rotation.y += delta * 0.3

      const pulse =
        1 + Math.sin(state.clock.elapsedTime * 2) * 0.025

      coreRef.current.scale.setScalar(pulse)
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.17
      ringRef.current.rotation.x += delta * 0.08
    }
  })

  return (
    <>
      <ambientLight intensity={0.5} />

      <pointLight
        position={[3, 4, 5]}
        color="#A3FF12"
        intensity={25}
      />

      <pointLight
        position={[-4, -3, 3]}
        color="#7CFC00"
        intensity={12}
      />

      <Stars
        radius={50}
        depth={40}
        count={1200}
        factor={2}
        fade
        speed={0.7}
      />

      {/* Digital Core */}
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.45, 2]} />
          <meshBasicMaterial
            color="#A3FF12"
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>

        <mesh>
          <octahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial
            color="#18280C"
            emissive="#A3FF12"
            emissiveIntensity={1.4}
            wireframe
            metalness={0.8}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshBasicMaterial color="white" />
        </mesh>
      </group>

      {/* Holographic Rings */}
      <group ref={ringRef}>
        <mesh rotation={[1.1, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.012, 16, 160]} />
          <meshBasicMaterial color="#A3FF12" />
        </mesh>

        <mesh rotation={[0.5, 1.1, 0.6]}>
          <torusGeometry args={[2.4, 0.009, 16, 160]} />
          <meshBasicMaterial color="#D4FF8A" />
        </mesh>

        <mesh rotation={[1.5, 0.3, 1]}>
          <torusGeometry args={[2.7, 0.006, 16, 160]} />
          <meshBasicMaterial color="#6EAA12" />
        </mesh>
      </group>
    </>
  )
}

function ScanLine() {
  return (
    <motion.div
      className="pointer-events-none absolute left-0 right-0 z-10 h-[2px] bg-[#A3FF12]/70 shadow-[0_0_20px_#A3FF12]"
      initial={{ top: '-5%', opacity: 0 }}
      animate={{
        top: ['0%', '100%'],
        opacity: [0, 0.8, 0.8, 0],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  )
}

export default function Intro({ onComplete = () => {} }) {
  const [stage, setStage] = useState(0)
  const completedRef = useRef(false)
  const callbackRef = useRef(onComplete)

  callbackRef.current = onComplete

  const finishIntro = () => {
    if (completedRef.current) return

    completedRef.current = true
    callbackRef.current?.()
  }

  useEffect(() => {
    const nameTimer = setTimeout(() => setStage(1), 1600)
    const taglineTimer = setTimeout(() => setStage(2), 3650)
    const finishTimer = setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true
        callbackRef.current?.()
      }
    }, 5000)

    return () => {
      clearTimeout(nameTimer)
      clearTimeout(taglineTimer)
      clearTimeout(finishTimer)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.025,
        filter: 'blur(12px)',
      }}
      transition={{ duration: 0.65 }}
      className="fixed inset-0 z-[100] overflow-hidden bg-[#030503] text-white"
    >

      {/* Matrix Background */}
      <MatrixRain />

      {/* 3D Background */}
      <div className="absolute inset-0 opacity-60">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <MatrixCore />
        </Canvas>
      </div>

      {/* Digital Scan Effect */}
      <ScanLine />

      {/* Dark Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(3,5,3,0.35)_0%,rgba(3,5,3,0.82)_75%,#030503_100%)]" />

      {/* Header */}
      <div className="absolute left-6 right-6 top-6 z-30 flex items-center justify-between sm:left-10 sm:right-10">
        <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#A3FF12]">
          DIGITAL / EXPERIENCE
        </span>

        <span className="rounded-full border border-[#A3FF12]/30 bg-[#A3FF12]/[0.06] px-4 py-2 font-mono text-[9px] tracking-widest text-[#A3FF12]">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#A3FF12] animate-pulse" />
          SYSTEM ONLINE
        </span>
      </div>

      {/* Main Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center">

        <AnimatePresence mode="wait">

          {/* Stage 1 */}
          {stage === 0 && (
            <motion.div
              key="matrix"
              initial={{
                opacity: 0,
                scale: 0.75,
                filter: 'blur(15px)',
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
              }}
              exit={{
                opacity: 0,
                scale: 1.2,
                filter: 'blur(12px)',
              }}
              transition={{ duration: 0.65 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#A3FF12]">
                Initializing Experience
              </p>

              <div className="mt-8 font-mono text-3xl font-bold tracking-[0.15em] text-white sm:text-5xl md:text-6xl">
                SYSTEM
                <span className="text-[#A3FF12]">_BOOT</span>
              </div>

              <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-gray-500">
                DECODING DIGITAL IDENTITY...
              </p>
            </motion.div>
          )}

          {/* Stage 2: Full Name Reveal */}
          {stage === 1 && (
            <motion.div
              key="identity"
              initial={{
                opacity: 0,
                y: 35,
                filter: 'blur(15px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              exit={{
                opacity: 0,
                y: -25,
                filter: 'blur(10px)',
              }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-[#A3FF12] sm:text-xs">
                IDENTITY VERIFIED / 001
              </p>

              <div className="font-mono text-4xl font-black tracking-[0.03em] text-white drop-shadow-[0_0_25px_rgba(163,255,18,0.3)] sm:text-6xl md:text-7xl">
                SOURAV
                <span className="text-[#A3FF12]">.</span>
              </div>

              <p className="mt-5 font-mono text-sm tracking-[0.35em] text-[#A3FF12] sm:text-xl">
                KUMAR PANDA
              </p>

              <div className="mx-auto mt-8 h-px w-40 bg-gradient-to-r from-transparent via-[#A3FF12] to-transparent" />
            </motion.div>
          )}

          {/* Stage 3: Final Reveal */}
          {stage === 2 && (
            <motion.div
              key="reveal"
              initial={{
                opacity: 0,
                y: 25,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-[#A3FF12]">
                ACCESS GRANTED
              </p>

              <div className="mt-7 font-mono text-2xl font-bold tracking-[0.06em] text-white sm:text-4xl md:text-5xl">
                CODE. CREATE.
              </div>

              <div className="mt-4 font-mono text-3xl font-bold tracking-[0.1em] text-[#A3FF12] drop-shadow-[0_0_20px_rgba(163,255,18,0.5)] sm:text-5xl">
                VALIDATE_
              </div>

              <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.22em] text-gray-400 sm:text-xs">
                Full-Stack Developer / CSV Validation Analyst
              </p>
            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* Terminal Messages */}
      <div className="absolute bottom-24 left-6 z-30 font-mono text-[8px] leading-5 text-[#A3FF12]/60 sm:left-10 sm:text-[9px]">
        <p>root@sourav:~$ loading_matrix.exe</p>
        <p>root@sourav:~$ decoding_identity...</p>
        <p className="text-[#A3FF12]">root@sourav:~$ portfolio_ready ✓</p>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-7 left-6 right-6 z-30 flex items-center gap-4 sm:left-10 sm:right-10">

        <span className="whitespace-nowrap font-mono text-[9px] tracking-widest text-gray-500">
          BOOT SEQUENCE
        </span>

        <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-[#A3FF12] shadow-[0_0_12px_#A3FF12]"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 5, ease: 'linear' }}
          />
        </div>

        <span className="font-mono text-[9px] text-[#A3FF12]">
          05 SEC
        </span>
      </div>

      {/* Skip Intro */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute right-6 top-[75px] z-40 rounded-full border border-white/15 bg-black/50 px-4 py-2 font-mono text-[9px] uppercase tracking-widest text-gray-400 backdrop-blur-xl transition hover:border-[#A3FF12] hover:text-[#A3FF12] sm:right-10"
      >
        Skip Intro ↗
      </button>

    </motion.div>
  )
}
