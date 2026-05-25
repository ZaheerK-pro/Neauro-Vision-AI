/** Cool-only lights for auth canvas — avoids red tint from global SceneLights */

export function AuthSceneLights() {
  return (
    <>
      <ambientLight intensity={0.32} />
      <pointLight position={[5, 6, 7]} intensity={0.8} color="#93c5fd" distance={22} decay={2} />
      <pointLight position={[-7, -4, 5]} intensity={0.36} color="#94a3b8" distance={20} decay={2} />
      <pointLight position={[0, -5, 6]} intensity={0.28} color="#22d3ee" distance={16} decay={2} />
      <spotLight
        position={[0, 10, 6]}
        angle={0.34}
        penumbra={0.72}
        intensity={0.6}
        color="#f1f5f9"
      />
    </>
  )
}
