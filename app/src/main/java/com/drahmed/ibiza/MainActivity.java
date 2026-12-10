package com.drahmed.ibiza;
import android.app.Activity; import android.os.Bundle; import android.view.View; import android.view.WindowManager; import android.os.Build;
import javax.microedition.lcdui.Canvas; import javax.microedition.lcdui.Display; import javax.microedition.lcdui.Displayable;
public class MainActivity extends Activity {
 static Object midlet; GameView view;
 @Override protected void onCreate(Bundle b){ super.onCreate(b);
  getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON|WindowManager.LayoutParams.FLAG_FULLSCREEN);
  if(Build.VERSION.SDK_INT>=28) getWindow().getAttributes().layoutInDisplayCutoutMode=WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
  view=new GameView(this); setContentView(view); hideBars();
  javax.microedition.rms.RecordStore.dir=getFilesDir(); javax.microedition.media.Manager.dir=getCacheDir();
  javax.microedition.midlet.MIDlet.onExit=new Runnable(){ public void run(){ finishAndRemoveTask(); System.exit(0);} };
  Canvas.onFrame=new Runnable(){ public void run(){ view.postInvalidateOnAnimation(); } };
  if(midlet==null){ try{ Class<?> c=Class.forName("GloftSPBK"); midlet=c.getConstructor().newInstance(); c.getMethod("startApp").invoke(midlet);}catch(Exception e){ throw new RuntimeException(e);} } }
 void hideBars(){ getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN|View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_STABLE); }
 @Override public void onWindowFocusChanged(boolean f){ super.onWindowFocusChanged(f); if(f) hideBars(); }
 static Canvas cv(){ Displayable d=Display.current; return d instanceof Canvas?(Canvas)d:null; }
 @Override protected void onPause(){ super.onPause(); Canvas c=cv(); if(c!=null) try{c.doHide();}catch(Throwable t){} }
 @Override protected void onResume(){ super.onResume(); hideBars(); Canvas c=cv(); if(c!=null) try{c.doShow();}catch(Throwable t){} }
 @Override public void onBackPressed(){ Canvas c=cv(); if(c!=null){ c.press(-7); c.release(-7);} }
}
