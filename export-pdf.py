import os
import subprocess
import sys

def main():
    html_path = os.path.join(os.path.dirname(__file__), 'presentation-printable.html')
    pdf_path = os.path.join(os.path.dirname(__file__), 'SyReBIM_Pitch_Deck.pdf')

    # Try to find Edge or Chrome executable
    edge_paths = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
    ]

    browser_exe = None
    for path in edge_paths:
        if os.path.exists(path):
            browser_exe = path
            break

    if not browser_exe:
        print("Could not find Edge or Chrome browser.")
        print("Please manually open presentation-printable.html in a browser and use Ctrl+P to save as PDF")
        return

    # Open the HTML file in the browser
    print(f"Opening {html_path} in browser...")
    print("Please use Ctrl+P to save as PDF to:", pdf_path)
    subprocess.Popen([browser_exe, html_path])

if __name__ == "__main__":
    main()
