package online.pilarmas.game;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

/**
 * Aplikasi Android Pilar Mas: membuka web game layar penuh di dalam aplikasinya sendiri, tanpa ikon atau tab Chrome.
 * Isi game selalu dari web, jadi pembaruan game tidak perlu memasang APK baru.
 * Tanda "PilarMasApp" di user agent dibaca src/aplikasi.js.
 */
public class Utama extends Activity {
    static final String HOST = "vansmzim-commits.github.io";
    static final String ALAMAT = "https://" + HOST + "/jelajah-kawasan-pilar-mas/";
    static final int IZIN_MIC = 7;

    FrameLayout wadah;
    WebView web;
    PermissionRequest mintaMic;
    long kembaliAkhir;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            // pakai juga daerah di samping kamera depan (LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES = 1)
            try {
                WindowManager.LayoutParams p = getWindow().getAttributes();
                WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
                getWindow().setAttributes(p);
            } catch (Exception e) { /* tampilan biasa */ }
        }
        wadah = new FrameLayout(this);
        wadah.setBackgroundColor(0xff10335f);
        setContentView(wadah);
        layarPenuh();
        try {
            buatWeb();
        } catch (RuntimeException e) {
            // Android System WebView tidak ada atau sedang diperbarui
            Toast.makeText(this, "Perbarui \"Android System WebView\" di Play Store, lalu buka lagi.", Toast.LENGTH_LONG).show();
            finish();
        }
    }

    void buatWeb() {
        web = new WebView(this);
        web.setBackgroundColor(0xff10335f);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true); // simpanan pemain
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100); // ukuran huruf HP yang besar tidak merusak tata letak tombol
        s.setUserAgentString(s.getUserAgentString() + " PilarMasApp/1");
        web.setWebViewClient(new WebViewClient() {
            // tanpa @Override: baru ada di Android 7, sedangkan android.jar untuk kompilasi versi 6
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return luar(r.getUrl());
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) gagal();
            }

            // HP kehabisan memori: muat ulang game, jangan menutup aplikasi (dipanggil Android 8 ke atas)
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                if (v == web) {
                    web = null;
                    mintaMic = null;
                    wadah.removeView(v);
                    v.destroy();
                    buatWeb();
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest r) {
                boolean mic = false;
                for (String x : r.getResources()) mic |= PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(x);
                if (!mic || !HOST.equals(r.getOrigin().getHost())) {
                    r.deny();
                } else if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                    beriMic(r);
                } else {
                    if (mintaMic != null) mintaMic.deny();
                    mintaMic = r;
                    requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, IZIN_MIC);
                }
            }
        });
        wadah.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(ALAMAT);
        web.requestFocus();
    }

    static void beriMic(PermissionRequest r) {
        r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
    }

    /** Link ke luar game dibuka di browser. */
    boolean luar(Uri u) {
        if ("https".equals(u.getScheme()) && HOST.equals(u.getHost())) return false;
        if ("https".equals(u.getScheme()) || "http".equals(u.getScheme())) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, u));
            } catch (RuntimeException e) { /* tidak ada browser */ }
        }
        return true;
    }

    void gagal() {
        web.loadDataWithBaseURL(ALAMAT, "<!DOCTYPE html><meta name=viewport content='width=device-width'><body style='margin:0;height:100vh;display:grid;place-items:center;background:#10335f;color:#fff;font-family:sans-serif;text-align:center'>"
                + "<div><h2>Game belum bisa dibuka</h2><p>Periksa internetmu, lalu coba lagi.</p><a href='" + ALAMAT + "' style='display:inline-block;padding:14px 28px;border-radius:14px;background:#d9a521;color:#10335f;font-weight:bold;text-decoration:none'>Coba lagi</a></div>", "text/html", "utf-8", ALAMAT);
    }

    @Override
    public void onRequestPermissionsResult(int kode, String[] izin, int[] hasil) {
        if (kode != IZIN_MIC || mintaMic == null) return;
        if (hasil.length > 0 && hasil[0] == PackageManager.PERMISSION_GRANTED) beriMic(mintaMic);
        else mintaMic.deny();
        mintaMic = null;
    }

    /** Tombol Kembali = Esc di game (menutup jendela atau membuka Menu). Dua kali cepat = keluar. */
    @Override
    public void onBackPressed() {
        long t = System.currentTimeMillis();
        if (t - kembaliAkhir < 2000) {
            finish();
            return;
        }
        kembaliAkhir = t;
        if (web != null) {
            web.dispatchKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_ESCAPE));
            web.dispatchKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, KeyEvent.KEYCODE_ESCAPE));
        }
        Toast.makeText(this, "Tekan Kembali sekali lagi untuk keluar", Toast.LENGTH_SHORT).show();
    }

    @SuppressWarnings("deprecation")
    void layarPenuh() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    public void onWindowFocusChanged(boolean ada) {
        super.onWindowFocusChanged(ada);
        if (ada) layarPenuh();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            wadah.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
