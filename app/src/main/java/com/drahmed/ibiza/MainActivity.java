package com.drahmed.ibiza;
import android.app.Activity; import android.os.Build; import android.os.Bundle; import android.view.View; import android.view.WindowManager;
import android.webkit.ValueCallback; import android.webkit.WebSettings; import android.webkit.WebView;
public class MainActivity extends Activity {
 WebView wv;
 @Override protected void onCreate(Bundle b){ super.onCreate(b);
  getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON|WindowManager.LayoutParams.FLAG_FULLSCREEN);
  if(Build.VERSION.SDK_INT>=28) getWindow().getAttributes().layoutInDisplayCutoutMode=WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
  wv=new WebView(this); WebSettings s=wv.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false);
  wv.setOverScrollMode(View.OVER_SCROLL_NEVER); wv.setBackgroundColor(0xff000000);
  wv.addJavascriptInterface(new Updater(this,wv),"Android"); setContentView(wv); hideBars(); wv.loadUrl("file:///android_asset/index.html"); }
 void hideBars(){ getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN|View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_STABLE); }
 @Override public void onWindowFocusChanged(boolean f){ super.onWindowFocusChanged(f); if(f) hideBars(); }
 @Override protected void onPause(){ super.onPause(); wv.onPause(); }
 @Override protected void onResume(){ super.onResume(); wv.onResume(); hideBars(); }
 @Override public void onBackPressed(){ wv.evaluateJavascript("window.onBack&&window.onBack()", new ValueCallback<String>(){ public void onReceiveValue(String v){ if(!"true".equals(v)) finish(); } }); }
}
