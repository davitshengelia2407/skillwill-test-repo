// import { useContext, useState } from 'react';
// import styles from './Themes.module.css'
// import { ThemeContext } from '../../App';


// const Themes = () => {

//     const themes = useContext(ThemeContext)
//     const [theme, setTheme] = useState('light');
//     console.log(theme);
    


//     return(
//         <>
//             <ThemeContext.Provider value={theme}>
//                 <form>
//                     <input type="button" value="light" className={styles.light} onClick={() => {setTheme('light')}}/>
//                     <input type="button" value="dark" className={styles.dark} onClick={() => setTheme('dark')} />
//                 </form>
//             </ThemeContext.Provider>
//         </>
//     )
// }

import { useContext } from "react";

import styles from "./Themes.module.css";
import { ThemeContext } from "../Contexts/Contexts";



const Themes = () => {
  const context = useContext(ThemeContext);

  if (!context) return null;

  const { setTheme } = context;

  return (
    <form>
      <input
        type="button"
        value="light"
        className={styles.light}
        onClick={() => {
            setTheme("light")
            localStorage.setItem('theme', 'light')
         } }
      />

      <input
        type="button"
        value="dark"
        className={styles.dark}
        onClick={() => {
            setTheme("dark")
            localStorage.setItem('theme', 'dark')
         } }
      />
    </form>
  );
};

export default Themes;