import { ImageResponse } from 'next/og';

export const alt = 'GrandArch Design Studio — Architecture and interiors in Manila';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', justifyContent:'space-between', padding:'56px', color:'#080807', background:'#FCFCFC', fontFamily:'Arial, sans-serif' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:20, textTransform:'uppercase', letterSpacing:2 }}><span>GrandArch Design Studio</span><span>Manila · Philippines</span></div>
      <div style={{ display:'flex', fontSize:150, fontWeight:700, letterSpacing:-12, lineHeight:.8 }}>GRANDARCH</div>
      <div style={{ display:'flex', justifyContent:'space-between', borderTop:'2px solid #080807', paddingTop:24, fontSize:28 }}><span>Architecture + Interiors</span><span>Grounded in light and place</span></div>
    </div>,
    size,
  );
}
