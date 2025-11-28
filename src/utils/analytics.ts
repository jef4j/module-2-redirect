import type { APIGatewayProxyEvent } from "aws-lambda"
import type { AnalyticsData } from "../services/analyticsService"

export function extractAnalyticsData(event: APIGatewayProxyEvent): AnalyticsData {
  const headers = event.headers || {}
  const userAgent = headers["User-Agent"] || headers["user-agent"] || "Unknown"
  const referrer = headers["Referer"] || headers["referer"] || "Direct"

  // Extract IP address (considering CloudFront/ALB)
  const ipAddress =
    headers["X-Forwarded-For"]?.split(",")[0] ||
    headers["x-forwarded-for"]?.split(",")[0] ||
    event.requestContext?.identity?.sourceIp ||
    "Unknown"

  // Detect device type from user agent
  const device = detectDevice(userAgent)

  // Get country from CloudFront header
  const country = headers["CloudFront-Viewer-Country"] || headers["cloudfront-viewer-country"] || "Unknown"

  return {
    timestamp: new Date().toISOString(),
    country,
    device,
    referrer,
    userAgent,
    ipAddress,
  }
}

function detectDevice(userAgent: string): string {
  const ua = userAgent.toLowerCase()

  if (ua.includes("mobile") || ua.includes("android")) {
    return "Mobile"
  }

  if (ua.includes("tablet") || ua.includes("ipad")) {
    return "Tablet"
  }

  return "Desktop"
}
