import React, { useState } from 'react'
import ThemeContext from '../context/ThemeContext'

const ThemeProvider = ({children}) => {

    const [theme ,setTheme] = useState(true)

    const handleChange = ()=>[

        setTheme(!theme)

    ]

  return (


    <ThemeContext.Provider value={{theme , handleChange}}>
        {children}
    </ThemeContext.Provider>

    
  )
}

export default ThemeProvider