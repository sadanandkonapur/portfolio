import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const file = await readFile(
    path.join(process.cwd(), "public", "resume.pdf"),
  );

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Sadanand-Konapur-Resume.pdf"',
      "Content-Length": String(file.byteLength),
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
