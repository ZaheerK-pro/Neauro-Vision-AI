import { useMediaQuery } from '@/hooks/useMediaQuery'
import { ParticleField } from './ParticleField'

export function AuthParticleLayer() {
  const isNarrow = useMediaQuery('(max-width: 767px)')
  return (
    <ParticleField
      count={isNarrow ? 90 : 170}
      spread={7.2}
      color="#bfdbfe"
      size={isNarrow ? 0.014 : 0.011}
    />
  )
}
