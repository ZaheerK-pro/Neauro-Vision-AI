export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="#ff1744" />
      <spotLight
        position={[0, 8, 4]}
        angle={0.4}
        penumbra={0.5}
        intensity={1}
        color="#ffffff"
      />
    </>
  )
}
