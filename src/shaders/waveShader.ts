export const waveVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const waveFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float wave = sin(uv.x * 12.0 + uTime * 1.5) * 0.04;
    wave += sin(uv.y * 8.0 - uTime) * 0.03;
    float mixVal = smoothstep(0.2 + wave, 0.8 + wave, uv.y);
    vec3 color = mix(uColorA, uColorB, mixVal);
    float glow = pow(1.0 - abs(uv.y - 0.5 + wave) * 2.0, 3.0);
    color += glow * 0.15;
    gl_FragColor = vec4(color, 0.85);
  }
`
