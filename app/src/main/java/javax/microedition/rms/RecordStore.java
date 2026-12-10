package javax.microedition.rms;
import java.io.*; import java.util.*;
public class RecordStore { public static File dir; String name; List<byte[]> r=new ArrayList<byte[]>(); static Map<String,RecordStore> open=new HashMap<String,RecordStore>();
 File f(){ return new File(dir,"rms_"+name.replaceAll("[^A-Za-z0-9]","_")); }
 public static synchronized RecordStore openRecordStore(String n,boolean create) throws RecordStoreException { RecordStore s=open.get(n); if(s!=null) return s; s=new RecordStore(); s.name=n;
  File f=s.f(); if(f.exists()){ try{ DataInputStream in=new DataInputStream(new FileInputStream(f)); int c=in.readInt(); for(int i=0;i<c;i++){ byte[] b=new byte[in.readInt()]; in.readFully(b); s.r.add(b);} in.close(); }catch(IOException e){} }
  else if(!create) throw new RecordStoreNotFoundException(); open.put(n,s); return s; }
 void save(){ try{ DataOutputStream o=new DataOutputStream(new FileOutputStream(f())); o.writeInt(r.size()); for(byte[] b:r){ o.writeInt(b.length); o.write(b);} o.close(); }catch(IOException e){} }
 public void closeRecordStore(){ save(); } public int getNumRecords(){return r.size();} public byte[] getRecord(int i){return r.get(i-1).clone();}
 public int addRecord(byte[] d,int o,int l){ r.add(Arrays.copyOfRange(d,o,o+l)); save(); return r.size();} public void setRecord(int i,byte[] d,int o,int l){ r.set(i-1,Arrays.copyOfRange(d,o,o+l)); save();} }
