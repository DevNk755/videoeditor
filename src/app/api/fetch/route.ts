import { NextRequest, NextResponse } from "next/server";
import { spawn } from "child_process";
import path from "path";

// Function to safely execute python downloader script
async function runDownloaderScript(args: string[]): Promise<any> {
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
          // Try to parse if Python printed JSON error to stdout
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
    const { url } = body;

    if (!url || typeof url !== "string" || !url.trim()) {
      return NextResponse.json(
        { status: "error", message: "Video URL is required" },
        { status: 400 }
      );
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch (_) {
      return NextResponse.json(
        { status: "error", message: "Invalid URL format" },
        { status: 400 }
      );
    }

    const metadata = await runDownloaderScript(["--info", url]);
    
    if (metadata.status === "error") {
      return NextResponse.json(
        { status: "error", message: metadata.message || "Failed to fetch video metadata" },
        { status: 400 }
      );
    }

    return NextResponse.json(metadata);
  } catch (error: any) {
    console.error("Fetch API error:", error);
    return NextResponse.json(
      { status: "error", message: error.message || "An unexpected error occurred while fetching metadata" },
      { status: 500 }
    );
  }
}
