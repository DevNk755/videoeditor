import { NextRequest, NextResponse } from "next/server";
import { spawn } from "child_process";
import path from "path";
import crypto from "crypto";

// Function to safely execute python downloader script for downloading
async function runDownloadScript(args: string[]): Promise<any> {
  return new Promise((resolve, reject) => {
    const scriptPath = path.resolve(process.cwd(), "scripts", "downloader.py");
    const pythonProcess = spawn("python", [scriptPath, ...args]);

    let stdoutData = "";
    let stderrData = "";

    pythonProcess.stdout.on("data", (data) => {
      stdoutData += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      stderrData += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code !== 0) {
        try {
          const parsed = JSON.parse(stdoutData.trim());
          if (parsed && parsed.status === "error") {
            resolve(parsed);
            return;
          }
        } catch (_) {}
        reject(new Error(stderrData.trim() || `Python process exited with code ${code}`));
        return;
      }

      try {
        const parsed = JSON.parse(stdoutData.trim());
        resolve(parsed);
      } catch (err) {
        reject(new Error(`Failed to parse output: ${stdoutData.trim()}`));
      }
    });
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, type, quality } = body;

    // Validate request inputs
    if (!url || typeof url !== "string" || !url.trim()) {
      return NextResponse.json(
        { status: "error", message: "Video URL is required" },
        { status: 400 }
      );
    }
    if (!type || !["video", "audio"].includes(type)) {
      return NextResponse.json(
        { status: "error", message: "Download type must be 'video' or 'audio'" },
        { status: 400 }
      );
    }
    if (!quality || typeof quality !== "string") {
      return NextResponse.json(
        { status: "error", message: "Quality selection is required" },
        { status: 400 }
      );
    }

    const downloadId = crypto.randomUUID();
    const outputDir = path.resolve(process.cwd(), "downloads");

    // Spawn download process
    const result = await runDownloadScript([
      "--download", url,
      "--type", type,
      "--quality", quality,
      "--output_dir", outputDir,
      "--id", downloadId
    ]);

    if (result.status === "error") {
      return NextResponse.json(
        { status: "error", message: result.message || "Failed to download media content" },
        { status: 400 }
      );
    }

    // Return the response containing a link to retrieve the file
    const safeFilename = encodeURIComponent(result.title.replace(/[^a-zA-Z0-9.\-_ ]/g, "_"));
    const downloadUrl = `/api/files/${result.file_id}?filename=${safeFilename}`;

    return NextResponse.json({
      status: "success",
      title: result.title,
      filename: result.filename,
      file_id: result.file_id,
      download_url: downloadUrl
    });

  } catch (error: any) {
    console.error("Download API error:", error);
    return NextResponse.json(
      { status: "error", message: error.message || "An unexpected error occurred during processing" },
      { status: 500 }
    );
  }
}
