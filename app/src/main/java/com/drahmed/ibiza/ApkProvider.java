package com.drahmed.ibiza;
import android.content.ContentProvider; import android.content.ContentValues; import android.database.Cursor; import android.database.MatrixCursor; import android.net.Uri; import android.os.ParcelFileDescriptor; import android.provider.OpenableColumns;
import java.io.File; import java.io.FileNotFoundException;
public class ApkProvider extends ContentProvider {
 public static final String AUTH="com.drahmed.ibiza.apk";
 File f(){ return new File(getContext().getCacheDir(),"update.apk"); }
 @Override public boolean onCreate(){ return true; }
 @Override public String getType(Uri u){ return "application/vnd.android.package-archive"; }
 @Override public ParcelFileDescriptor openFile(Uri u,String m) throws FileNotFoundException { return ParcelFileDescriptor.open(f(),ParcelFileDescriptor.MODE_READ_ONLY); }
 @Override public Cursor query(Uri u,String[] p,String s,String[] a,String o){ MatrixCursor c=new MatrixCursor(new String[]{OpenableColumns.DISPLAY_NAME,OpenableColumns.SIZE}); c.addRow(new Object[]{"update.apk",f().length()}); return c; }
 @Override public Uri insert(Uri u,ContentValues v){ return null; } @Override public int delete(Uri u,String s,String[] a){ return 0; } @Override public int update(Uri u,ContentValues v,String s,String[] a){ return 0; }
}
