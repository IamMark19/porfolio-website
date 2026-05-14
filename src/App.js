import React from 'react';
import {
  AppBar, Toolbar, Typography, Container, Grid, Card, CardContent,
  Chip, Box, Button, Stack, CssBaseline, IconButton, Divider
} from '@mui/material';
import {
  Email, Phone, LocationOn, Code, BusinessCenter, School, 
  Launch, Terminal, GitHub, LinkedIn, Language, Settings, TerminalOutlined
} from '@mui/icons-material';
import { createTheme, ThemeProvider, alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#64ffda' },
    background: { default: '#0a192f', paper: '#112240' },
    text: { primary: '#ccd6f6', secondary: '#8892b0' },
  },
  typography: {
    fontFamily: '"Inter", "Fira Code", monospace',
    h2: { fontWeight: 800, color: '#ffffff' },
    h5: { fontWeight: 600, color: '#ccd6f6' },
  },
});

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        
        {/* Navigation Bar */}
        <AppBar position="fixed" elevation={0} sx={{ 
          bgcolor: alpha('#0a192f', 0.8), 
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid',
          borderColor: alpha('#64ffda', 0.1)
        }}>
          <Toolbar sx={{ justifyContent: 'space-between', px: { md: 8 } }}>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold', fontFamily: 'monospace' }}>
              &lt;MARK /&gt;
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <IconButton href="https://github.com/IamMark19" target="_blank" color="inherit"><GitHub /></IconButton>
              <IconButton href="https://www.linkedin.com/in/mark-anthony-udarbe-4a73a2151/" target="_blank" color="inherit"><LinkedIn /></IconButton>
              <Button variant="outlined" color="primary" sx={{ ml: 2 }} href="mailto:markanthonyudarbe19@gmail.com">Contact</Button>
            </Stack>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 15, mb: 10 }}>
          <Grid container spacing={6}>
            
            {/* Hero Section */}
            <Grid item xs={12} md={8}>
              <motion.div initial="initial" animate="animate" variants={fadeInUp}>
                <Typography color="primary" sx={{ mb: 2, fontFamily: 'monospace' }}>Hi, my name is</Typography>
                <Typography variant="h2" gutterBottom>Mark Anthony Udarbe.</Typography>
                <Typography variant="h4" color="text.secondary" sx={{ mb: 4, fontWeight: 700 }}>
                  Full-Stack Software Developer.
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: 600, mb: 4, color: 'text.secondary', lineHeight: 1.8 }}>
                  Software Developer with 5+ years of experience in designing and developing scalable web 
                  applications and APIs using Laravel, ReactJS, and Go[cite: 4].
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Chip icon={<LocationOn />} label="Pila, Laguna" variant="outlined" color="primary" />
                  <Chip icon={<Terminal />} label="5+ Years Experience" sx={{ bgcolor: '#112240' }} />
                </Stack>
              </motion.div>
            </Grid>

            {/* Technical Arsenal (Consolidated from Resume) */}
            <Grid item xs={12}>
              <Box sx={{ mt: 4, mb: 4, display: 'flex', alignItems: 'center' }}>
                <Typography variant="h5">Technical Arsenal</Typography>
                <Divider sx={{ flexGrow: 1, ml: 3, borderColor: alpha('#64ffda', 0.2) }} />
              </Box>
              <Grid container spacing={3}>
                {/* Languages */}
                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ bgcolor: '#112240', height: '100%', border: '1px solid #233554' }}>
                    <CardContent>
                      <Typography color="primary" variant="overline" sx={{ fontWeight: 'bold' }}>Languages [cite: 8]</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                        {['PHP', 'JavaScript', 'HTML', 'CSS', 'Go', 'C#'].map(s => <Chip key={s} label={s} size="small" variant="outlined" />)}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                {/* Frameworks */}
                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ bgcolor: '#112240', height: '100%', border: '1px solid #233554' }}>
                    <CardContent>
                      <Typography color="primary" variant="overline" sx={{ fontWeight: 'bold' }}>Frameworks [cite: 9]</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                        {['Laravel', 'ReactJS', 'Spring Boot'].map(s => <Chip key={s} label={s} size="small" color="primary" />)}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                {/* Tools & DevOps */}
                <Grid item xs={12} sm={6} md={4}>
                  <Card sx={{ bgcolor: '#112240', height: '100%', border: '1px solid #233554' }}>
                    <CardContent>
                      <Typography color="primary" variant="overline" sx={{ fontWeight: 'bold' }}>Tools & Environment [cite: 10, 11]</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                        {['Git', 'Postman', 'Vagrant', 'VirtualBox', 'Homestead', 'SourceTree', 'Heroku', 'VSCode', 'Selenium', 'Windows', 'macOS'].map(s => <Chip key={s} label={s} size="small" />)}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                {/* Systems & Support */}
                <Grid item xs={12} sm={6} md={2}>
                  <Card sx={{ bgcolor: '#112240', height: '100%', border: '1px solid #233554' }}>
                    <CardContent>
                      <Typography color="primary" variant="overline" sx={{ fontWeight: 'bold' }}>Expertise [cite: 5, 12]</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                        {['API Design', 'Debugging', 'OS Installation', 'System Support'].map(s => <Chip key={s} label={s} size="small" variant="outlined" />)}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Grid>

            {/* Experience Timeline */}
            <Grid item xs={12} md={7}>
              <Box sx={{ mt: 8, mb: 4, display: 'flex', alignItems: 'center' }}>
                <Typography variant="h5">Experience</Typography>
                <Divider sx={{ flexGrow: 1, ml: 3, borderColor: alpha('#64ffda', 0.2) }} />
              </Box>
              <Box sx={{ borderLeft: '2px solid #233554', pl: 4, py: 1 }}>
                <Box sx={{ mb: 6, position: 'relative' }}>
                  <Box sx={{ position: 'absolute', left: '-41px', top: '5px', width: '12px', height: '12px', borderRadius: '50%', bgcolor: 'primary.main' }} />
                  <Typography variant="h6">Software Developer @ Bounty Plus Inc. [cite: 15]</Typography>
                  <Typography variant="caption" color="primary">Jan 2023 — Present</Typography>
                  <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary', lineHeight: 1.7 }}>
                    Designed and maintained the Bounty Oyster System (BOS)[cite: 16]. Developed features 
                    using PHP, JavaScript, and REST APIs, leading both manual and automated testing initiatives[cite: 17, 20].
                  </Typography>
                </Box>
                <Box sx={{ position: 'relative' }}>
                  <Box sx={{ position: 'absolute', left: '-41px', top: '5px', width: '12px', height: '12px', borderRadius: '50%', bgcolor: '#233554' }} />
                  <Typography variant="h6">Web Developer @ Hivelabs Technologies [cite: 23]</Typography>
                  <Typography variant="caption" color="primary">2020 — 2022</Typography>
                  <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary', lineHeight: 1.7 }}>
                    Developed and deployed Delivery Apps and ROI Calculators using Go APIs[cite: 24].
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Education */}
            <Grid item xs={12} md={5}>
              <Box sx={{ mt: 8, mb: 4, display: 'flex', alignItems: 'center' }}>
                <Typography variant="h5">Education</Typography>
                <Divider sx={{ flexGrow: 1, ml: 3, borderColor: alpha('#64ffda', 0.2) }} />
              </Box>
              <Card sx={{ bgcolor: '#112240', borderRadius: 4, border: '1px solid #233554' }}>
                <CardContent>
                  <Typography variant="h6">Laguna University [cite: 33]</Typography>
                  <Typography color="primary" sx={{ fontFamily: 'monospace' }}>BS in Information Technology [cite: 34]</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Class of 2018</Typography>
                </CardContent>
              </Card>
            </Grid>

          </Grid>
        </Container>

        <Box sx={{ py: 6, textAlign: 'center', borderTop: '1px solid #233554' }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
            Built with React & Framer Motion by Mark Anthony Udarbe &copy; 2026
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;