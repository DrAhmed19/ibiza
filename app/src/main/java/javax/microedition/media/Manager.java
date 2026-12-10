package javax.microedition.media;
import java.io.*; import android.media.MediaPlayer;
public class Manager { public static File dir; static int n=0;
 public static Player createPlayer(InputStream in,String type) throws IOException, MediaException {
  ByteArrayOutputStream bo=new ByteArrayOutputStream(); byte[] b=new byte[4096]; int k; while((k=in.read(b))>0) bo.write(b,0,k);
  final File f=new File(dir,"snd"+(n++)+".mid"); FileOutputStream fo=new FileOutputStream(f); fo.write(bo.toByteArray()); fo.close();
  return new Player(){ MediaPlayer mp;
   MediaPlayer mp(){ if(mp==null){ try{ mp=new MediaPlayer(); mp.setDataSource(f.getAbsolutePath()); mp.prepare(); }catch(Exception e){ mp=null; } } return mp; }
   public void realize(){ mp(); } public void prefetch(){ mp(); }
   public void start(){ MediaPlayer p=mp(); if(p!=null){ try{ p.seekTo(0); p.start(); }catch(Exception e){} } }
   public void stop(){ if(mp!=null){ try{ if(mp.isPlaying()) mp.pause(); }catch(Exception e){} } }
   public void deallocate(){ stop(); } public void close(){ if(mp!=null){ try{mp.release();}catch(Exception e){} mp=null; } } }; } }
