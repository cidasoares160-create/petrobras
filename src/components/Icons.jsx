const paths = {
  home:'M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9',
  user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 21v-2a7.5 7.5 0 0 1 15 0v2',
  wallet:'M20 8V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7m18 5h-5v5h5m-3-2.5h.1',
  scan:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 7h3v3H7zm7 0h3v3h-3zm-7 7h3v3H7zm7 0v3h3v-3m3-2h1',
  gift:'M3 8h18v4H3zm2 4v9h14v-9M12 8v13m0-13C11 3 9 2 7.5 3S5 8 12 8Zm0 0c1-5 3-6 4.5-5S19 8 12 8Z',
  pin:'M19.5 10c0 5.2-7.5 11.2-7.5 11.2S4.5 15.2 4.5 10a7.5 7.5 0 0 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  arrow:'M4 12h15m-6-6 6 6-6 6', out:'M6 18 18 6M7 6h11v11', left:'m14.5 5-7 7 7 7', right:'m9.5 5 7 7-7 7',
  bolt:'M13 2 4.5 13h6.3L10 22l9.5-13h-6.8z', card:'M3 5h18v14H3zM3 9h18M6 15h4',
  fuel:'M3 21V4h10v17M2 21h12M6 7h4v4H6zm7 6h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9l-4-4m4 5h-3V7',
  lock:'M5 10h14v11H5zm3 0V7a4 4 0 1 1 8 0v3m-4 5v2', close:'m6 6 12 12m0-12L6 18',
  layers:'m3 8 9-5 9 5-9 5zm0 4 9 5 9-5m-18 4 9 5 9-5', star:'m12 3 2.7 5.8 6.3.9-4.5 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.7l6.3-.9z',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5.3 1.9c-1 1-2.3 1.4-2.3 3.1m0 3h.01',
  compass:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-6-4-2 5-5 3 2-6z',
  instagram:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm8.5 9a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM17 7h.01',
  chat:'M21 11.5A9 9 0 0 1 8 20l-5 1.3L4.2 16A9 9 0 1 1 21 11.5Z',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 6v6l4 2',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',check:'m4 12 5 5L20 6',news:'M4 4h16v17H4zm3 4h10m-10 4h4m-4 4h10',logout:'M9 4H4v16h5m-1-8h13m-5-5 5 5-5 5',mail:'M3 5h18v14H3zm0 1 9 7 9-7',phone:'m5 3 4 1 1 5-2 2c1.1 2.3 2.7 3.9 5 5l2-2 5 1 1 4c-1 4-7 2-12-3S2 4 5 3Z'
};
export function Icon({name,size=21,...props}) {return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}><path d={paths[name]}/></svg>}
export function Mark(){return <svg aria-hidden="true" className="brand-mark" viewBox="0 0 42 42" fill="none"><rect width="42" height="42" rx="12" fill="#FFD12E"/><path d="M6 31c6-8 21-9 24-22h5c-1 9-13 15-15 22H6Z" fill="#063C29"/><path d="M6 23C16 18 22 14 23 9h4c-2 7-10 12-21 16v-2Z" fill="#087746"/><path d="M24 31c1-4 5-9 9-12-2 4-4 8-4 12h-5Z" fill="#063C29"/></svg>}
export function Brand({store={}}){return <span className="brand">{store.logo_url&&/^https:\/\//.test(store.logo_url)?<img className="brand-mark" src={store.logo_url} alt=""/>:<Mark/>}<span>{store.name==='Posto Experience'||!store.name?<><b>Posto</b><strong>Experience</strong></>:<b>{store.name}</b>}</span></span>}
export function safeUrl(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:undefined}catch{return undefined}}
