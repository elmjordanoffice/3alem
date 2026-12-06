import QRCode from "qrcode";

/**
 * A QR code as an SVG string, drawn on the server: dark modules on a
 * transparent ground (put it on a light tile; scanners need dark on light).
 * No image request and no third-party script, so the page's security policy
 * is unchanged.
 */
export async function qrSvg(text: string): Promise<string> {
  return QRCode.toString(text, { type: "svg", errorCorrectionLevel: "M", margin: 0, color: { dark: "#1c1b22", light: "#0000" } });
}
