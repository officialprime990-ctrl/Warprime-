import {ImageResponse} from "next/og";
export const runtime="edge";
export const alt="WARPRIME — Stories that stay with you.";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",background:"linear-gradient(135deg,#10110f 0%,#171b12 58%,#24271b 100%)",padding:76,position:"relative",color:"#f2f1e9",fontFamily:"Arial"}}>
<div style={{position:"absolute",right:95,top:65,width:310,height:310,borderRadius:"50%",border:"3px solid #4b5633",display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{width:205,height:205,borderRadius:"50%",background:"#24271b",border:"3px solid #c4f25b",display:"flex",alignItems:"center",justifyContent:"center",fontSize:92,fontWeight:800,color:"#f2f1e9"}}>WP</div></div>
<div style={{fontSize:31,fontWeight:800,letterSpacing:8,color:"#c4f25b",display:"flex"}}>WARPRIME</div><div style={{width:132,height:6,background:"#c4f25b",borderRadius:8,marginTop:24,marginBottom:48}}/>
<div style={{fontSize:83,fontWeight:800,lineHeight:1.08,display:"flex",color:"#f2f1e9"}}>Stories that</div><div style={{fontSize:83,fontWeight:800,lineHeight:1.08,display:"flex",color:"#c4f25b"}}>stay with you.</div>
<div style={{fontSize:24,letterSpacing:2,marginTop:42,color:"#b9bbb1",display:"flex"}}>STORYTELLER  ·  AI CREATOR  ·  VISUAL STORYTELLER</div><div style={{fontSize:17,letterSpacing:1.4,marginTop:22,color:"#8b927d",display:"flex"}}>ORIGINAL STORIES  /  VISUAL IDEAS  /  CREATIVE WORK</div></div>,size);}