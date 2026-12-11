import {ImageResponse} from "next/og";
export const runtime="edge";
export const alt="My Name Is Emotions — an original WarPrime story.";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:78,background:"linear-gradient(135deg,#10110f 0%,#24271b 100%)",color:"#f2f1e9",fontFamily:"Arial"}}>
<div style={{fontSize:27,letterSpacing:7,color:"#c4f25b",fontWeight:800,display:"flex"}}>WarPrime / STORY LAB</div><div style={{fontSize:83,fontWeight:800,lineHeight:1.12,marginTop:50,display:"flex"}}>My Name Is</div><div style={{fontSize:105,fontWeight:800,lineHeight:1.1,color:"#c4f25b",display:"flex"}}>Emotions</div><div style={{fontSize:25,color:"#b9bbb1",marginTop:45,display:"flex"}}>AN ORIGINAL STORY ABOUT THE FEELINGS WITHIN US</div></div>,size);}