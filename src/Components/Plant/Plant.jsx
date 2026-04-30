// import React from 'react'

// const Plant = ({ plant }) => {
//     const baseUrl = 'http://localhost:8000';
//   return (
//     <div>
//       <h2>{plant.name}</h2>
//       <p>{plant.description}</p>
//       <img className='w-70 h-70' src={`${baseUrl}${plant.image_url}`} alt={plant.name} />
//     </div>
//   )
// }

// export default Plant
import React, { useState } from 'react'

const Plant = ({ plant }) => {
  const baseUrl = 'http://localhost:8000'
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        .plant-card {
          font-family: 'DM Sans', sans-serif;
          background: #ffffff;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid #e4ede1;
          width: 280px;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
          cursor: pointer;
          position: relative;
        }
        .plant-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 24px 48px rgba(58, 107, 53, 0.14);
        }
        .plant-card-img-wrap {
          position: relative;
          width: 100%;
          height: 300px;
          overflow: hidden;
          background: linear-gradient(135deg, #eef4eb 0%, #d4eacf 100%);
        }
        .plant-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .plant-card:hover .plant-card-img-wrap img {
          transform: scale(1.06);
        }
        .plant-card-img-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 72px;
        }
        .plant-card-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 60px;
          background: linear-gradient(to top, rgba(30,61,26,0.18), transparent);
        }
        .plant-card-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(8px);
          border-radius: 50px;
          padding: 4px 12px;
          font-size: 11px;
          font-weight: 500;
          color: #3a6b35;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          border: 1px solid rgba(58,107,53,0.15);
        }
        .plant-card-body {
          padding: 18px 20px 20px;
        }
        .plant-card-name {
          font-family: 'Lora', Georgia, serif;
          font-size: 18px;
          font-weight: 600;
          color: #1e3d1a;
          margin: 0 0 8px;
          line-height: 1.3;
        }
        .plant-card-desc {
          font-size: 13px;
          color: #6b7f66;
          line-height: 1.65;
          font-weight: 300;
          margin: 0 0 16px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .plant-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #eef4eb;
          padding-top: 14px;
        }
        .plant-card-tags {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .plant-tag {
          background: #eef4eb;
          color: #3a6b35;
          font-size: 15px;
          font-weight: 500;
          padding: 3px 9px;
          border-radius: 50px;
        }
        .plant-card-btn {
          background: #3a6b35;
          color: white;
          border: none;
          border-radius: 50px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.2s ease;
          white-space: nowrap;
        }
        .plant-card-btn:hover {
          background: #2d5229;
        }
        .plant-card-dots {
          display: flex;
          gap: 4px;
          margin-bottom: 10px;
        }
        .plant-card-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
      `}</style>

      <div className="plant-card">
        {/* Image */}
        <div className="plant-card-img-wrap">
          {!imgError && plant.image_url ? (
            <img
              src={`${baseUrl}${plant.image_url}`}
              alt={plant.name}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="plant-card-img-placeholder">🌿</div>
          )}
          <div className="plant-card-overlay" />
          
        </div>

        {/* Body */}
        <div className="plant-card-body">
          

          <h2 className="plant-card-name">{plant.name}</h2>
          <p className="plant-card-desc">{plant.description}</p>

          {/* Footer */}
          <div className="plant-card-footer">
            <div className="plant-card-tags">
                <div className="plant-tag"> price: {plant.price}</div>
            </div>
            <button className="plant-card-btn">View Details →</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Plant