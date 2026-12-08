import { Typography } from '@mui/material'
import React from 'react'
import xarita from '../../assets/img/xarita.png'
import open from '../../assets/img/open.png'
import PhoneIcon from '@mui/icons-material/Phone';
import LocalPostOfficeIcon from '@mui/icons-material/LocalPostOffice';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';
export default function Skills() {
  return (
    <div className='container'>
     <div>
      <Typography variant="h3" style={{ marginBottom: '20px', color: '#333' , marginTop: '40px' }}>
        Контакты
      </Typography>
      <Typography variant="body1" style={{ color: '#333' }}>
       Часы работы и приёма звонков: Понедельник- суббота с 9:00 до 20:00 ,воскресенье-выходной
      </Typography>
      <img  style={{ marginTop: '20px', width: '100%', border: '1px solid #00000038' }} src={xarita} alt="" />

     </div>
     <ul style={{ marginTop: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '40px' }}>
      <li>
        <img src={open} alt="" />
        <p style={{ marginTop: '10px' }}>
          141554  Россия, Московская область,<br/> Солнечногорский городской округ, <br/> д.Коньково, д. 99 Павильон №1
        </p>
      </li>
       <li>
        <img src={open} alt="" />
        <p style={{ marginTop: '10px' }}>
          141554  Россия, Московская область,<br/> Солнечногорский городской округ, <br/> д.Коньково, д. 99 Павильон №1
        </p>
      </li>
       <li>
        <img src={open} alt="" />
        <p style={{ marginTop: '10px' }}>
          141554  Россия, Московская область,<br/> Солнечногорский городской округ, <br/> д.Коньково, д. 99 Павильон №1
        </p>
      </li>
     </ul>
     <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '40px'}}>
      <div>
        <Typography variant="h4" style={{ marginTop: '20px', color: '#333', marginBottom: '20px' }}>
        Для связи
      </Typography>
     <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
       <div style={{ display: 'flex', alignItems: 'center', marginTop: '20px' }}>
        <PhoneIcon style={{ marginRight: '10px' }} />
        <span>8-(495)-005-52-15</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', marginTop: '20px' }}>
        <LocalPostOfficeIcon style={{ marginRight: '10px' }} />
        <span>info@example.com</span>
      </div> 
     </div>
     <Typography variant="h6" style={{ color: '#00000094' , marginBottom: '40px' }}>
      Социальные сети
     </Typography>
     <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
       <InstagramIcon />
       <FacebookIcon />
       <YouTubeIcon />
       <TwitterIcon />
     </div>
      </div>

     <div>
       <div style={{ width: '652px', height: '330px', marginTop: '20px', borderRadius: '3px', border: '1px solid #00000038', backgroundColor: '#f5f5f5' }}>
       <Typography variant="h5" style={{ color: '#333', padding: '20px' }}>
       Реквизиты
       </Typography>
       <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ИП Агасян Владимир Артурович 
       </Typography>
       <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ОГРНИП: 320508100021612
       </Typography>
       </div>
       <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ИП Агасян Владимир Артурович 
       </Typography>
       <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ОГРНИП: 320508100021612
       </Typography>
       </div>
       <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ИП Агасян Владимир Артурович 
       </Typography>
       <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ОГРНИП: 320508100021612
       </Typography>
       </div>
       <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ИП Агасян Владимир Артурович 
       </Typography>
       <Typography variant="body1" style={{ color: '#333', padding: '20px' }}>
       ОГРНИП: 320508100021612
       </Typography>
       </div>
       </div>
     </div>

     </div>
    </div>
  )
}