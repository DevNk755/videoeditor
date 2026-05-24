import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const url = new URL(req.url);
    const customFilename = url.searchParams.get("filename") || "download";

    if (!id || typeof id !== "string") {
      return NextResponse.json(
        { status: "error", message: "File ID is required" },
        { status: 400 }
      );
    }

    const downloadsDir = path.resolve(process.cwd(), "downloads");
    
    // Find the file that matches the ID prefix
    let targetFile: string | null = null;
    let extension = "mp4";

    if (fs.existsSync(downloadsDir)) {
      const files = fs.readdirSync(downloadsDir);
      for (const file of files) {
        if (file.startsWith(id)) {
          targetFile = path.join(downloadsDir, file);
          const parts = file.split(".");
          if (parts.length > 1) {
            extension = parts[parts.length - 1];
          }
          break;
        }
      }
    }

    if (!targetFile || !fs.existsSync(targetFile)) {
      return NextResponse.json(
        { status: "error", message: "File not found or has already expired" },
        { status: 404 }
      );
    }

    // Set appropriate content-type headers
    let contentType = "application/octet-stream";
    if (extension === "mp3") contentType = "audio/mpeg";
    else if (extension === "m4a") contentType = "audio/mp4";
    else if (extension === "aac") contentType = "audio/aac";
    else if (extension === "mp4") contentType = "video/mp4";

    const stat = fs.statSync(targetFile);
    const fileStream = fs.createReadStream(targetFile);

    // Format final downloaded file name
    let finalFilename = customFilename;
    if (!finalFilename.endsWith(`.${extension}`)) {
      finalFilename = `${finalFilename}.${extension}`;
    }

    // Schedule file deletion in 3 minutes to clean up disk space
    const filePathToDelete = targetFile;
    setTimeout(() => {
      try {
        if (fs.existsSync(filePathToDelete)) {
          fs.unlinkSync(filePathToDelete);
          console.log(`Successfully cleaned up downloaded file: ${filePathToDelete}`);
        }
      } catch (err) {
        console.error(`Error deleting file during cleanup: ${err}`);
      }
    }, 1000 * 60 * 3); // 3 minutes delay

    // Return the response as a Node stream mapped to a web ReadableStream
    // @ts-ignore
    const response = new NextResponse(fileStream, {
      headers: {
        "Content-Disposition": `attachment; filename="${encodeURIComponent(finalFilename)}"`,
        "Content-Type": contentType,
        "Content-Length": stat.size.toString(),
      },
    });

    return response;

  } catch (error: any) {
    console.error("Stream File API error:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to download and stream file" },
      { status: 500 }
    );
  }
}
