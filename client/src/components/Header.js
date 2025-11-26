import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Badge,
  IconButton,
  Container,
  Box,
} from '@mui/material';
import { ShoppingCart, Store } from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { getCartItemsCount } = useCart();
  const location = useLocation();

  return (
    <AppBar position="sticky" elevation={2}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Store sx={{ mr: 2 }} />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: { xs: 1, md: 0 },
              mr: 4,
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            ShopEasy
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            <Button
              component={Link}
              to="/"
              sx={{ 
                my: 2, 
                color: 'white', 
                display: 'block',
                backgroundColor: location.pathname === '/' ? 'rgba(255,255,255,0.1)' : 'transparent'
              }}
            >
              Home
            </Button>
            <Button
              component={Link}
              to="/products"
              sx={{ 
                my: 2, 
                color: 'white', 
                display: 'block',
                backgroundColor: location.pathname === '/products' ? 'rgba(255,255,255,0.1)' : 'transparent'
              }}
            >
              Products
            </Button>
          </Box>

          <IconButton 
            color="inherit" 
            component={Link} 
            to="/cart"
            size="large"
          >
            <Badge badgeContent={getCartItemsCount()} color="secondary">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;