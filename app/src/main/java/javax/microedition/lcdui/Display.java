package javax.microedition.lcdui;
public class Display { static Display d=new Display(); public static volatile Displayable current;
 public static Display getDisplay(javax.microedition.midlet.MIDlet m){return d;} public void setCurrent(Displayable x){current=x;} }
