import { Container, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(6, 3),
  marginTop: theme.spacing(3),
  borderRadius: theme.spacing(2),
  textAlign: 'center',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(4, 2),
  },
}));

function LandingPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <HeroSection>
        <Typography 
          variant="h2" 
          component="h1" 
          gutterBottom
          sx={{ 
            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3rem' },
            fontWeight: 'bold'
          }}
        >
          Welcome
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' },
            opacity: 0.9,
            maxWidth: '800px',
            margin: '0 auto'
          }}
        >
          Welcome Admin
        </Typography>
      </HeroSection>
    </Container>
  );
}

export default LandingPage;
