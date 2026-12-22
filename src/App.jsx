import '@fontsource/noto-serif/latin-400.css';
import '@fontsource/noto-serif/vietnamese-400.css';
import '@fontsource/noto-serif/latin-400-italic.css';
import '@fontsource/noto-serif/vietnamese-400-italic.css';
import '@fontsource/noto-sans/latin-400.css';
import '@fontsource/noto-sans/vietnamese-400.css';
import '@fontsource/noto-sans/latin-700.css';
import '@fontsource/noto-sans/vietnamese-700.css';
import React, {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import shell from './scene-shell.html?raw';
function App(){
 useEffect(()=>{import('./main.js').catch(e=>{console.error(e); const el=document.getElementById('fatal'); if(el)el.hidden=false; const loading=document.getElementById('loading'); if(loading)loading.hidden=true; document.getElementById('fatal-text').textContent=e.message;});},[]);
 return <><div dangerouslySetInnerHTML={{__html:shell.replaceAll('src="/images/',`src="${import.meta.env.BASE_URL}images/`)}}/><div id="react-card-root"/></>;
}
createRoot(document.getElementById('root')).render(<App/>);
