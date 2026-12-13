import { renderToString, generateHydrationScript } from 'solid-js/web'
import App from './App'
export const renderPage = (language) => ({
  body: renderToString(() => <App initialLanguage={language} />),
  hydration: generateHydrationScript(),
})
