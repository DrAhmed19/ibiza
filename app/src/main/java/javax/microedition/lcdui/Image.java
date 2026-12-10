package javax.microedition.lcdui;
import android.graphics.Bitmap;
public class Image { public Bitmap bm; int lw,lh;
 Image(int w,int h){lw=w;lh=h;bm=Bitmap.createBitmap(Math.max(1,w*Scale.S),Math.max(1,h*Scale.S),Bitmap.Config.ARGB_8888);}
 public static Image createImage(int w,int h){Image i=new Image(w,h); i.bm.eraseColor(0xffffffff); return i;}
 public static Image createRGBImage(int[] rgb,int w,int h,boolean alpha){ Image i=new Image(w,h); int[] p=new int[w*h];
  for(int k=0;k<w*h;k++){int v=rgb[k]; p[k]=alpha?((v>>>24)<128?0:(v|0xff000000)):(v|0xff000000);}
  int[] u=Scale.up(p,w,h); i.bm.setPixels(u,0,w*Scale.S,0,0,w*Scale.S,h*Scale.S); return i;}
 public int getWidth(){return lw;} public int getHeight(){return lh;} public Graphics getGraphics(){return new Graphics(bm);} }
