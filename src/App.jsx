import { useState } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light');
  function changeTheme(){
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
      <div className={`app ${theme + '-theme'}`}>
        {
          theme === 'light'
          ? <button className='btn' onClick={changeTheme} style={{background:'rgb(27, 26, 26)', color:'white'}}>Dark Theme</button>
          : <button className='btn' onClick={changeTheme} style={{background:'white', color:'black'}}>Light Theme</button>
        }
      </div>
  )
}

export default App
