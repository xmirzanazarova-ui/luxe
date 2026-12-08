import React from 'react'
import five from '../../assets/img/five.png'
import { Button, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import ModeCommentIcon from '@mui/icons-material/ModeComment';
import master from '../../assets/img/master.png';
import visa from '../../assets/img/visa.png';
import mir from '../../assets/img/mir.png';
const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#383838', padding: '20px', marginTop: '30px' }}>
     <div className="container">
      <div className="footer-content" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px', marginTop: '20px' }}>
    <div className='footer-col footer-brand-col'>
       <img src={five} alt="" />
       <br/><br/>
       <span style={{ color: 'white', marginBottom: '10px' }}>+7 (499) 719-99-94</span>
       <br/><br/>
       <span style={{ color: 'white', marginBottom: '10px' }}>info@5kvt.ru</span>
       <br/><br/>
       <span style={{ color: 'white', marginBottom: '10px' }}>Ежедневно 9:30 - 20:00 (МСК)</span>
       <br/><br/>
       <span style={{ color: 'white', marginBottom: '10px' }}>
        117218, г. Москва,<br/>
        пр-кт Нахимовский .,дом 30/43, <br/> кв. 81
       </span>
    </div>

    <ul className='footer-col' style={{ listStyleType: 'none', padding: 0 , color: 'white'  }}>
      <li style={{ marginBottom: '10px' }}>
        <Typography variant="h6" style={{ color: 'white', fontWeight: 'bold' }}>Информация</Typography>
      </li>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/">Home</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/about">About</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/contact">Contact</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/services">Services</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/skills">Skills</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/project">Project</Link>
      </li>
    </ul>

    <ul className='footer-col' style={{ listStyleType: 'none', padding: 0 , color: 'white'  }}>
      <li>
        <Typography variant="h6" style={{ color: 'white', fontWeight: 'bold' }}>Полезные ссылки</Typography>
      </li>
      <br/>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/privacy">Privacy Policy</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
       <Link to="/terms">Terms of Service</Link>
      </li>
      <br/>
      <li style={{ marginBottom: '5px' }}>
       <Typography variant="h6" style={{ color: 'white', fontWeight: 'bold' }}>Личный кабинет</Typography>
      </li>
      <li style={{ marginBottom: '5px' }}>
        <Link to="/spa">SPA</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
        <Link to="/login">Login</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
        <Link to="/register">Register</Link>
      </li>
      <li style={{ marginBottom: '5px' }}>
        <Link to="/profile">Profile</Link>
      </li>

    </ul>

    <div className='footer-col footer-actions-col'>
      <Button variant="contained" color="primary" style={{ marginRight: '10px' }}>
        <PhoneInTalkIcon />
      </Button>
      <Button variant="contained" color="primary">
        <ModeCommentIcon />
      </Button>
      <span style={{ color: 'white', marginLeft: '10px' }}>Напишите нам</span>
      <br/><br/>
      <Button variant="contained" color="primary" style={{ padding: '15px 30px' }}>
        Служба поддержки
      </Button>
      <br/><br/>
      <span style={{ color: 'white' }}>
        Принимаем к оплате
      </span>
      <br/><br/>
      <div className='footer-payments' style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <img src={master} alt="MasterCard" />
        <img src={master} alt="MasterCard" />
        <img src={visa} alt="Visa" />
        <img src={mir} alt="Mir" />
      </div>
    </div>

      </div>
      <br/>
      <Typography variant="body2" style={{ color: ' #c9c9c9', }}>
        Все права защищены. Указанная стоимость товаров и условия их приобретения действительны на текущую дату.
      </Typography>
     </div>
    </footer>
  )
}

export default Footer