// components/Heavy.tsx
export default function Heavy() {
  // Simulate heavy work
  const now = performance.now()
  while (performance.now() - now < 50) {}
  console.log('Heavy loaded')
  return <div>...............--- Heavy Component Loaded!---.............</div>
}
