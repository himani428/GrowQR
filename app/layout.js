import"./globals.css";
import{ThemeProvider}from"@/lib/theme";
import Navbar from"@/components/Navbar";
import Footer from"@/components/Footer";
import Floating from"@/components/Floating";
export const metadata={title:"GrowQR | AI Proof-of-Skill Platform | Q-Score™ Talent Verification",description:"The world's first AI-powered Skill Identity & Readiness platform."};
export default function RootLayout({children}){
  return(
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet"/>
        <script dangerouslySetInnerHTML={{__html:`try{var t=localStorage.getItem('gq-t')||(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.classList.toggle('dark',t==='dark');}catch(e){}`}}/>
      </head>
      <body>
        <ThemeProvider>
          <Navbar/>
          <main style={{minHeight:"100vh"}}>{children}</main>
          <Footer/>
          <Floating/>
        </ThemeProvider>
      </body>
    </html>
  );
}
