/* @refresh reload */
import { hydrate, render } from 'solid-js/web'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')

const initialLanguage = document.documentElement.lang === 'en' || window.location.pathname.startsWith('/en') ? 'en' : 'es'
const mount = root.dataset.prerendered ? hydrate : render
mount(() => <App initialLanguage={initialLanguage} />, root)
