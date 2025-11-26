import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
  Paper,
} from '@mui/material';
import {
  ShoppingCart,
  Star,
  LocalShipping,
  Security,
  PhoneIphone,
  Watch,
  Laptop,
  Headphones,
} from '@mui/icons-material';

const Home = () => {
  const features = [
    {
      icon: <LocalShipping sx={{ fontSize: 40 }} />,
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50'
    },
    {
      icon: <Security sx={{ fontSize: 40 }} />,
      title: 'Secure Payment',
      description: '100% secure payment processing'
    },
    {
      icon: <Star sx={{ fontSize: 40 }} />,
      title: 'Quality Guarantee',
      description: '30-day money back guarantee'
    }
  ];

  const categories = [
    { name: 'Electronics', icon: <PhoneIphone />, count: 45 },
    { name: 'Accessories', icon: <Watch />, count: 32 },
    { name: 'Computers', icon: <Laptop />, count: 28 },
    { name: 'Audio', icon: <Headphones />, count: 19 },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Paper
        sx={{
          position: 'relative',
          backgroundColor: 'grey.800',
          color: '#fff',
          mb: 4,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop)',
          height: '60vh',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              position: 'relative',
              p: { xs: 3, md: 6 },
              pr: { md: 0 },
            }}
          >
            <Typography component="h1" variant="h2" color="inherit" gutterBottom>
              Welcome to ShopEasy
            </Typography>
            <Typography variant="h5" color="inherit" paragraph sx={{ mb: 4 }}>
              Discover amazing products at unbeatable prices. Quality you can trust, service you'll love.
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              component={Link}
              to="/products"
              startIcon={<ShoppingCart />}
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
              }}
            >
              Shop Now
            </Button>
          </Box>
        </Container>
      </Paper>

      <Container maxWidth="lg">
        {/* Features Section */}
        <Box sx={{ py: 8 }}>
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom>
            Why Shop With Us?
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {features.map((feature, index) => (
              <Grid item key={index} xs={12} md={4}>
                <Card sx={{ textAlign: 'center', p: 3, height: '100%' }}>
                  <Box sx={{ color: 'primary.main', mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Categories Section */}
        <Box sx={{ py: 8 }}>
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom>
            Shop by Category
          </Typography>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {categories.map((category, index) => (
              <Grid item key={index} xs={6} md={3}>
                <Card 
                  sx={{ 
                    textAlign: 'center', 
                    p: 3, 
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 4,
                    }
                  }}
                  component={Link}
                  to="/products"
                >
                  <Box sx={{ color: 'primary.main', mb: 1, fontSize: 40 }}>
                    {category.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {category.name}
                  </Typography>
                  <Typography color="text.secondary">
                    {category.count} products
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Box sx={{ 
          py: 8, 
          textAlign: 'center',
          backgroundColor: 'primary.main',
          color: 'white',
          borderRadius: 2,
          mb: 4
        }}>
          <Typography variant="h4" component="h3" gutterBottom>
            Ready to Start Shopping?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of satisfied customers today
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            component={Link}
            to="/products"
            startIcon={<ShoppingCart />}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              bgcolor: 'white',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'grey.100',
              },
            }}
          >
            Browse All Products
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;