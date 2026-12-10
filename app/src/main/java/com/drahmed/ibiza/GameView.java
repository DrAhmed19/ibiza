package com.drahmed.ibiza;
import android.content.Context; import android.graphics.*; import android.view.*; import android.util.SparseIntArray; import java.util.*;
import javax.microedition.lcdui.Canvas;
public class GameView extends View {
 static class Btn { RectF r; int key; String label; boolean round; Btn(RectF r,int k,String l,boolean round){this.r=r;key=k;label=l;this.round=round;} }
 List<Btn> btns=new ArrayList<Btn>(); RectF game=new RectF(); RectF pad=new RectF(); float padR;
 Paint pb=new Paint(Paint.ANTI_ALIAS_FLAG), pt=new Paint(Paint.ANTI_ALIAS_FLAG), pg=new Paint(Paint.FILTER_BITMAP_FLAG), bgp=new Paint(), frame=new Paint(Paint.ANTI_ALIAS_FLAG);
 SparseIntArray touch=new SparseIntArray(); Set<Integer> down=new HashSet<Integer>();
 public GameView(Context c){ super(c); pt.setColor(0xffffffff); pt.setTextAlign(Paint.Align.CENTER); pt.setFakeBoldText(true); frame.setStyle(Paint.Style.STROKE); frame.setColor(0x66ffd54f); }
 @Override protected void onSizeChanged(int w,int h,int ow,int oh){ btns.clear();
  float gh=h, gw=gh*Canvas.W/Canvas.H; if(gw>w*0.6f){ gw=w*0.6f; gh=gw*Canvas.H/Canvas.W; }
  game.set((w-gw)/2,(h-gh)/2,(w+gw)/2,(h+gh)/2); float side=game.left; float u=Math.min(side,h)/10f;
  bgp.setShader(new LinearGradient(0,0,0,h,0xff0b4f7c,0xff2a0e3d,Shader.TileMode.CLAMP));
  // soft keys
  btns.add(new Btn(new RectF(u*0.5f,u*0.5f,u*0.5f+side*0.42f,u*1.9f),-6,"MENU",false));
  btns.add(new Btn(new RectF(w-u*0.5f-side*0.42f,u*0.5f,w-u*0.5f,u*1.9f),-7,"BACK",false));
  // dpad
  float cx=side/2, cy=h*0.58f; padR=Math.min(side*0.42f,h*0.34f); pad.set(cx-padR,cy-padR,cx+padR,cy+padR);
  // numpad on right
  float rx0=game.right+u*0.6f, rx1=w-u*0.6f, ry0=u*2.6f, ry1=h-u*0.6f; float bw=(rx1-rx0)/3f, bh=(ry1-ry0)/4f;
  String[] L={"1","2","3","4","5","6","7","8","9","*","0","#"}; int[] K={49,50,51,52,53,54,55,56,57,42,48,35};
  for(int i=0;i<12;i++){ float x=rx0+(i%3)*bw, y=ry0+(i/3)*bh; btns.add(new Btn(new RectF(x+u*0.15f,y+u*0.15f,x+bw-u*0.15f,y+bh-u*0.15f),K[i],L[i],true)); }
  pt.setTextSize(u*0.9f); }
 int dpadKey(float x,float y){ float dx=x-pad.centerX(), dy=y-pad.centerY(); double d=Math.hypot(dx,dy); if(d>padR*1.35) return 0; if(d<padR*0.32) return -5;
  if(Math.abs(dx)>Math.abs(dy)) return dx<0?-3:-4; return dy<0?-1:-2; }
 int keyAt(float x,float y){ for(Btn b:btns){ RectF r=new RectF(b.r); r.inset(-8,-8); if(r.contains(x,y)) return b.key; } int k=dpadKey(x,y); if(k!=0) return k; if(game.contains(x,y)) return -5; return 0; }
 void press(int k){ Canvas c=MainActivity.cv(); if(c!=null&&k!=0){ c.press(k); down.add(k);} }
 void release(int k){ Canvas c=MainActivity.cv(); if(c!=null&&k!=0){ c.release(k); down.remove(k);} }
 @Override public boolean onTouchEvent(MotionEvent e){ int a=e.getActionMasked();
  if(a==MotionEvent.ACTION_DOWN||a==MotionEvent.ACTION_POINTER_DOWN){ int i=e.getActionIndex(); int k=keyAt(e.getX(i),e.getY(i)); touch.put(e.getPointerId(i),k); press(k); if(k!=0) performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); }
  else if(a==MotionEvent.ACTION_MOVE){ for(int i=0;i<e.getPointerCount();i++){ int id=e.getPointerId(i); int old=touch.get(id,0); if(old>=-4&&old<=-1){ int k=dpadKey(e.getX(i),e.getY(i)); if(k!=old&&k!=0&&k!=-5){ release(old); press(k); touch.put(id,k);} } } }
  else if(a==MotionEvent.ACTION_UP||a==MotionEvent.ACTION_POINTER_UP){ int i=e.getActionIndex(); int id=e.getPointerId(i); release(touch.get(id,0)); touch.delete(id); }
  else if(a==MotionEvent.ACTION_CANCEL){ for(int i=0;i<touch.size();i++) release(touch.valueAt(i)); touch.clear(); }
  invalidate(); return true; }
 @Override protected void onDraw(android.graphics.Canvas c){ c.drawRect(0,0,getWidth(),getHeight(),bgp);
  synchronized(Canvas.lock){ if(Canvas.front!=null) c.drawBitmap(Canvas.front,null,game,pg); }
  c.drawRect(game,frame);
  // dpad
  pb.setColor(0x33ffffff); c.drawCircle(pad.centerX(),pad.centerY(),padR,pb);
  int[] dk={-1,-2,-3,-4}; float[][] dir={{0,-1},{0,1},{-1,0},{1,0}};
  for(int i=0;i<4;i++){ float x=pad.centerX()+dir[i][0]*padR*0.66f, y=pad.centerY()+dir[i][1]*padR*0.66f; pb.setColor(down.contains(dk[i])?0xccffd54f:0x66ffffff);
   Path p=new Path(); float s=padR*0.22f; float ang=(float)Math.atan2(dir[i][1],dir[i][0]); p.moveTo(x+(float)Math.cos(ang)*s,y+(float)Math.sin(ang)*s);
   p.lineTo(x+(float)Math.cos(ang+2.4)*s,y+(float)Math.sin(ang+2.4)*s); p.lineTo(x+(float)Math.cos(ang-2.4)*s,y+(float)Math.sin(ang-2.4)*s); p.close(); c.drawPath(p,pb); }
  pb.setColor(down.contains(-5)?0xffffd54f:0xccff4f8b); c.drawCircle(pad.centerX(),pad.centerY(),padR*0.3f,pb); c.drawText("OK",pad.centerX(),pad.centerY()+pt.getTextSize()*0.35f,pt);
  for(Btn b:btns){ pb.setColor(down.contains(b.key)?0xccffd54f:(b.key==53?0x88ff4f8b:0x44ffffff)); float rr=b.r.height()*0.3f; c.drawRoundRect(b.r,rr,rr,pb);
   c.drawText(b.label,b.r.centerX(),b.r.centerY()+pt.getTextSize()*0.35f,pt); }
 }
}
