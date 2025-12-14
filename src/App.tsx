import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Box, AppBar, Toolbar, Typography, Button, Container, 
  Card, CardContent, Avatar, Divider, Chip, useTheme, useMediaQuery
} from '@mui/material';
import { 
  LinkedIn, GitHub, Email, Phone, LocationOn, 
  Work, School, Code, Person,
  Storage, Cloud, Build, ContactMail
} from '@mui/icons-material';
import ContactForm from './components/ContactForm';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('about');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Add useTheme and useMediaQuery hooks
  const muiTheme = useTheme();
  const isMobileView = useMediaQuery(muiTheme.breakpoints.down('md'));

  const tabs = [
    { id: 'about', label: 'About', icon: <Person /> },
    { id: 'experience', label: 'Experience', icon: <Work /> },
    { id: 'skills', label: 'Skills', icon: <Code /> },
    { id: 'education', label: 'Education', icon: <School /> },
    { id: 'contact', label: 'Contact', icon: <ContactMail /> }
  ];

  const skills = {
    frontend: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Redux', 'Next.js'],
    backend: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'RESTful APIs', 'GraphQL'],
    devops: ['Docker', 'AWS', 'CI/CD', 'Git', 'GitHub Actions'],
    tools: ['VS Code', 'Figma', 'Postman', 'Jest', 'Cypress']
  };

  const experiences = [
    {
      company: 'Tech Innovations Inc.',
      position: 'Senior Frontend Developer',
      period: '2021 - Present',
      description: 'Leading a team of developers in building scalable web applications using React and TypeScript.',
      achievements: [
        'Reduced page load time by 40% through code optimization',
        'Mentored 5 junior developers',
        'Introduced unit testing, increasing coverage to 85%'
      ]
    },
    {
      company: 'Digital Solutions Ltd.',
      position: 'Full Stack Developer',
      period: '2019 - 2021',
      description: 'Developed and maintained client websites and web applications using MERN stack.',
      achievements: [
        'Built a real-time chat application with WebSockets',
        'Improved API response time by 30%',
        'Implemented automated testing'
      ]
    }
  ];

  const education = [
    {
      degree: 'MSc in Computer Science',
      institution: 'Tech University',
      year: '2017 - 2019',
      description: 'Specialized in Web Technologies and Cloud Computing'
    },
    {
      degree: 'BSc in Software Engineering',
      institution: 'State University',
      year: '2013 - 2017',
      description: 'Graduated with Honors'
    }
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      bgcolor: 'background.default'
    }}>
      {/* Header */}
      <AppBar position="sticky" color="primary" elevation={1}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography variant="h6" component="div" sx={{ 
              flexGrow: 1,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}>
              <Code /> My Portfolio
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  color="inherit"
                  onClick={() => setActiveTab(tab.id)}
                  startIcon={!isMobile ? tab.icon : null}
                  sx={{ 
                    textTransform: 'none',
                    fontWeight: activeTab === tab.id ? 'bold' : 'normal',
                    borderBottom: activeTab === tab.id ? '2px solid white' : 'none',
                    borderRadius: 0,
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.1)'
                    }
                  }}
                >
                  {isMobile ? tab.icon : tab.label}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
          {/* Left Sidebar */}
          <Box sx={{ width: { xs: '100%', md: '33.333%' } }}>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <Card sx={{ 
                height: '100%',
                borderRadius: 2,
                boxShadow: 3,
                background: 'linear-gradient(145deg, #ffffff 0%, #f5f7fa 100%)'
              }}>
                <CardContent sx={{ 
                  p: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  height: '100%'
                }}>
                  <Avatar
                    src="/image0.jpeg"
                    alt="Profile"
                    sx={{ 
                      width: 180, 
                      height: 180, 
                      mb: 3,
                      border: '4px solid',
                      borderColor: 'primary.main',
                      boxShadow: 3
                    }}
                  />
                  <Typography variant="h5" component="h1" fontWeight="bold" gutterBottom>
                    John Doe
                  </Typography>
                  <Typography variant="subtitle1" color="primary" fontWeight="medium" gutterBottom>
                    Senior Software Developer
                  </Typography>
                  
                  <Divider sx={{ my: 3, width: '100%' }} />
                  
                  <Box sx={{ width: '100%', textAlign: 'left' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Email color="primary" sx={{ mr: 2 }} />
                      <Typography>john.doe@example.com</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Phone color="primary" sx={{ mr: 2 }} />
                      <Typography>+1 (555) 123-4567</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <LocationOn color="primary" sx={{ mr: 2 }} />
                      <Typography>San Francisco, CA</Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 3, width: '100%' }} />

                  <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mt: 'auto', width: '100%' }}>
                    <Button 
                      variant="contained" 
                      color="primary" 
                      startIcon={<LinkedIn />}
                      href="https://linkedin.com/in/yourprofile" 
                      target="_blank"
                      fullWidth
                      sx={{ flex: 1 }}
                    >
                      LinkedIn
                    </Button>
                    <Button 
                      variant="outlined" 
                      color="primary" 
                      startIcon={<GitHub />}
                      href="https://github.com/yourusername" 
                      target="_blank"
                      fullWidth
                      sx={{ flex: 1 }}
                    >
                      GitHub
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Box>

          {/* Main Content */}
          <Box sx={{ flex: 1 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                style={{ height: '100%' }}
              >
                <Card sx={{ 
                  height: '100%', 
                  minHeight: 400,
                  borderRadius: 2,
                  boxShadow: 3,
                  background: 'linear-gradient(145deg, #ffffff 0%, #f5f7fa 100%)',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <CardContent sx={{ p: 4, flex: 1 }}>
                    {activeTab === 'about' && (
                      <Box>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>
                          About Me
                        </Typography>
                        <Divider sx={{ mb: 3 }} />
                        <Typography variant="body1" paragraph>
                          Passionate and results-driven Senior Software Developer with 5+ years of experience in building 
                          modern web applications. Specialized in React, Node.js, and cloud technologies. 
                          Strong problem-solving skills and a continuous learner who stays up-to-date with 
                          the latest industry trends and best practices.
                        </Typography>
                        <Typography variant="body1" paragraph>
                          When I'm not coding, you can find me hiking in the mountains, reading tech blogs, 
                          or contributing to open-source projects.
                        </Typography>
                      </Box>
                    )}

                    {activeTab === 'experience' && (
                      <Box>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>
                          Work Experience
                        </Typography>
                        <Divider sx={{ mb: 3 }} />
                        {experiences.map((exp, index) => (
                          <Box key={index} mb={4}>
                            <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={1} gap={1}>
                              <Box>
                                <Typography variant="h6" fontWeight="bold">
                                  {exp.position}
                                </Typography>
                                <Typography variant="subtitle1" color="primary">
                                  {exp.company}
                                </Typography>
                              </Box>
                              <Chip 
                                label={exp.period} 
                                color="primary" 
                                variant="outlined"
                                size="small"
                              />
                            </Box>
                            <Typography variant="body1" paragraph>
                              {exp.description}
                            </Typography>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                              Key Achievements:
                            </Typography>
                            <Box component="ul" sx={{ pl: 3, mt: 1, mb: 0 }}>
                              {exp.achievements.map((achievement, i) => (
                                <Box component="li" key={i}>
                                  <Typography variant="body2" component="span">
                                    {achievement}
                                  </Typography>
                                </Box>
                              ))}
                            </Box>
                            {index < experiences.length - 1 && <Divider sx={{ my: 3 }} />}
                          </Box>
                        ))}
                      </Box>
                    )}

                    {activeTab === 'skills' && (
                      <Box>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>
                          Skills & Expertise
                        </Typography>
                        <Divider sx={{ mb: 3 }} />
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                          {Object.entries(skills).map(([category, items]) => (
                            <Card variant="outlined" key={category} sx={{ height: '100%' }}>
                              <CardContent>
                                <Typography 
                                  variant="h6" 
                                  color="primary" 
                                  gutterBottom
                                  sx={{ 
                                    display: 'flex', 
                                    alignItems: 'center',
                                    gap: 1
                                  }}
                                >
                                  {category === 'frontend' && <Code />}
                                  {category === 'backend' && <Storage />}
                                  {category === 'devops' && <Cloud />}
                                  {category === 'tools' && <Build />}
                                  {category.charAt(0).toUpperCase() + category.slice(1)}
                                </Typography>
                                <Box sx={{ 
                                  display: 'flex', 
                                  flexWrap: 'wrap',
                                  gap: 1,
                                  mt: 2
                                }}>
                                  {items.map((skill: string) => (
                                    <Chip 
                                      key={skill} 
                                      label={skill} 
                                      variant="outlined" 
                                      size="small"
                                      color="primary"
                                    />
                                  ))}
                                </Box>
                              </CardContent>
                            </Card>
                          ))}
                        </Box>
                      </Box>
                    )}

                    {activeTab === 'education' && (
                      <Box>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>
                          Education
                        </Typography>
                        <Divider sx={{ mb: 3 }} />
                        {education.map((edu, index) => (
                          <Box key={index} mb={3}>
                            <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={1}>
                              <Box>
                                <Typography variant="h6" fontWeight="bold">
                                  {edu.degree}
                                </Typography>
                                <Typography variant="subtitle1" color="text.secondary">
                                  {edu.institution}
                                </Typography>
                                <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
                                  {edu.description}
                                </Typography>
                              </Box>
                              <Chip 
                                label={edu.year} 
                                color="primary" 
                                variant="outlined"
                                size="small"
                              />
                            </Box>
                            {index < education.length - 1 && <Divider sx={{ my: 3 }} />}
                          </Box>
                        ))}
                      </Box>
                    )}

                    {activeTab === 'contact' && (
                      <Box sx={{ p: 3 }}>
                        <ContactForm />
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </Box>
        </Box>
      </Container>

      <Box component="footer" sx={{ 
        py: 3, 
        bgcolor: 'background.paper',
        mt: 'auto',
        borderTop: '1px solid',
        borderColor: 'divider'
      }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            {'Copyright '}
            {new Date().getFullYear()}
            {' Your Website. All Rights Reserved.'}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default App;