// import React, { use } from 'react'
// import Plant from '../Plant/Plant'
// import { useEffect,useState } from 'react'
// const Plants = () => {
//     const [plants, setPlants] = useState([]);
//     useEffect(() => {
//         fetch('http://localhost:8000/api/plants/')
//           .then(response => response.json())
//           .then(data => {
            
//             setPlants(data);
//           })
//           .catch(error => {
//             console.error('Error fetching plants:', error);
//           });
//     }, []);

//   return (
//     <div className='grid grid-cols-3 align-items-center justify-items-center gap-4'>
//       {plants.map(plant =><Plant 
//         key={plant.id}
//          plant={plant} />)}
//     </div>
//   )
// }

// export default Plants
import React, { useEffect, useState } from 'react'
import Plant from '../Plant/Plant'

const Plants = () => {
  const [plants, setPlants] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:8000/api/plants/')
      .then(response => response.json())
      .then(data => {
        setPlants(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching plants:', error)
        setLoading(false)
      })
  }, [])

  return (
    <div style={{ background: '#f9f6f0', minHeight: '100vh', padding: '40px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '60px 0', fontFamily: 'DM Sans, sans-serif', color: '#9a8f82' }}>
            🌱 Loading plants...
          </div>
        )}

        {/* Empty */}
        {!loading && plants.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', fontFamily: 'DM Sans, sans-serif', color: '#9a8f82' }}>
            No plants found.
          </div>
        )}

        {/* Responsive Grid */}
        {!loading && plants.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '24px',
          }}>
            {plants.map(plant => (
              <Plant key={plant.id} plant={plant} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Plants