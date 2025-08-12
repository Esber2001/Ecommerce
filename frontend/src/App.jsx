import Hero from "./component/2.hero/Hero";
import Header from "./component/1.header/Header";
import { ColorModeContext, useMode } from "./theme";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import Main from "./component/3.main/Main";
import Footer from "./component/4.footer/Footer";
import { useEffect, useState } from "react";
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

function App() {

  useEffect(()=>{
    window.addEventListener("scroll", () => {
      if(window.scrollY > 300){
        setshowScrollBtn(true)
      } else {
        setshowScrollBtn(false)
      }
    })
  }, [])

  const [showScrollBtn, setshowScrollBtn] = useState(false);
  const [theme, colorMode] = useMode();
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Header />
        <Box bgcolor={theme.palette.bg.main}>
          <Hero />
          <Main />
        </Box>
        <Footer />
        <a style={{opacity: showScrollBtn? 1: 0, transition: "0.5s"}} href="#up">
        <button className="scroll2top" onClick={()=>{
          window.scrollTo(0,0)
        }}>
          <KeyboardArrowUpIcon />
        </button>
      </a>
      </ThemeProvider>
    </ColorModeContext.Provider>
    
  )
}

export default App;
