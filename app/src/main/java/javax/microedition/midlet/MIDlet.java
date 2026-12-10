package javax.microedition.midlet;
public abstract class MIDlet { protected MIDlet(){} protected abstract void startApp() throws MIDletStateChangeException; protected abstract void pauseApp(); protected abstract void destroyApp(boolean b) throws MIDletStateChangeException;
 public static Runnable onExit; public String getAppProperty(String k){ return null; } public boolean platformRequest(String s){ return false; }
 public void notifyDestroyed(){ if(onExit!=null) onExit.run(); } }
