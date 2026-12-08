import { Drawer, Typography, Autocomplete, TextField } from '@mui/material'
import React, { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import siniy from '../../assets/img/siniy.png';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Button from '@mui/material/Button';
import { ArrowBackIosNew, ArrowForwardIos } from '@mui/icons-material';
import teleskop from '../../assets/img/teleskop.png'
import BarChartIcon from '@mui/icons-material/BarChart';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import drel from '../../assets/img/drel.png'
const About = () => {
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const toggleDrawer = () => setDrawerOpen(!drawerOpen) 
    const [activeIndex, setActiveIndex] = useState(0)

    const [favorite, setFavorite] = useState(false)
    const { setCart } = useOutletContext()
  return (
   <>
    <div className="container" style={{display: 'flex', alignItems: 'center'}}>
      <Typography variant="h6" size="small" component="div" sx={{ fontWeight: 100, color: '#111111a7' }}>
        Главная
      </Typography>
     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
       <KeyboardArrowLeftIcon onClick={toggleDrawer} style={{ cursor: 'pointer' }} />
      <Typography variant="h6" size="small" component="div" sx={{ fontWeight: 100, color: '#111111a7' }}>
      Каталог товаров
      </Typography>
     </div>
     <Drawer
       anchor="left"
       open={drawerOpen}
       onClose={() => setDrawerOpen(false)}
     >
       <div style={{ width: '300px', padding: '16px' }}>
         <Typography variant="h4" style={{ marginBottom: '16px' }}>Каталог товаров</Typography>
         <Typography variant="body1" style={{ marginBottom: '8px' }}>Категория</Typography>
           <Autocomplete
             disablePortal
             options={siniy}
             sx={{ width: 230 }}
             renderInput={(params) => <TextField {...params} label="Отопление" />}
           />
           <Typography variant="body1" style={{ marginBottom: '8px', marginTop: '16px' }}>Подкатегория</Typography>
           <Autocomplete
             disablePortal
             options={siniy}
             sx={{ width: 230 }}
             renderInput={(params) => <TextField {...params} label="Радиаторы" />}
           />
           <div style={{ marginTop: '16px', width: '222px', height: '1px', backgroundColor: 'gray', borderRadius: '1px' }}></div>
           <Typography variant="body1" style={{ marginBottom: '8px', marginTop: '16px' }}>Цена</Typography>
           <Autocomplete
             disablePortal
             options={siniy}
             sx={{ width: 230 }}
             renderInput={(params) => <TextField {...params} label="Цена" />}
           />
           <Typography variant="body1" style={{ marginBottom: '8px', marginTop: '16px' }}>Бренд</Typography>
           <CheckBoxOutlineBlankIcon />
           <br/>
           <CheckBoxIcon />
           <br/>
           <CheckBoxOutlineBlankIcon />
           <br/>
           <CheckBoxOutlineBlankIcon />
           <br/>
           <CheckBoxIcon />
           <div style={{ marginTop: '16px', width: '222px', height: '1px', backgroundColor: 'gray', borderRadius: '1px' }}></div>
           <Typography variant="body1" style={{ marginBottom: '8px', marginTop: '16px' }}>Рейтинг</Typography>
           <StarIcon />
           <StarIcon />
           <StarIcon />
           <StarIcon />
           <StarBorderIcon />
            <div style={{ marginTop: '16px', width: '222px', height: '1px', backgroundColor: 'gray', borderRadius: '1px' }}></div>
            <Typography variant="body1" style={{ marginBottom: '8px', marginTop: '16px' }}>Другое</Typography>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckBoxOutlineBlankIcon />  <span>Новинки</span></div>
            <br/>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckBoxIcon />  <span>Скидки</span></div>
            <div style={{ marginTop: '16px', width: '222px', height: '1px', backgroundColor: 'gray', borderRadius: '1px' }}></div>
            <Typography variant="body1" style={{ marginBottom: '8px', marginTop: '16px' }}>Доставка и наличие</Typography>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckBoxOutlineBlankIcon />  <span>Доставка</span></div>
            <br/>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckBoxIcon />  <span>Самовывоз</span></div>
            <br/>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckBoxOutlineBlankIcon />  <span>Под заказ</span></div>
            <br/>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckBoxIcon />  <span>В наличии</span></div>
       </div>
     </Drawer>
    </div>
   <section className="products-month" style={{ marginTop: '50px', marginBottom: '60px' }}>
        <div className="container" style={{ marginBottom: '50px' }}>

          <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
            <Typography variant="h6" size="small" style={{ marginBottom: '20px', color: '#333' }}>
              Сортировать: <span size="small" style={{  color: 'blue' }}>по актуальности</span>
            </Typography>
            <Typography variant="h6" size="small" style={{ marginBottom: '20px', color: '#333' }}>
              Показывать: <span size="small" style={{  color: 'blue' }}>по 9</span>
            </Typography>
          </div>

          <ul style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '120px' }}>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={drel} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
          </ul>
            <ul style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '120px' }}>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066' , marginTop: '80px' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066', marginTop: '80px' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066', marginTop: '80px' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
          </ul>
           <ul style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '120px' }}>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066' , marginTop: '80px' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066', marginTop: '80px' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #00000066', marginTop: '80px' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '260px', height: '50px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
          </ul>
          <br/><br/>
          <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <Button variant="contained" color="primary" style={{ marginRight: '10px' }}>
             <KeyboardArrowLeftIcon style={{ color: 'white' }} />
           </Button>
           <span style={{ margin: '0 10px', alignSelf: 'center' , color: '#00000098' }}>1 2...12</span>
           <Button variant="contained" color="primary">
             <KeyboardArrowRightIcon style={{ color: 'white' }} />
           </Button>
          </div>

        </div>
      </section>
   </>
  )
}

export default About