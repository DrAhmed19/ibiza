package javax.microedition.lcdui;
public class Scale { public static final int S=4;
 static int[] s2x(int[] p,int w,int h){ int[] o=new int[w*h*4]; int W=w*2;
  for(int y=0;y<h;y++)for(int x=0;x<w;x++){ int E=p[y*w+x]; int B=y>0?p[(y-1)*w+x]:E, H=y<h-1?p[(y+1)*w+x]:E, D=x>0?p[y*w+x-1]:E, F=x<w-1?p[y*w+x+1]:E;
   int e0=E,e1=E,e2=E,e3=E; if(B!=H&&D!=F){ if(D==B)e0=D; if(B==F)e1=F; if(D==H)e2=D; if(H==F)e3=F; }
   int i=(y*2)*W+x*2; o[i]=e0;o[i+1]=e1;o[i+W]=e2;o[i+W+1]=e3; } return o; }
 public static int[] up(int[] p,int w,int h){ int[] r=p; int cw=w,ch=h; for(int s=S;s>1;s/=2){ r=s2x(r,cw,ch); cw*=2; ch*=2;} return r; } }
