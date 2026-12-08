import { Box,  Dialog,  Stack,  Typography,  } from '@mui/material'
import React, { useState } from 'react'
import BarChartIcon from '@mui/icons-material/BarChart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import five from '../../assets/img/five.png';
import { TextField,  InputAdornment, Button } from "@mui/material";
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const Header = ({ cart }) => {
  const [favorite, setFavorite] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <nav className="navbar" style={{ backgroundColor: '#0000001f' }}>
        <div className="container">
           <div className="header-block" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <Box style={{ display: 'flex', gap: '30px' }}>
            <Typography size="small">Доставка и оплата</Typography>
            <Typography size="small">Контакты</Typography>
          </Box>

          <Box>
            <Typography size="small"> <span style={{  color: '#00000075' }}>
              Построй и обустрой</span> Всё для дома, дачи и стройки!</Typography>
          </Box>

          <Box style={{ display: 'flex', gap: '20px' }}>
            <BarChartIcon />
            <FavoriteBorderIcon onClick={() => setFavorite(!favorite)} color={favorite ? 'error' : 'inherit'} />
            <ShoppingCartIcon />
              <span>{cart.length}</span>
          </Box>
           </div>
        

        </div>
      </nav>
     <div className='container header-middle-row' style={{ marginTop: '20px' , display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
     <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
       <img src={five} alt="" />
       <Typography variant="h6">+7 (499) 719-99-94</Typography>
     </div>
     <div>
     <TextField
  label="Что ищем...?"
  variant="outlined"
  sx={{ width: { xs: "100%", sm: "300px" } }}
  slotProps={{
    input: {
      endAdornment: (
        <InputAdornment position="end">
          <Button variant="contained">
            Поиск
          </Button>
        </InputAdornment>
      ),
    },
  }}
/>
      
     </div>

    <div className='header-socials' style={{ display: 'flex', gap: '10px' }}>
       <InstagramIcon />
       <FacebookIcon />
       <YouTubeIcon />
    </div>

    <div className='header-actions' style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} sx={{ padding: '40px' }} >
        <Typography variant="h6">Адреса магазинов</Typography>
        <Typography variant="body1">Здесь будет информация о магазинах</Typography>
        <Button variant="contained" style={{ marginTop: '10px' }} onClick={() => setDialogOpen(false)} >
          Закрыть
        </Button>
      </Dialog>
      <Button variant="contained" style={{ backgroundColor: 'orange' }} onClick={() => setDialogOpen(true)}>
        Адреса магазинов
      </Button>
     <Button variant='contained' style={{ width: '3px', height: '40px' }}> 
       <PersonIcon />
     </Button>
    </div>
     </div>
     <header className='header'>
     <div className='container header-bottom-row' style={{ width: '100%', marginTop: '20px' }}>
      <div className='catalog-button-container' style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

       <div >
        <Button variant="contained" onClick={() => setMenuOpen(!menuOpen)}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
           <MenuIcon />
            <span>Каталог</span>
         </div>
         <Stack>
          {menuOpen && (
            <div style={{ position: 'absolute', top: '100%', left: 0, 
            backgroundColor: 'lightblue', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', padding: '10px', display: 'flex', gap: '10px' }}>
             <Link variant="body1" to="/" style={{ color: 'black' }}>Home</Link>
          <Link variant="body1" to="/about" style={{ color: 'black' }}>About</Link>
          <Link variant="body1" to="/contact" style={{ color: 'black' }}>Contact</Link>
          <Link variant="body1" to="/skills" style={{ color: 'black' }}>Skills</Link>
          <Link variant="body1" to="/projects" style={{ color: 'black' }}>Projects</Link>
          <Link variant="body1" to="/servis" style={{ color: 'black' }}>Servis</Link>
            </div>
          )}
         </Stack>
        </Button>
       </div>

        <div className='header-nav-links' style={{ display: 'flex', gap: '40px', fontSize: '19px', fontWeight: '600', flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: 'black' }}>Home</Link>
          <Link to="/about" style={{ color: 'black' }}>About</Link>
          <Link to="/contact" style={{ color: 'black' }}>Contact</Link>
          <Link to="/skills" style={{ color: 'black' }}>Skills</Link>
          <Link to="/projects" style={{ color: 'black' }}>Projects</Link>
          <Link to="/servis" style={{ color: 'black' }}>Servis</Link>
        </div>

        <div className='header-contact-btn'>
          <Button variant="contained">
            Связаться с нами
          </Button>
        </div>

       </div>
     </div>
     </header>

    </>
  )
}

export default Header