import os
import sys
import zipfile
import urllib.request
import subprocess

def install_requirements():
    print("Installing yt-dlp python dependency...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "yt-dlp"])
        print("yt-dlp installed successfully.")
    except Exception as e:
        print(f"Error installing yt-dlp: {e}")
        sys.exit(1)

def download_ffmpeg():
    bin_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "bin"))
    ffmpeg_exe = os.path.join(bin_dir, "ffmpeg.exe")
    ffprobe_exe = os.path.join(bin_dir, "ffprobe.exe")

    if os.path.exists(ffmpeg_exe) and os.path.exists(ffprobe_exe):
        print("FFmpeg and FFprobe already present in bin/ directory.")
        return

    os.makedirs(bin_dir, exist_ok=True)
    zip_path = os.path.join(bin_dir, "ffmpeg.zip")

    url = "https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip"
    print(f"Downloading FFmpeg from {url}...")
    print("This might take a minute, please wait...")

    try:
        # Define user-agent to avoid blocking
        req = urllib.request.Request(
            url, 
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
        )
        with urllib.request.urlopen(req) as response, open(zip_path, 'wb') as out_file:
            # Report progress
            total_size = int(response.info().get('Content-Length', 0))
            downloaded = 0
            block_size = 1024 * 1024  # 1MB
            
            while True:
                buffer = response.read(block_size)
                if not buffer:
                    break
                downloaded += len(buffer)
                out_file.write(buffer)
                if total_size:
                    percent = int(downloaded * 100 / total_size)
                    print(f"Progress: {percent}% ({downloaded / (1024*1024):.1f}MB / {total_size / (1024*1024):.1f}MB)", end="\r")
            print("\nDownload complete.")
    except Exception as e:
        print(f"\nError downloading FFmpeg: {e}")
        sys.exit(1)

    print("Extracting FFmpeg binaries...")
    try:
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            # Search for ffmpeg.exe and ffprobe.exe in the zip
            extracted_ffmpeg = False
            extracted_ffprobe = False
            
            for file_info in zip_ref.infolist():
                filename = file_info.filename
                if filename.endswith("ffmpeg.exe"):
                    # Extract as bin/ffmpeg.exe
                    with zip_ref.open(file_info) as source, open(ffmpeg_exe, 'wb') as target:
                        target.write(source.read())
                    extracted_ffmpeg = True
                    print("Extracted ffmpeg.exe")
                elif filename.endswith("ffprobe.exe"):
                    # Extract as bin/ffprobe.exe
                    with zip_ref.open(file_info) as source, open(ffprobe_exe, 'wb') as target:
                        target.write(source.read())
                    extracted_ffprobe = True
                    print("Extracted ffprobe.exe")
            
            if not (extracted_ffmpeg and extracted_ffprobe):
                print("Warning: Failed to extract both ffmpeg.exe and ffprobe.exe from the zip archive.")
    except Exception as e:
        print(f"Error extracting zip: {e}")
        sys.exit(1)
    finally:
        # Clean up zip
        if os.path.exists(zip_path):
            os.remove(zip_path)
            print("Cleaned up temporary zip file.")

    # Verify installation
    print("Verifying FFmpeg version...")
    try:
        res = subprocess.run([ffmpeg_exe, "-version"], capture_output=True, text=True)
        first_line = res.stdout.split("\n")[0]
        print(f"FFmpeg successfully configured: {first_line}")
    except Exception as e:
        print(f"Warning: Could not verify FFmpeg: {e}")

def create_downloads_dir():
    downloads_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "downloads"))
    os.makedirs(downloads_dir, exist_ok=True)
    print(f"Downloads temp directory configured at: {downloads_dir}")

if __name__ == "__main__":
    print("=== StreamSave Backend Setup ===")
    install_requirements()
    download_ffmpeg()
    create_downloads_dir()
    print("=== Setup Completed Successfully ===")
