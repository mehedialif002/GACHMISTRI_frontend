import React from 'react'

const Footer = () => {
  return (
    <>
      {/* ── FOOTER ── */}
      <footer style={{ background: '#141f12', padding: '2.5rem 0' }}>
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="lora" style={{ color: '#7aab74', fontSize: '1.1rem', fontWeight: 600 }}><img className='h-30' src='Logo/lo.png'></img></div>
          <div className='logo'><img src='Logo/foo.png'></img></div>
          <div className="dm" style={{ color: '#4a6147', fontSize: '0.85rem' }}>© 2025 PlantCare. Made with love for plant lovers.</div>
          <div className='logo'><img src='Logo/method.jpeg'></img></div>
        </div>
      </footer>
      
    </>
  )
}

export default Footer