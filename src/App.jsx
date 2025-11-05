import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="hero">
      <div className="hero-left">
          <div className="div-1">
              <img className='profile-image' src="/personal-image.svg" alt=""/>
              <h4>Hi, I'm Muaaz Ahmad</h4>
              <p>I am a UI/UX Designer, engineering great large scale SaaS products for distribution giants.</p>
          </div>
      </div>
      <div className="hero-right">
        <div>
            <video loop playsInline autoPlay>
                <source src="/src/assets/01.mp4" />
            </video> 
        </div>
        <div>
          <iframe src="/src/assets/01.mp4" frameborder="0" className="hero-image" allow="autoplay; encrypted-media"></iframe>
        </div>
        <div>
          <iframe src="/src/assets/01.mp4" frameborder="0" className="hero-image" allow="autoplay; encrypted-media"></iframe>
        </div>
        <div>
        </div>
        <div>
        </div>
        <div>
        </div>
        <div>
        </div>
        <div>
        </div>
      </div>
    </div>
      
  )
}

export default App