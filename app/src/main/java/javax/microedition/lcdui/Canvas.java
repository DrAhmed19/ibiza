package javax.microedition.lcdui;
import android.graphics.Bitmap;
public abstract class Canvas extends Displayable { public static final int W=128,H=160;
 public static final Object lock=new Object(); public static Bitmap front, back; static Graphics bg; public static Runnable onFrame;
 protected Canvas(){} public int getWidth(){return W;} public int getHeight(){return H;} public void setFullScreenMode(boolean b){}
 public void repaint(){ synchronized(lock){ if(back==null){ back=Bitmap.createBitmap(W*Scale.S,H*Scale.S,Bitmap.Config.ARGB_8888); front=Bitmap.createBitmap(W*Scale.S,H*Scale.S,Bitmap.Config.ARGB_8888); bg=new Graphics(back);} }
  bg.setClip(0,0,W,H); try{ paint(bg);}catch(Throwable t){}
  synchronized(lock){ Bitmap t=front; front=back; back=t; bg=new Graphics(back); new android.graphics.Canvas(back).drawBitmap(front,0,0,null);} if(onFrame!=null) onFrame.run(); }
 public void serviceRepaints(){} protected abstract void paint(Graphics g);
 protected void keyPressed(int k){} protected void keyReleased(int k){} protected void keyRepeated(int k){} protected void showNotify(){} protected void hideNotify(){}
 public void press(int k){keyPressed(k);} public void release(int k){keyReleased(k);} public void doShow(){showNotify();} public void doHide(){hideNotify();} }
