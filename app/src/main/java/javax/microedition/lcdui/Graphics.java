package javax.microedition.lcdui;
import android.graphics.*;
public class Graphics { public static final int HCENTER=1,VCENTER=2,LEFT=4,RIGHT=8,TOP=16,BOTTOM=32,BASELINE=64; static final int S=Scale.S;
 android.graphics.Canvas c; Paint fill=new Paint(), img=new Paint(); int color; int cx,cy,cw,ch,base; Rect sr=new Rect(); RectF dr=new RectF(); Matrix m=new Matrix(); Path tri=new Path();
 public Graphics(Bitmap b){ c=new android.graphics.Canvas(b); fill.setStyle(Paint.Style.FILL); fill.setAntiAlias(false); img.setFilterBitmap(false); cw=b.getWidth()/S; ch=b.getHeight()/S; base=c.save(); }
 public void setColor(int v){color=v&0xffffff; fill.setColor(0xff000000|color);} public void setColor(int r,int g,int b){setColor((r<<16)|(g<<8)|b);} public int getColor(){return color;}
 public void setClip(int x,int y,int w,int h){cx=x;cy=y;cw=w;ch=h; c.restoreToCount(base); base=c.save(); c.clipRect(x*S,y*S,(x+w)*S,(y+h)*S);}
 public void clipRect(int x,int y,int w,int h){ c.clipRect(x*S,y*S,(x+w)*S,(y+h)*S);}
 public int getClipX(){return cx;} public int getClipY(){return cy;} public int getClipWidth(){return cw;} public int getClipHeight(){return ch;}
 public void fillRect(int x,int y,int w,int h){ if(w>0&&h>0) c.drawRect(x*S,y*S,(x+w)*S,(y+h)*S,fill);}
 public void drawRect(int x,int y,int w,int h){ fillRect(x,y,w+1,1); fillRect(x,y+h,w+1,1); fillRect(x,y,1,h+1); fillRect(x+w,y,1,h+1);}
 public void drawLine(int a,int b,int x2,int y2){ int dx=Math.abs(x2-a), dy=Math.abs(y2-b); int sx=a<x2?1:-1, sy=b<y2?1:-1, err=dx-dy; int x=a,y=b;
  while(true){ c.drawRect(x*S,y*S,(x+1)*S,(y+1)*S,fill); if(x==x2&&y==y2)break; int e2=2*err; if(e2>-dy){err-=dy;x+=sx;} if(e2<dx){err+=dx;y+=sy;} } }
 public void fillTriangle(int a,int b,int x2,int y2,int e,int f){ tri.reset(); tri.moveTo(a*S,b*S); tri.lineTo(x2*S,y2*S); tri.lineTo(e*S,f*S); tri.close(); c.drawPath(tri,fill);}
 public void drawImage(Image i,int x,int y,int a){ if(i==null)return; int w=i.getWidth(),h=i.getHeight(); if((a&HCENTER)!=0)x-=w/2; else if((a&RIGHT)!=0)x-=w; if((a&VCENTER)!=0)y-=h/2; else if((a&BOTTOM)!=0)y-=h; c.drawBitmap(i.bm,x*S,y*S,img);}
 public void drawRegion(Image src,int sx,int sy,int w,int h,int tr,int x,int y,int a){
  int dw=w,dh=h; if(tr>=4){dw=h;dh=w;}
  if((a&HCENTER)!=0)x-=dw/2; else if((a&RIGHT)!=0)x-=dw; if((a&VCENTER)!=0)y-=dh/2; else if((a&BOTTOM)!=0)y-=dh;
  int W=w*S,H=h*S; sr.set(sx*S,sy*S,(sx+w)*S,(sy+h)*S); dr.set(0,0,W,H); m.reset();
  switch(tr){case 0:break; case 2: m.postScale(-1,1); m.postTranslate(W,0); break; case 1: m.postScale(1,-1); m.postTranslate(0,H); break; case 3: m.postRotate(180); m.postTranslate(W,H); break;
   case 5: m.postRotate(90); m.postTranslate(H,0); break; case 6: m.postRotate(-90); m.postTranslate(0,W); break;
   case 4: m.postScale(1,-1); m.postRotate(90); break; case 7: m.postScale(-1,1); m.postRotate(90); m.postTranslate(H,W); break; }
  m.postTranslate(x*S,y*S); int sv=c.save(); c.concat(m); c.drawBitmap(src.bm,sr,dr,img); c.restoreToCount(sv); }
 public void drawString(String s,int x,int y,int a){} }
