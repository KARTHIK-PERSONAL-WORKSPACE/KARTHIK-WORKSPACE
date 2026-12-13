import { CssBaseline, ThemeProvider } from '@mui/material';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/fonts.css';
import './styles/print.css';
import theme from './theme/theme';

const root = createRoot(document.getElementById('root'));
const mount = (page) =>
  root.render(
    <StrictMode>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {page}
      </ThemeProvider>
    </StrictMode>,
  );

// ?render-film shows only the overview film, for the MP4 renderer (scripts/render-film).
if (new URLSearchParams(window.location.search).has('render-film')) {
  import('./components/Showreel/FilmRender.jsx').then(({ default: FilmRender }) => mount(<FilmRender />));
} else {
  mount(<App />);
}
