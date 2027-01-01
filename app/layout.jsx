import './globals.css'
export const metadata = {
  title:{default:'PDU Architect — Ballesteros, Cagayan', template:'%s | PDU Architect'},
  description:'Explore the residential, commercial and community projects of Paul Umbalin, an architect based in Ballesteros, Cagayan.',
  robots:{index:false,follow:false},
  icons:{icon:'/mark.svg'}
}
export default function Layout({children}){
  return <html lang="en"><body>{children}</body></html>
}
