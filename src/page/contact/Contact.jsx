import React, { useState } from 'react';
import {Box, Card,CardMedia, Typography,Button,IconButton,Rating,Divider,Stack,Chip} from '@mui/material';
import { useOutletContext } from 'react-router-dom';
import {FavoriteBorder,Share as ShareIcon,
  ShoppingCart as ShoppingCartIcon,Add as AddIcon,Remove as RemoveIcon} from '@mui/icons-material';
  import { ChevronLeft, ChevronRight } from "@mui/icons-material";
  import photo from '../../assets/img/photo.png';
  import StarBorderIcon from '@mui/icons-material/StarBorder';
  import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
  import teleskop from '../../assets/img/teleskop.png';
  import BarChartIcon from '@mui/icons-material/BarChart';
  import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';

export default function Contact() {
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const { setCart } = useOutletContext()
   
  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };
 
  return (
    <>
    <Card
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 20,
        maxWidth: 1150,
        margin: 'auto',
       marginTop: 4,
        boxShadow: 'none', 
        border: '1px solid #eee',
        borderRadius: 1,
        backgroundColor: '#fff',
        overflow: 'hidden'
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: '100%', md: '50%' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 3,
          backgroundColor: '#fff'
        }}
      >
        <Chip
          label="SELL"
          color="error"
          size="small"
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            borderRadius: '4px',
            fontWeight: 'bold',
            backgroundColor: '#d32f2f'
          }}
        />
        <CardMedia
          component="img"
          image="https://sturm74.ru/upload/iblock/8a9/13-l.jpg" 
          alt="Резчик швов DIAM"
          sx={{
            maxWidth: '100%',
            maxHeight: 400,
            objectFit: 'contain'
          }}
        />
      </Box>
      <Box
        sx={{
          width: { xs: '100%', md: '50%' },
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#fafafa' 
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="h5" component="h1" sx={{ fontWeight: 500, color: '#222', lineHeight: 1.2 }}>
                Резчик швов <Box component="span" sx={{ color: '#888', fontWeight: 400 }}>DIAM</Box>
              </Typography>
              <Typography variant="h6" sx={{ color: '#666', fontWeight: 400, mt: 0.5, mb: 1 }}>
                JRK-500/13.0L 630058
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <IconButton size="small" sx={{ color: '#1976d2' }}>
                <FavoriteBorderIcon />
              </IconButton>
              <IconButton size="small" sx={{ color: '#1976d2' }}>
                <ShareIcon />
              </IconButton>
            </Stack>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
            <Rating name="read-only" value={4} readOnly precision={0.5} sx={{ color: '#ffb400' }} />
            <Typography variant="body2" color="text.secondary">
              Отзывы (0)
            </Typography>
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Stack direction="row" spacing={4} sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Артикул: <Box component="span" sx={{ color: '#333', fontWeight: 500 }}>1129973</Box>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Модель: <Box component="span" sx={{ color: '#333', fontWeight: 500 }}>1129973</Box>
            </Typography>
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            justifyContent="space-between"
            spacing={2}
            sx={{ mb: 3 }}
          >
            <Stack direction="row" alignItems="baseline" spacing={2}>
              <Typography variant="h4" component="div" sx={{ fontWeight: 600, color: '#111' }}>
                85 200 ₽
              </Typography>
              <Typography
                variant="h6"
                component="div"
                sx={{ fontWeight: 400, color: '#aaa', textDecoration: 'line-through' }}
              >
                93 200 ₽
              </Typography>
            </Stack>
            <Stack
              direction="row"
              alignItems="center"
              sx={{ border: '1px solid #ccc', borderRadius: 1, backgroundColor: '#fff' }}
            >
              <IconButton size="small"  onClick={handleDecrease} disabled={quantity <= 0}>
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography sx={{ px: 2, fontWeight: 500 }}>{quantity}</Typography>
              <IconButton size="small" onClick={handleIncrease}>
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
        </Box>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
          sx={{ mt: 2 }}
        >
          <Button
            variant="contained"
            startIcon={<ShoppingCartIcon />}
            sx={{
              backgroundColor: '#1976d2',
              textTransform: 'none',
              py: 1.5,
              px: 4,
              flexGrow: 1,
              width: { xs: '100%', sm: 'auto' },
              '&:hover': { backgroundColor: '#115293' }
            }}
          >
            В корзину
          </Button>

          <Typography variant="body2" sx={{ color: '#d32f2f', display: 'flex', alignItems: 'center' }}>
            • Нет в наличии
          </Typography>
        </Stack>
      </Box>
    </Card>
    <Card className="container" style={{width: '1140px', height: '382px', backgroundColor:'#f7f7f7', marginTop: '30px', borderRadius: '8px', border: '1px solid #ccc' }}>
     <Typography variant="h6" component="div" sx={{ fontWeight: 600, color: '#111', p: 2 }}>
       Характеристики
     </Typography>
     <div style={{ width: '1080px', height: '1px', backgroundColor: 'gray'  }}></div>

     <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <ul style={{ padding: '16px' }}>
      <li>Характеристика 1</li>
      <br />
      <li>Характеристика 2</li>
      <br />
      <li>Характеристика 3</li> 
      <br />
      <li>Характеристика 4</li> 
      <br />
      <li>Характеристика 5</li> 
      <br />
      <li>Характеристика 6</li> 
     </ul>
      <ul style={{ padding: '16px' }}>
        <li> Значение Характеристика </li>
        <br />
        <li> Значение Характеристика </li>
        <br />
        <li> Значение Характеристика </li>
        <br />
        <li> Значение Характеристика </li>
        <br />
        <li> Значение Характеристика </li>
        <br />
        <li> Значение Характеристика </li>
      </ul>
     <ul style={{ padding: '16px' }}>
      <li> Значение </li>
      <br />
      <li> Значение </li>
      <br />
      <li> Значение </li>
      <br />
      <li> Значение </li>
      <br />
      <li> Значение </li>
      <br />
      <li> Значение </li>
     </ul>
     </div>
    </Card>
    <Card className="container" style={{marginTop:'40px', display: 'flex', justifyContent: 'space-between'}}>
      <div style={{ width: '555px', height: '326px', border: '1px solid #ccc', borderRadius: '8px' }}>
       <Typography variant="h6" component="div" sx={{ fontWeight: 600, color: '#111', p: 2 }}>
         Описание
       </Typography>
       <div style={{ width: '495px', height: '1px', backgroundColor: 'gray', margin: '0 16px' }}></div>
       <p style={{ padding: '16px' }}>
        Резчик швов DIAM JRK-500/13.0L арт. 630058 -предназначендля нарезания швов в асфальте при дорожном строительстве и ремонте дорог, 
        для нарезания температурных швов в бетоне, и проведения других строительных работ. Швонарезчик DIAM JRK-500/13.0L
         оснащенбензиновымдвигателямLONCIN, модель 389cc. 
        Использование алмазных дисков DIAM для сухой резки, позволяет резать материал без подачи воды.
       </p>
      </div>
      <div style={{ width: '555px', height: '326px', border: '1px solid #ccc', borderRadius: '8px' }}>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' , margin: '0 16px' }}>
        <Typography variant="h6" component="div" sx={{ fontWeight: 600, color: '#111', p: 2 }}>
        Отзывы
      </Typography>
      <div className="pagination" style={{ display: 'flex', gap: '8px' }}>
        <Button variant="contained">
          <ChevronLeft />
        </Button>

        <Button variant="contained">
          <ChevronRight />
        </Button>
        </div>
      </div>
      <br/>
       <div style={{ width: '495px', height: '1px', backgroundColor: 'gray', margin: '0 16px' }}></div>
        <ul style={{ display: 'flex', alignItems: 'center', gap: '90px' }}>
          <li style={{ display: 'flex', alignItems: 'center' }}>
            <img style={{margin: '20px 0', marginLeft: '16px'}} src={photo} alt="" />
            <p style={{ margin: '0 16px' }}>Иван Абрамов</p>
          </li>
          <li>
          <StarBorderIcon />
          <StarBorderIcon />
          <StarBorderIcon />
          <StarBorderIcon />
          <StarBorderIcon />
          </li>
        </ul>
        <p style={{ margin: '0 16px' }}>
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat 
          duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
        </p>
      </div>
    </Card>
    <Card className="container" style={{ marginTop: '26px' }}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent:'space-between', marginBottom:''}}>
      <Typography variant="h6" component="div" sx={{ fontWeight: 800, color: '#111', p: 2 }}>
      С этим товаром покупают
    </Typography>
       
      <div style={{ display: 'flex', gap: '8px' }}>
         <Button variant="contained">
        <ChevronLeft />
       </Button>
        <Button variant="contained">
          <ChevronRight />
        </Button>
      </div> 
    </div>

     <ul style={{marginTop: '20px', marginBottom: '150px', listStyle: 'none', display: 'flex', justifyContent: 'center', gap: '40px'}}>
        <li style={{width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000'}}>
        <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
               <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
               <br/><br/>
              <span style={{textAlign: 'center'}}>HUTER ECS-100</span>
              <br/>
              <span style={{textAlign: 'center'}}>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{  color: 'blue' }} />
              </div>
               <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '250px', height: '40px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
        </li>
         <li style={{width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000'}}>
        <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
               <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
               <br/><br/>
              <span style={{textAlign: 'center'}}>HUTER ECS-100</span>
              <br/>
              <span style={{textAlign: 'center'}}>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{  color: 'blue' }} />
              </div>
               <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '250px', height: '40px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
        </li>
         <li style={{width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000'}}>
        <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
               <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
               <br/><br/>
              <span style={{textAlign: 'center'}}>HUTER ECS-100</span>
              <br/>
              <span style={{textAlign: 'center'}}>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{  color: 'blue' }} />
              </div>
               <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '250px', height: '40px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
        </li>
         <li style={{width: '263px', height: '263px', borderRadius: '3px', border: '1px solid #000'}}>
        <FavoriteBorderIcon 
                style={{ marginTop: '10px', marginLeft: '220px', cursor: 'pointer' }} 
                color={favorite ? 'error' : 'inherit'}
                onClick={() => setFavorite(!favorite)}
              />
               <img style={{marginLeft: "20px"}} src={teleskop} alt="" />
               <br/><br/>
              <span style={{textAlign: 'center'}}>HUTER ECS-100</span>
              <br/>
              <span style={{textAlign: 'center'}}>Станок для заточки цепей</span>
              <br/>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '5px' }}>
                <span style={{ fontWeight: 'bold' }}> 2 441 ₽</span>
                <BarChartIcon style={{  color: 'blue' }} />
              </div>
               <Button variant="contained" color="primary" style={{ marginTop: '15px', width: '250px', height: '40px' }}
                onClick={() => setCart((prevCart) => [...prevCart, 'HUTER ECS-100'])}
              >
                <LocalGroceryStoreIcon style={{ marginRight: '10px' }} />
                В корзину
              </Button>
        </li>
      </ul>
    
    </Card>
    </>
    
  );
}