
import { Button, radioClasses, useMediaQuery } from '@mui/material'
import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import bus from '../../assets/img/bus.png'
import teleskop from '../../assets/img/teleskop.png'
import BarChartIcon from '@mui/icons-material/BarChart';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import radio from '../../assets/img/radio.png'
import mikrafon from '../../assets/img/mikrafon.png'
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import {ArrowBackIosNew,ArrowForwardIos} from "@mui/icons-material";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import drel from '../../assets/img/drel.png'
import pecahta from '../../assets/img/pecahta.png'
import sim from '../../assets/img/sim.png'
import radiolar from '../../assets/img/radiolar.png'
import stol from '../../assets/img/stol.png'
import matcha from '../../assets/img/matcha.png'
import arra from '../../assets/img/arra.png'
import kompis from '../../assets/img/kompis.png'
import dazmol from '../../assets/img/dazmol.png'
 const slides = [
  {
    title: "Сильнее Снегопада",
     description: "Большой выбор снегоуборочных машин.  Качественные устройства для любого бюджета"
  },
  {
    title: "Надежные Машины",
    description: "Выбирайте из широкого ассортимента проверенных снегоуборочных машин"
  },
  {
    title: "Эффективная Работа",
    description: "Снегоуборочные машины, которые справляются с любыми условиями"
  }
 ]
const Home = () => {

  const [activeIndex, setActiveIndex] = useState(0)
  const [favorite, setFavorite] = useState(false)
  const { setCart } = useOutletContext()
  return (
   <>
    <div className="container" style={{ padding: '20px', backgroundColor: '#EEF2FA', marginTop: '40px',
     display: 'flex', justifyContent: 'space-between', marginBottom: '40px', gap: '20px' }}>
     <div>
       <Typography variant="h4" style={{ color: '#333', marginBottom: '20px', fontWeight: 'bold',  fontSize: 'clamp(34px, 6vw, 62px)'  }}>
        {slides[activeIndex].title.split(' ').map((word, index) => (
          <span key={index}>
            {word}
            <br/>
          </span>
        ))}
      </Typography>
      <Typography variant="body1" style={{ color: ' #948d8d', fontSize: '18px', marginBottom: '20px' }}>
        {slides[activeIndex].description.split('\n').map((line, index) => (
          <span key={index}>
            {line}
            <br/>
          </span>
        ))}
      </Typography>
      <div style={{display:'flex', alignItems: 'center', gap: '15px'}}>
        <Button variant="contained" color="primary" style={{ padding: '10px 20px', fontSize: '16px' }}>
        Подробнее
      </Button>
      <div style={{ display: 'flex', gap: '10px' }}>
           <Button variant="contained" onClick={() => setActiveIndex(activeIndex - 1)}>
  <ArrowBackIosNew />
</Button>

<Button variant="contained" onClick={() => setActiveIndex(activeIndex + 1)}>
  <ArrowForwardIos />
</Button>
      </div>
      </div>
     </div>
     <img className="hero-image" src={bus} alt=""/>
    </div>

    <main>
      <section className="products-month">
        <div className="container" style={{ marginBottom: '50px' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h4" style={{ fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
            Товары месяца
          </Typography>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="contained" color="primary">
              <ArrowBackIosNew />
            </Button>
            <Button variant="contained" color="primary">
              <ArrowForwardIos />
            </Button>
          </div>

          </div>

          <ul style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '120px' }}>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }}>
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
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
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
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={pecahta} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={sim} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
          </ul>

        </div>
      </section>
      <br/><br/><br/>
       <section className="products-month" >
        <div className="container" style={{ marginBottom: '50px' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h4" style={{ fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
            Новинки
          </Typography>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="contained" color="primary">
              <ArrowBackIosNew />
            </Button>
            <Button variant="contained" color="primary">
              <ArrowForwardIos />
            </Button>
          </div>

          </div>

          <ul style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '120px' }}>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={pecahta} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={radiolar} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={stol} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={matcha} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
          </ul>

        </div>
      </section>
      <br/><br />
     <section
       className="new-products"
       style={{
         marginTop: '10px',
         backgroundColor: '#1074eb',
         width: '100%',
         maxWidth: '1192px',
         minHeight: '269px',
         marginRight: 'auto',
         marginLeft: 'auto',
         marginBottom: '40px'
       }}
     >
       <div
         className="container new-products-inner"style={{
           height: '100%',
           display: 'flex',
           alignItems: 'center',
           justifyContent: 'space-between',
           paddingLeft: '30px',
           paddingRight: '30px',
           flexWrap: 'wrap',
           gap: '16px' }}>
         <img
           src={radio}
           alt="Стабилизатор"
           style={{ width: '240px', maxWidth: '100%', objectFit: 'contain' }}
         />

         <div className="new-products-content" style={{ width: '420px', maxWidth: '100%' }}>
           <p style={{ color: 'white', fontWeight: 'bold', fontSize: '20px', lineHeight: '1.3', margin: 0 }}>
             Стабилизаторы <br />
             и Источникибесперебойного <br /> питания энергии
           </p>
           <br />
           <div style={{ width: '124px', height: '1px', background: 'white' }}></div>
           <br />
           <Button
             variant="contained"
             style={{ backgroundColor: 'white', color: '#1074eb', width: '205px', height: '51px' }}
           >
             Перейти в каталог
           </Button>
         </div>

         <img
           src={mikrafon}
           alt="Источник питания"
           style={{ width: '269px', maxWidth: '100%', height: '269px', objectFit: 'contain' }}
         />
       </div>
     </section>
       <section className="products-month" >
        <div className="container" style={{ marginBottom: '50px' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h4" style={{ fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
            Акции недели
          </Typography>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="contained" color="primary">
              <ArrowBackIosNew />
            </Button>
            <Button variant="contained" color="primary">
              <ArrowForwardIos />
            </Button>
          </div>

          </div>

          <ul  style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '120px' }} >
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={arra} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={sim} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={kompis} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
            <li  style={{ width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000' }} >
              <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
              <img style={{marginLeft: "20px"}} src={dazmol} alt="" />
              <br/><br/>
              <span>HUTER ECS-100</span>
              <br/>
              <span>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{ marginLeft: '10px', verticalAlign: 'middle', color: 'blue' }} />
              </div>
              <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '240px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
            </li>
          </ul>

        </div>
      </section>
      <section className='all_again_section' style={{ padding: '50px 0' }}>
      <div className='container'>
     <div className='all_block'>
      <Typography variant="h4">Наши преимущества</Typography>
      <ul className='advantages-list' style={{ display: 'flex', gap: '40px', alignItems: 'center', justifyContent: 'center' }}>
        <li style={{backgroundColor: '#00000015', width: '273px', height: '260px', borderRadius: '3px', marginTop: '30px'}}>
           <Button variant='contained' style={{width: '20px', height: '60px', background: '#f8e9d2', 
            borderRadius: '50%', marginTop: '30px', marginLeft: '92px' , marginBottom: '20px'}}>
            <DeliveryDiningIcon style={{ fontSize: '50px', color: 'blue', margin: '20px 0', color: 'orange' }} />
           </Button>
           <br/>
           <span style={{marginLeft: '30px', fontWeight: 'bold'}}>Удобная доставка 24/7</span>
           <br/><br/>
           <p style={{color: 'gray', marginLeft: '20px' }}>
            Мы работаем с проверенными <br/>
транспортными компаниями
           </p>
        </li>
          <li style={{backgroundColor: '#00000015', width: '263px', height: '250px', borderRadius: '3px', marginTop: '30px'}}>
           <Button variant='contained' style={{width: '20px', height: '60px', background: '#f8e9d2', 
            borderRadius: '50%', marginTop: '30px', marginLeft: '92px' , marginBottom: '20px'}}>
            <DeliveryDiningIcon style={{ fontSize: '50px', color: 'blue', margin: '20px 0', color: 'orange' }} />
           </Button>
           <br/>
           <span style={{marginLeft: '30px', fontWeight: 'bold'}}>Оплата любым способом</span>
           <br/><br/>
           <p style={{color: 'gray', marginLeft: '10px', textAlign: 'center' }}>
            7 способов оплаты для <br/>
вашего удобства
           </p>
        </li>
          <li style={{backgroundColor: '#00000015', width: '263px', height: '250px', borderRadius: '3px', marginTop: '30px'}}>
           <Button variant='contained' style={{width: '20px', height: '60px', background: '#f8e9d2', 
            borderRadius: '50%', marginTop: '30px', marginLeft: '92px' , marginBottom: '20px'}}>
            <DeliveryDiningIcon style={{ fontSize: '50px', color: 'blue', margin: '20px 0', color: 'orange' }} />
           </Button>
           <br/>
           <span style={{marginLeft: '40px', fontWeight: 'bold'}}>Гарантия качества</span>
           <br/><br/>
           <p style={{color: 'gray', marginLeft: '10px', textAlign: 'center' }}>
           Перед покупкой <br/>
мы надежно проверяем товар
           </p>
        </li>
          <li style={{backgroundColor: '#00000015', width: '263px', height: '250px', borderRadius: '3px', marginTop: '30px'}}>
           <Button variant='contained' style={{width: '20px', height: '60px', background: '#f8e9d2', 
            borderRadius: '50%', marginTop: '30px', marginLeft: '92px' , marginBottom: '20px'}}>
            <DeliveryDiningIcon style={{ fontSize: '50px', color: 'blue', margin: '20px 0', color: 'orange' }} />
           </Button>
           <br/>
           <span style={{marginLeft: '40px', fontWeight: 'bold'}}>Онлайн поддержка</span>
           <br/><br/>
           <p style={{color: 'gray', marginLeft: '10px', textAlign: 'center' }}>
            Менеджеры оперативно <br/>
ответят на звонок или заявку
           </p>
        </li>
      </ul>
     </div>
      </div>
      </section>
    </main>
   </>

    
  )
}

export default Home