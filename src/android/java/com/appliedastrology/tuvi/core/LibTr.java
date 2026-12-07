package com.appliedastrology.tuvi.core;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.security.MessageDigest;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Yomi-Applied Astrology v0.0.8 – bản dịch thư viện tải khi cần (cùng thuật toán với C# LibTr).
 * Gói dịch nằm trên GitHub (translations/packs, do tools/build_lib_packs.js sinh): index.json + &lt;mã&gt;/NN.json.
 * Mỗi chương: mảng đủ số bài, phần tử null = bài chưa dịch → app hiện bản gốc tiếng Việt.
 * Tải về được kiểm SHA-256 theo index rồi lưu vào thư mục cache; lần sau đọc từ cache, không cần mạng.
 * Không chạy mạng trên luồng giao diện: {@link #fetch} gọi ở luồng nền.
 */
public final class LibTr {
    public interface Http { byte[] get(String url, int timeoutMs); }
    public static final String BASE = "https://raw.githubusercontent.com/YomiHub-Project/Applied-Astrology-T-Vi-/main/translations/packs/";
    static final long INDEX_TTL = 24L * 3600 * 1000;

    private final File dir; private final Http http; private String base = BASE;
    private Map<String, Object> index; private long indexAt;
    private final Map<String, List<Object>> mem = new HashMap<String, List<Object>>();
    public String lastError = "";

    public LibTr(File cacheDir, Http http) { this.dir = cacheDir; this.http = http; dir.mkdirs(); loadIndexFromDisk(); }
    public void setBase(String b) { if (b != null && b.startsWith("https://")) base = b.endsWith("/") ? b : b + "/"; }

    static String nn(int n) { return (n < 10 ? "0" : "") + n; }
    private File idxFile() { return new File(dir, "index.json"); }
    private File packFile(String lang, int n) { return new File(new File(dir, safe(lang)), nn(n) + ".json"); }
    static String safe(String lang) { return String.valueOf(lang).replaceAll("[^A-Za-z0-9\\-]", "_"); }

    private synchronized void loadIndexFromDisk() {
        File f = idxFile(); byte[] b = readFile(f); if (b == null) return;
        try { Map<String, Object> m = Json.obj(Json.parse(new String(b, "UTF-8"))); if (m != null && m.get("langs") != null) { index = m; indexAt = f.lastModified(); } } catch (Exception ignored) { }
    }
    /** Có index (từ cache hoặc vừa tải) chưa */
    public synchronized boolean hasIndex() { return index != null; }
    public synchronized boolean indexFresh() { return index != null && System.currentTimeMillis() - indexAt < INDEX_TTL; }

    /** Luồng nền: tải lại index nếu cũ hơn 24 giờ (hoặc force). Trả về true nếu có index dùng được. */
    public boolean refreshIndex(boolean force) {
        if (!force && indexFresh()) return true;
        byte[] b = http.get(base + "index.json", 15000);
        if (b == null) { lastError = "index download failed"; return hasIndex(); }
        try {
            Map<String, Object> m = Json.obj(Json.parse(new String(b, "UTF-8")));
            if (m == null || m.get("langs") == null) { lastError = "index invalid"; return hasIndex(); }
            writeFile(idxFile(), b);
            synchronized (this) { index = m; indexAt = System.currentTimeMillis(); }
            return true;
        } catch (Exception e) { lastError = String.valueOf(e); return hasIndex(); }
    }

    private synchronized Map<String, Object> langMap(String lang) {
        if (index == null) return null; Map<String, Object> langs = Json.obj(index.get("langs"));
        return langs == null ? null : Json.obj(langs.get(lang));
    }
    private synchronized Map<String, Object> entry(String lang, int n) { Map<String, Object> l = langMap(lang); return l == null ? null : Json.obj(l.get(nn(n))); }
    /** Số bài đã dịch của chương n theo index (0 = chưa có / chưa biết) */
    public int available(String lang, int n) { Map<String, Object> e = entry(lang, n); return e == null ? 0 : Json.num(e.get("n"), 0); }
    /** Các chương có bản dịch của ngôn ngữ (theo index) */
    public int availableChapters(String lang) {
        Map<String, Object> l = langMap(lang); return l == null ? 0 : l.size();
    }

    /** Bản dịch chương n đã có trong cache (đúng SHA của index nếu index có) – không dùng mạng. null nếu chưa có. */
    public List<Object> cached(String lang, int n) {
        String key = lang + "/" + n;
        synchronized (mem) { List<Object> a = mem.get(key); if (a != null) return a; }
        byte[] b = readFile(packFile(lang, n)); if (b == null) return null;
        Map<String, Object> e = entry(lang, n);
        if (e != null && !Json.str(e.get("sha"), "").equalsIgnoreCase(sha256(b))) return null;   // gói mới hơn trên GitHub → tải lại
        List<Object> a = parse(b); if (a == null) return null;
        synchronized (mem) { mem.put(key, a); }
        return a;
    }
    /** Luồng nền: bảo đảm có bản dịch chương n (tải + kiểm SHA-256 + lưu cache). */
    public List<Object> fetch(String lang, int n) {
        List<Object> a = cached(lang, n); if (a != null) return a;
        if (!hasIndex()) refreshIndex(true);
        Map<String, Object> e = entry(lang, n); if (e == null) { lastError = "no pack " + lang + "/" + nn(n); return null; }
        byte[] b = http.get(base + safe(lang) + "/" + nn(n) + ".json", 20000);
        if (b == null) { lastError = "download failed " + lang + "/" + nn(n); return null; }
        if (!Json.str(e.get("sha"), "").equalsIgnoreCase(sha256(b))) {
            // index trong cache có thể cũ → làm mới 1 lần rồi kiểm lại
            if (refreshIndex(true)) { e = entry(lang, n); }
            if (e == null || !Json.str(e.get("sha"), "").equalsIgnoreCase(sha256(b))) { lastError = "sha256 mismatch " + lang + "/" + nn(n); return null; }
        }
        a = parse(b); if (a == null) { lastError = "pack invalid " + lang + "/" + nn(n); return null; }
        writeFile(packFile(lang, n), b);
        synchronized (mem) { mem.put(lang + "/" + n, a); }
        return a;
    }
    /** Bài i của chương n: [tiêu đề, nội dung] nếu đã dịch và có trong cache, ngược lại null */
    public String[] article(String lang, int n, int i) {
        List<Object> a = cached(lang, n); if (a == null || i < 0 || i >= a.size()) return null;
        List<Object> x = Json.arr(a.get(i)); if (x == null || x.size() < 2) return null;
        return new String[]{Json.str(x.get(0), ""), Json.str(x.get(1), "")};
    }

    /** Dung lượng cache (byte) */
    public long cacheBytes() { return size(dir); }
    /** Xóa mọi bản dịch đã tải (giữ index) */
    public void clear() {
        synchronized (mem) { mem.clear(); }
        File[] l = dir.listFiles(); if (l != null) for (File f : l) if (f.isDirectory()) { File[] k = f.listFiles(); if (k != null) for (File x : k) x.delete(); f.delete(); }
    }

    // ---------------- tiện ích ----------------
    static List<Object> parse(byte[] b) { try { return Json.arr(Json.parse(new String(b, "UTF-8"))); } catch (Exception e) { return null; } }
    public static String sha256(byte[] b) {
        try { byte[] d = MessageDigest.getInstance("SHA-256").digest(b); StringBuilder s = new StringBuilder(); for (byte x : d) s.append(String.format("%02x", x & 0xff)); return s.toString(); }
        catch (Exception e) { return ""; }
    }
    static byte[] readFile(File f) {
        if (f == null || !f.isFile()) return null;
        try { FileInputStream in = new FileInputStream(f); ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] buf = new byte[65536]; int n; while ((n = in.read(buf)) > 0) bo.write(buf, 0, n); in.close(); return bo.toByteArray(); }
        catch (Exception e) { return null; }
    }
    static void writeFile(File f, byte[] b) {
        try { f.getParentFile().mkdirs(); File tmp = new File(f.getPath() + ".tmp"); FileOutputStream o = new FileOutputStream(tmp); o.write(b); o.close(); f.delete(); tmp.renameTo(f); } catch (Exception ignored) { }
    }
    static long size(File f) { if (f == null) return 0; if (f.isFile()) return f.length(); long s = 0; File[] l = f.listFiles(); if (l != null) for (File x : l) s += size(x); return s; }
}
