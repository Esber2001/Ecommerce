import { Box, Container, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useState } from "react";
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import WindowIcon from '@mui/icons-material/Window';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import MenuIcon from '@mui/icons-material/Menu';
import ElectricBikeOutlinedIcon from '@mui/icons-material/ElectricBikeOutlined';
import SportsEsportsOutlinedIcon from '@mui/icons-material/SportsEsportsOutlined';
import LaptopChromebookOutlinedIcon from '@mui/icons-material/LaptopChromebookOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import { Close } from "@mui/icons-material";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Links from "./links";

function Header3() {

    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
    setAnchorEl(null);
    };

    const [state, setState] = useState({
        top: false,
        left: false,
        bottom: false,
        right: false,
    });
    const toggleDrawer = (anchor, open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    
        setState({ ...state, [anchor]: open });
        };

    return(
        <Container sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 5
            }}> 

            
            <Box>
                <Button
                id="basic-button"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                sx={{
                    width: 222,
                    // @ts-ignore
                    backgroundColor: theme.palette.myColor.main,
                    color: theme.palette.text.secondary
                }}
                >
                <WindowIcon />    
                <Typography
                    sx={{
                        padding: "0",
                        textTransform: "capitalize",
                        mx: 1
                    }}
                >
                categories
                </Typography>
                {/* this box just for making space */}
                <Box sx={{flexGrow: 1}}/>
                <KeyboardArrowRightIcon />    
                </Button>
                
                <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                    list: {
                    'aria-labelledby': 'basic-button',
                    },
                }}
                sx={{".MuiList-root": {
                    width:222,
                    // @ts-ignore
                    backgroundColor: theme.palette.myColor.main
                    }
                }}
                >

                <MenuItem>
                    <ListItemIcon>
                        <ElectricBikeOutlinedIcon fontSize="small" />
                    </ListItemIcon>

                    <ListItemText>Bikes</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <LaptopChromebookOutlinedIcon fontSize="small" />
                    </ListItemIcon>

                    <ListItemText>Electronics</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <MenuBookOutlinedIcon fontSize="small" />
                    </ListItemIcon>

                    <ListItemText>Books</ListItemText>
                </MenuItem>

                <MenuItem>
                    <ListItemIcon>
                        <SportsEsportsOutlinedIcon fontSize="small" />
                    </ListItemIcon>

                    <ListItemText>Games</ListItemText>
                </MenuItem>


                </Menu>
            </Box>
            {useMediaQuery('(min-width:1200px)') &&(
                <Stack direction={"row"} gap={4}>
                    <Links title={"Home"} />
                    <Links title={"Mega menu"} />
                    <Links title={"Full Screen Menu"} />
                    <Links title={"Pages"} />
                    <Links title={"User Account"} />
                    <Links title={"Vendor Account"} />
                </Stack>
            )}
            

            {useMediaQuery('(max-width:1200px)') && (<IconButton onClick={toggleDrawer("top", true)}>
                <MenuIcon />
            </IconButton> )}


            <Drawer 
            anchor={"top"}
            open={state["top"]}
            onClose={toggleDrawer("top", false)}
            sx={{".MuiPaper-root.css-k1yagv-MuiPaper-root-MuiDrawer-paper": {height: "100%"}  }}
            >
        
                <Box 
                sx={{
                    width: 444,
                    mx: "auto",
                    mt: 6,
                    position: "relative",
                    pt: 10
                    }}
                >
                    <IconButton sx={{
                        "&:hover":{rotate: "180deg", transition: "0.5s", color: "red"},
                        position: "absolute",
                        top: 0, right: 10}}
                        onClick={toggleDrawer("top", false)}>
                        <Close />
                    </IconButton>

                    {[
                        {mainLink: "Home", subLink:["link1", "link2", "link3"]},
                        {mainLink: "Mega menu", subLink:["link1", "link2", "link3"]},
                        {mainLink: "Full screen menu", subLink:["link1", "link2", "link3"]},
                        {mainLink: "Pages", subLink:["link1", "link2", "link3"]},
                        {mainLink: "User account", subLink:["link1", "link2", "link3"]},
                        {mainLink: "Vendor account", subLink:["link1", "link2", "link3"]},
                    ].map((item)=>{
                        return (
                            <Accordion key={item.mainLink} elevation={0} sx={{bgcolor: "initial"}}>

                            <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="panel1-content"
                            id="panel1-header"
                            >
                                <Typography component="span">{item.mainLink}</Typography>
                            </AccordionSummary>
    
                            <List sx={{py: 0, my: 0}}>
                                {item.subLink.map((link)=> {
                                    return (
                                        <ListItem key={link} sx={{py: 0, my: 0}}>
                                            <ListItemButton>
                                            <ListItemText primary={link} />
                                            </ListItemButton>
                                        </ListItem>
                                    )
                                })}
                            </List>
                            
    
                        </Accordion>
                        )
                    })}

                </Box>
            </Drawer>


        
        </Container>
    )
}

export default Header3;