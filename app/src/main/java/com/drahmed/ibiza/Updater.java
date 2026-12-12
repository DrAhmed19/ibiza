package com.drahmed.ibiza;
import android.app.Activity; import android.content.Intent; import android.content.pm.PackageInfo; import android.net.Uri; import android.os.Build; import android.provider.Settings; import android.webkit.JavascriptInterface; import android.webkit.WebView;
import java.io.*; import java.net.HttpURLConnection; import java.net.URL;
public class Updater {
 final Activity a; final WebView wv; volatile boolean cancel=false; volatile boolean busy=false;
 Updater(Activity a,WebView wv){this.a=a;this.wv=wv;}
 void js(final String code){ a.runOnUiThread(new Runnable(){ public void run(){ wv.evaluateJavascript(code,null); } }); }
 static String q(String s){ return org.json.JSONObject.quote(s==null?"":s); }
 @JavascriptInterface public int versionCode(){ try{ PackageInfo p=a.getPackageManager().getPackageInfo(a.getPackageName(),0); return p.versionCode; }catch(Exception e){ return 0; } }
 @JavascriptInterface public String versionName(){ try{ return a.getPackageManager().getPackageInfo(a.getPackageName(),0).versionName; }catch(Exception e){ return "?"; } }
 @JavascriptInterface public void check(){ new Thread(new Runnable(){ public void run(){
  try{ HttpURLConnection c=(HttpURLConnection)new URL("https://api.github.com/repos/DrAhmed19/ibiza/releases/latest").openConnection();
   c.setRequestProperty("Accept","application/vnd.github+json"); c.setRequestProperty("User-Agent","IbizaApp"); c.setConnectTimeout(12000); c.setReadTimeout(15000);
   if(c.getResponseCode()!=200){ js("UPD.onCheck(null,'HTTP "+c.getResponseCode()+"')"); return; }
   String body=read(c.getInputStream()); js("UPD.onCheck("+q(body)+",null)");
  }catch(Exception e){ js("UPD.onCheck(null,"+q(e.getClass().getSimpleName())+")"); } } }).start(); }
 static String read(InputStream in) throws IOException { ByteArrayOutputStream o=new ByteArrayOutputStream(); byte[] b=new byte[8192]; int k; while((k=in.read(b))>0) o.write(b,0,k); in.close(); return o.toString("UTF-8"); }
 @JavascriptInterface public void download(final String url){ if(busy) return; busy=true; cancel=false; new Thread(new Runnable(){ public void run(){
  File out=new File(a.getCacheDir(),"update.apk"); File tmp=new File(a.getCacheDir(),"update.part");
  try{ String u=url; HttpURLConnection c=null; for(int i=0;i<6;i++){ c=(HttpURLConnection)new URL(u).openConnection(); c.setInstanceFollowRedirects(false); c.setRequestProperty("User-Agent","IbizaApp"); c.setConnectTimeout(15000); c.setReadTimeout(20000);
    int code=c.getResponseCode(); if(code>=300&&code<400){ u=c.getHeaderField("Location"); c.disconnect(); continue; } break; }
   long total=c.getContentLength(); InputStream in=c.getInputStream(); OutputStream o=new FileOutputStream(tmp); byte[] b=new byte[32768]; long done=0; int k; long last=0;
   while((k=in.read(b))>0){ if(cancel){ o.close(); in.close(); tmp.delete(); busy=false; js("UPD.onCancel()"); return; } o.write(b,0,k); done+=k; long now=System.currentTimeMillis(); if(now-last>120){ last=now; js("UPD.onProgress("+done+","+total+")"); } }
   o.close(); in.close(); out.delete(); tmp.renameTo(out); busy=false; js("UPD.onProgress("+done+","+done+")"); js("UPD.onDone()");
  }catch(Exception e){ busy=false; tmp.delete(); js("UPD.onError("+q(e.getClass().getSimpleName())+")"); } } }).start(); }
 @JavascriptInterface public void cancel(){ cancel=true; }
 @JavascriptInterface public boolean canInstall(){ if(Build.VERSION.SDK_INT>=26) return a.getPackageManager().canRequestPackageInstalls(); return true; }
 @JavascriptInterface public void openInstallSettings(){ if(Build.VERSION.SDK_INT>=26){ a.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+a.getPackageName()))); } }
 @JavascriptInterface public void install(){ a.runOnUiThread(new Runnable(){ public void run(){ try{
  Intent i=new Intent(Intent.ACTION_VIEW); i.setDataAndType(Uri.parse("content://"+ApkProvider.AUTH+"/update.apk"),"application/vnd.android.package-archive");
  i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_ACTIVITY_NEW_TASK); a.startActivity(i);
 }catch(Exception e){ js("UPD.onError('INSTALL')"); } } }); }
}
