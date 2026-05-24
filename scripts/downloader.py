import os
import sys
import json
import argparse
import yt_dlp

# Set UTF-8 encoding for stdout/stderr to prevent encoding crashes on Windows
sys.stdout.reconfigure(encoding='utf-8')
sys.stderr.reconfigure(encoding='utf-8')

def get_ffmpeg_path():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    ffmpeg_exe = os.path.abspath(os.path.join(script_dir, "..", "bin", "ffmpeg.exe"))
    if os.path.exists(ffmpeg_exe):
        return ffmpeg_exe
    return None

def detect_platform(url, extractor_name):
    url_lower = url.lower()
    extractor_name = extractor_name.lower() if extractor_name else ""
    
    if "youtube" in url_lower or "youtu.be" in url_lower or "youtube" in extractor_name:
        return "youtube"
    elif "instagram" in url_lower or "instagram" in extractor_name:
        return "instagram"
    elif "tiktok" in url_lower or "tiktok" in extractor_name:
        return "tiktok"
    elif "facebook" in url_lower or "fb.com" in url_lower or "facebook" in extractor_name:
        return "facebook"
    elif "twitter" in url_lower or "x.com" in url_lower or "twitter" in extractor_name:
        return "twitter"
    elif "vimeo" in url_lower or "vimeo" in extractor_name:
        return "vimeo"
    return "generic"

def extract_metadata(url):
    ffmpeg_path = get_ffmpeg_path()
    
    ydl_opts = {
        'skip_download': True,
        'quiet': True,
        'no_warnings': True,
        'extract_flat': False,
        'playlistend': 1,
    }
    if ffmpeg_path:
        ydl_opts['ffmpeg_location'] = ffmpeg_path

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=False)
            
            # Extract basic fields
            title = info.get("title", "Unknown Title")
            duration = info.get("duration")
            thumbnail = info.get("thumbnail")
            extractor = info.get("extractor", "generic")
            
            # Find the best thumbnail if available
            thumbnails = info.get("thumbnails", [])
            if thumbnails:
                # Get the highest quality thumbnail
                sorted_thumbnails = sorted(thumbnails, key=lambda x: (x.get("width") or 0) * (x.get("height") or 0), reverse=True)
                if sorted_thumbnails:
                    thumbnail = sorted_thumbnails[0].get("url")

            # Determine platform
            platform = detect_platform(url, extractor)
            
            # Determine maximum available height
            max_height = 0
            formats = info.get("formats", [])
            for f in formats:
                height = f.get("height")
                if height and height > max_height:
                    max_height = height
            
            # If no height is found but it's a video, set a default
            if max_height == 0 and not info.get("is_live") and info.get("vcodec") != "none":
                max_height = 720
                
            metadata = {
                "status": "success",
                "title": title,
                "duration": duration,
                "thumbnail": thumbnail,
                "platform": platform,
                "max_height": max_height,
                "original_url": url
            }
            print(json.dumps(metadata, ensure_ascii=False))
            
    except Exception as e:
        error_res = {
            "status": "error",
            "message": str(e)
        }
        print(json.dumps(error_res, ensure_ascii=False))
        sys.exit(1)

def run_download(url, download_type, quality, output_dir, download_id):
    ffmpeg_path = get_ffmpeg_path()
    if not os.path.exists(output_dir):
        os.makedirs(output_dir, exist_ok=True)
        
    ydl_opts = {
        'quiet': True,
        'no_warnings': True,
        'noprogress': True,
        'outtmpl': os.path.join(output_dir, f"{download_id}.%(ext)s"),
    }
    
    if ffmpeg_path:
        ydl_opts['ffmpeg_location'] = ffmpeg_path

    if download_type == "video":
        # quality is height limit e.g. "1080", "720", "480", "360"
        try:
            q_val = int(quality)
        except ValueError:
            q_val = 720
            
        # Select best video stream under or equal to requested height + best audio
        # Merge them into an mp4 container
        ydl_opts['format'] = f"bestvideo[height<={q_val}][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<={q_val}]+bestaudio/best[height<={q_val}]/best"
        ydl_opts['merge_output_format'] = 'mp4'
        expected_ext = "mp4"
        
    elif download_type == "audio":
        # quality is codec: "mp3", "m4a", "aac"
        codec = quality if quality in ["mp3", "m4a", "aac"] else "mp3"
        ydl_opts['format'] = 'bestaudio/best'
        ydl_opts['postprocessors'] = [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': codec,
            'preferredquality': '192',
        }]
        expected_ext = codec
    else:
        print(json.dumps({"status": "error", "message": "Invalid download type"}, ensure_ascii=False))
        sys.exit(1)

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            # We want to extract title to return the actual filename
            info = ydl.extract_info(url, download=True)
            title = info.get("title", "StreamSave_Download")
            
            # Format target filepath
            filename = f"{download_id}.{expected_ext}"
            filepath = os.path.join(output_dir, filename)
            
            # Some platforms or postprocessors might produce a slightly different extension (e.g. webm if no merge)
            # Let's double check what file actually exists matching the download_id
            real_filename = None
            for f in os.listdir(output_dir):
                if f.startswith(download_id):
                    real_filename = f
                    filepath = os.path.join(output_dir, f)
                    break
            
            if real_filename:
                res = {
                    "status": "success",
                    "filename": real_filename,
                    "title": title,
                    "filepath": filepath,
                    "file_id": download_id
                }
                print(json.dumps(res, ensure_ascii=False))
            else:
                print(json.dumps({"status": "error", "message": "Downloaded file not found"}, ensure_ascii=False))
                sys.exit(1)
                
    except Exception as e:
        error_res = {
            "status": "error",
            "message": str(e)
        }
        print(json.dumps(error_res, ensure_ascii=False))
        sys.exit(1)

def main():
    parser = argparse.ArgumentParser(description="StreamSave Backend Downloader")
    parser.add_argument("--info", type=str, help="Extract metadata from video URL")
    parser.add_argument("--download", type=str, help="Download video URL")
    parser.add_argument("--type", type=str, choices=["video", "audio"], default="video", help="Download type: video or audio")
    parser.add_argument("--quality", type=str, default="720", help="Quality (height for video, codec for audio)")
    parser.add_argument("--output_dir", type=str, default="downloads", help="Output directory")
    parser.add_argument("--id", type=str, help="Unique download ID")

    args = parser.parse_args()

    if args.info:
        extract_metadata(args.info)
    elif args.download:
        if not args.id:
            print(json.dumps({"status": "error", "message": "Missing unique download ID (--id)"}, ensure_ascii=False))
            sys.exit(1)
        run_download(args.download, args.type, args.quality, args.output_dir, args.id)
    else:
        parser.print_help()

if __name__ == "__main__":
    main()
