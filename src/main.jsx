import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App.jsx';
import './index.css';
const theme=createTheme({palette:{mode:'light',primary:{main:'#176b53'},background:{default:'#f6f7f2',paper:'#fff'}},typography:{fontFamily:'Inter, system-ui, sans-serif',button:{textTransform:'none',fontWeight:600}},shape:{borderRadius:14}});
createRoot(document.getElementById('root')).render(<React.StrictMode><ThemeProvider theme={theme}><CssBaseline/><BrowserRouter basename={import.meta.env.BASE_URL}><App/></BrowserRouter></ThemeProvider></React.StrictMode>);
