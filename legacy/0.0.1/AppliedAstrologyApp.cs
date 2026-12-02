using System;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using Microsoft.Win32;

namespace AppliedAstrology {
    public class Program : Form {
        private WebBrowser browser;

        [STAThread]
        public static void Main(string[] args) {
            // Set IE/WebBrowser emulation mode to IE11 / Edge mode (11001) in Registry for current user
            try {
                string appName = Path.GetFileName(Application.ExecutablePath);
                using (var key = Registry.CurrentUser.CreateSubKey(@"Software\Microsoft\Internet Explorer\Main\FeatureControl\FEATURE_BROWSER_EMULATION")) {
                    if (key != null) {
                        key.SetValue(appName, 11001, RegistryValueKind.DWord);
                    }
                }
            } catch { }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new Program());
        }

        public Program() {
            this.Text = "Applied Astrology - Tử Vi Ứng Dụng v0.0.1";
            this.Size = new Size(1280, 850);
            this.StartPosition = FormStartPosition.CenterScreen;
            this.BackColor = Color.FromArgb(10, 5, 24);

            string iconPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "assets", "app_icon.ico");
            if (File.Exists(iconPath)) {
                try { this.Icon = new Icon(iconPath); } catch { }
            }

            browser = new WebBrowser();
            browser.Dock = DockStyle.Fill;
            browser.ScriptErrorsSuppressed = true;
            browser.IsWebBrowserContextMenuEnabled = true;

            string htmlPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "index.html");
            if (File.Exists(htmlPath)) {
                browser.Navigate(htmlPath);
            } else {
                browser.DocumentText = "<html><body style='background:#0a0518;color:#fff;'><h2>Applied Astrology v0.0.1</h2><p>index.html not found.</p></body></html>";
            }

            this.Controls.Add(browser);

            this.KeyDown += (s, e) => {
                if (e.KeyCode == Keys.F11) {
                    if (this.FormBorderStyle == FormBorderStyle.None) {
                        this.FormBorderStyle = FormBorderStyle.Sizable;
                        this.WindowState = FormWindowState.Normal;
                    } else {
                        this.FormBorderStyle = FormBorderStyle.None;
                        this.WindowState = FormWindowState.Maximized;
                    }
                } else if (e.KeyCode == Keys.F5) {
                    browser.Refresh();
                }
            };
            this.KeyPreview = true;
        }
    }
}

