import { ImageResponse } from "next/og";
export const runtime = "edge";
export const alt = "COMMUNITY IDEAS — WarPrime";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{height:"100%",width:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:64,background:"linear-gradient(140deg,#10110f 0%,#202416 100%)",color:"#f2f1e9",fontFamily:"Arial"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{fontSize:24,fontWeight:700,letterSpacing:5,color:"#c4f25b"}}>WarPrime<span style={{color:"#f2f1e9"}}>.</span></div>
        <div style={{fontSize:16,letterSpacing:3,color:"#c4f25b",border:"1px solid #65733b",padding:"10px 16px",borderRadius:20}}>OPEN COLLABORATION</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:20,maxWidth:930}}>
        <div style={{fontSize:76,lineHeight:1.02,fontWeight:800,letterSpacing:-2}}>COMMUNITY IDEAS</div>
        <div style={{fontSize:30,lineHeight:1.25,color:"#dedfce"}}>Reviewed ideas shared for feedback, learning and collaboration.</div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
        <div style={{fontSize:17,letterSpacing:3,color:"#c4f25b"}}>COMMUNITY  •  IDEAS  •  COLLABORATION</div>
        <div style={{display:"flex",gap:10}}>
          <div style={{width:58,height:10,background:"#c4f25b",borderRadius:8}} />
          <div style={{width:28,height:10,background:"#f2f1e9",borderRadius:8}} />
          <div style={{width:12,height:10,background:"#80836f",borderRadius:8}} />
        </div>
      </div>
    </div>,
    { ...size }
  );
}
