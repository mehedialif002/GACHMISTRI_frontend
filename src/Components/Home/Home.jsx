import React, { useState, useEffect } from 'react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;

  // Auto-slider logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goSlide = (n) => {
    setCurrentSlide(n);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Playfair+Display:wght@700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Hind Siliguri', sans-serif; }
        .page { background: #0d1a0d; color: #e8f5e0; }
        .banner { position: relative; width: 100%; height: 350px; overflow: hidden; background: #0a120a; }
        .slide { position: absolute; inset: 0; opacity: 0; transition: opacity 1s ease; }
        .slide.active { opacity: 1; }
        .slide-bg { width: 100%; height: 100%; position: relative; display: flex; align-items: flex-end; padding: 24px 28px; }
        .slide-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.52); }
        .slide-caption { position: relative; z-index: 2; color: #fff; }
        .slide-caption p { font-size: 13px; opacity: 0.75; margin-bottom: 4px; letter-spacing: 0.04em; font-family: 'Hind Siliguri', sans-serif; }
        .slide-caption h3 { font-size: 20px; font-weight: 700; line-height: 1.3; font-family: 'Hind Siliguri', sans-serif; }
        .dots { position: absolute; bottom: 14px; right: 20px; display: flex; gap: 6px; z-index: 5; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,0.35); cursor: pointer; transition: background 0.3s; }
        .dot.active { background: #7ec95c; }
        .quotes-section { padding: 28px 20px 20px; background: #0d1a0d; }
        .section-label { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #7ec95c; margin-bottom: 16px; font-weight: 600; }
        .quote-card { border-left: 3px solid #3b6d11; height: 250px; weight: 200px ; padding: 10px 10px; margin-bottom: 12px; background: #132013; border-radius: 0 8px 8px 0; }
        .quote-text { font-size: 20px; font-weight: 700; color: #c8e6a0; line-height: 1.4; font-family: 'Hind Siliguri', sans-serif; }
        .stats-section { padding: 20px; background: #0a150a; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .stat-card { background: #132013; border-radius: 10px; padding: 14px; border: 0.5px solid #2a4020; }
        .stat-num { font-size: 26px; font-weight: 700; color: #7ec95c; line-height: 1; }
        .stat-label { font-size: 12px; color: #8ab87a; margin-top: 4px; line-height: 1.4; }
        .news-section { padding: 20px; background: #0d1a0d; }
        .news-card { background: #132013; border-radius: 10px; border: 0.5px solid #2a4020; padding: 14px 16px; margin-bottom: 10px; }
        .news-source { font-size: 11px; color: #7ec95c; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 6px; }
        .news-headline { font-size: 14px; color: #c8e6a0; line-height: 1.5; font-weight: 500; }
        .news-date { font-size: 11px; color: #5a7a4a; margin-top: 6px; }
        .news-link { display: inline-block; margin-top: 8px; font-size: 12px; color: #7ec95c; text-decoration: none; border: 0.5px solid #3b6d11; border-radius: 5px; padding: 4px 10px; }
        .footer { padding: 20px; text-align: center; background: #060e06; border-top: 0.5px solid #2a4020; }
        .footer p { font-size: 13px; color: #5a7a4a; line-height: 1.7; }
        .footer strong { color: #7ec95c; }
        .sesh { height: 200px; width: 500px; }
        .section-label { font-size: 30px;}
      `}</style>

      <div className="page">
        <div className="banner" id="banner">
          {/* Slide 0 */}
                   <div className={`slide ${currentSlide === 0 ? 'active' : ''}`}>
  <div className="slide-bg">
    <img 
      src="/Logo/ds.png" 
      alt="Panthakunja Park" 
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }} 
    />
    
    <div className="slide-caption">
      <p>পান্থকুঞ্জ পার্ক, ঢাকা — ডিসেম্বর ২০২৪</p>
      <h3>কাটা গাছের গুড়ি — ৪০ প্রজাতির ২,০০০ গাছ নিশ্চিহ্ন</h3>
    </div>
  </div>
</div>

          {/* Slide 1 */}
          <div className={`slide ${currentSlide === 1 ? 'active' : ''}`}>
  <div className="slide-bg">
    <img 
      src="/Logo/plant.jpg" 
       
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }} 
    />
    
    <div className="slide-caption">
      <p>পান্থকুঞ্জ পার্ক, ঢাকা — ডিসেম্বর ২০২৪</p>
      <h3>কাটা গাছের গুড়ি — ৪০ প্রজাতির ২,০০০ গাছ নিশ্চিহ্ন</h3>
    </div>
  </div>
</div>

          {/* Slide 2 */}
          <div className={`slide ${currentSlide === 2 ? 'active' : ''}`}>
  <div className="slide-bg">
    <img 
      src="/Logo/heatwave.jpg" 
      alt="Panthakunja Park" 
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }} 
    />
    
    <div className="slide-caption">
      <p>সংকট — ১ গাছ, ২৮ জন মানুষ</p>
      <h3>ঢাকায় প্রতিটি গাছকে বাঁচাতে হবে ২৮ জনের অক্সিজেনের জন্য</h3>
    </div>
  </div>
</div>


          {/* Slide 3 */}
                    <div className={`slide ${currentSlide === 3 ? 'active' : ''}`}>
  <div className="slide-bg">
    <img 
      src="/Logo/b.jpg" 
      alt="Panthakunja Park" 
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }} 
    />
    
    <div className="slide-caption">
      <p>সংকট — ১ গাছ, ২৮ জন মানুষ</p>
      <h3>ঢাকায় প্রতিটি গাছকে বাঁচাতে হবে ২৮ জনের অক্সিজেনের জন্য</h3>
    </div>
  </div>
</div>
          {/* Dots Navigation */}
          <div className="dots">
            {[0, 1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={`dot ${currentSlide === i ? 'active' : ''}`} 
                onClick={() => goSlide(i)}
              ></div>
            ))}
          </div>
        </div>
        <div>
<br></br>

        <div className="section-label">আমাদের কথা</div>
        <div className="quotes-section grid grid-cols-3">
          
          <div className="quote-card"><div className="quote-text">শেষ কবে গাছ লাগিয়েছেন?</div>
          <div>
            <img className='sesh' src='Logo/plant.jpg'></img>
          </div>
          </div>
          
          <div className="quote-card"><div className="quote-text">তিলোত্তমার এমন হাল কে চেয়েছিলো?</div>
          <div>
            <img className='sesh' src='Logo/tilo.jpeg'></img>
          </div>
          </div>
          <div className="quote-card"><div className="quote-text">গাছ বাঁচলে বাঁচবো আমরা।</div>
          <div>
            <img className='sesh' src='Logo/ga.jpg'></img>
            </div>
          </div>
        </div>
</div>
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-num">২%</div>
            <div className="stat-label">ঢাকার বর্তমান সবুজ আচ্ছাদন (১৯৮৯ সালে ছিল ১৭%)</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">২,০০০+</div>
            <div className="stat-label">পান্থকুঞ্জ পার্কে কাটা গাছ — ৪০টি প্রজাতি</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">২৮ জন</div>
            <div className="stat-label">ঢাকায় একটি গাছের উপর নির্ভরশীল মানুষের সংখ্যা</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">৪,২০০+</div>
            <div className="stat-label">গত বছর ঢাকায় নিধন হওয়া গাছের সংখ্যা</div>
          </div>
        </div>

        <div className="news-section">
          
          <div className="news-card">
            <div className="news-source">Context / Thomson Reuters Foundation</div>
            <div className="news-headline">ঢাকার সবুজ স্থান ১৯৮৯ সাল থেকে ১৭% থেকে মাত্র ২%-এ নেমে এসেছে। পান্থকুঞ্জ পার্ক বাঁচাতে ১৩৭ দিনের অবিরাম অবস্থান।</div>
            <div className="news-date">মে ২০২৫</div>
            <a className="news-link" href="https://www.context.news/nature/no-trees-no-birds-no-shade-a-sit-in-for-dhakas-last-parks">পড়ুন →</a>
          </div>
          <div className="news-card">
            <div className="news-source">The Financial Express Bangladesh</div>
            <div className="news-headline">ঢাকায় একটি গাছ ২৮ জন মানুষের অক্সিজেন সরবরাহ করছে — বিশেষজ্ঞরা একে 'গুরুতর পরিবেশ সংকট' বলছেন।</div>
            <div className="news-date">২০২৫</div>
            <a className="news-link" href="https://thefinancialexpress.com.bd/environment/falling-tree-coverage-dhaka-faces-environmental-crisis">পড়ুন →</a>
          </div>
          
        </div>

        <div className="footer">
          <p><strong>গাছ লাগান। শহর বাঁচান।</strong><br/>ঢাকার প্রতিটি গাছ আমাদের ভবিষ্যত。<br/></p>
        </div>
      </div>
    </>
  );
};

export default Home;