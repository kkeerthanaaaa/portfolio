/* Drawn illustrations of what each project does. Deliberately not screenshots. */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 }

function Document() {
  return (
    <>
      <rect x="110" y="24" width="180" height="232" {...stroke} />
      {[52, 68, 84, 128, 144, 160, 204, 220].map((y, i) => <rect key={y} x="130" y={y} width={[120, 140, 90, 136, 110, 128, 100, 70][i]} height="4" fill="currentColor" opacity="0.35" />)}
      {[[124, 44, 154, 50], [124, 120, 154, 50], [124, 196, 120, 34]].map(([x, y, w, h], i) => <rect key={y} className="art-blink" style={{ animationDelay: `${i}s` }} x={x} y={y} width={w} height={h} {...stroke} strokeDasharray="5 4" />)}
      <line className="art-scan" x1="86" x2="314" y1="30" y2="30" stroke="currentColor" strokeWidth="2" />
    </>
  )
}

function Voice() {
  const bars = [14, 30, 52, 34, 80, 112, 66, 40, 92, 130, 76, 48, 100, 60, 28, 46, 70, 36, 18]
  return (
    <>
      {bars.map((h, i) => <rect key={i} className="art-wave" style={{ animationDelay: `${(i % 7) * -0.23}s` }} x={29 + i * 18.5} y={140 - h / 2} width="5" height={h} fill="currentColor" />)}
      <text x="40" y="52" fontSize="26" fill="currentColor">ನಮಸ್ಕಾರ</text>
      <text x="262" y="58" fontSize="26" fill="currentColor">প্রণাম</text>
      <text x="52" y="244" fontSize="26" fill="currentColor">नमस्ते</text>
      <text x="254" y="246" fontSize="22" fontStyle="italic" fill="currentColor">joy?</text>
    </>
  )
}

function Tree() {
  const nodes = [[200, 40], [110, 116], [290, 116], [60, 208], [160, 208], [250, 208], [340, 208]]
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]
  const path = [0, 2, 5]
  return (
    <>
      {edges.map(([a, b]) => <line key={b} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="currentColor" opacity="0.4" />)}
      <polyline className="art-trace" points={path.map((i) => nodes[i].join(',')).join(' ')} {...stroke} strokeWidth="3" />
      {nodes.map(([x, y], i) => <rect key={i} x={x - 9} y={y - 9} width="18" height="18" transform={`rotate(45 ${x} ${y})`} fill={path.includes(i) ? 'currentColor' : 'none'} stroke="currentColor" />)}
      <text x="250" y="248" textAnchor="middle" fontSize="14" fill="currentColor">retriever.py · cited lines</text>
    </>
  )
}

const art: Record<string, { Draw: () => React.JSX.Element; label: string }> = {
  docintel: { Draw: Document, label: 'A scan line passing over a document and boxing its fields' },
  'multilingual-sentiment-emotion': { Draw: Voice, label: 'A sound wave surrounded by greetings in Indian scripts' },
  'codebase-rag': { Draw: Tree, label: 'A path traced through a syntax tree to one function' },
}

export default function Art({ slug }: { slug: string }) {
  const item = art[slug]
  if (!item) return null
  return (
    <svg viewBox="0 0 400 280" className="w-full transition-transform duration-700 group-hover/project:scale-[1.04]" role="img" aria-label={item.label}>
      <item.Draw />
    </svg>
  )
}
