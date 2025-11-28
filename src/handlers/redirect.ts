import type { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda"
import { URLService } from "../services/urlService"
import { AnalyticsService } from "../services/analyticsService"
import { extractAnalyticsData } from "../utils/analytics"

export const redirectHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    // Extract short code from path
    const code = event.pathParameters?.code

    if (!code) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "text/html" },
        body: "<h1>400 - Bad Request</h1><p>No URL code provided.</p>",
      }
    }

    // Find URL by code
    const urlService = new URLService()
    const urlRecord = await urlService.findByCode(code)

    if (!urlRecord) {
      return {
        statusCode: 404,
        headers: { "Content-Type": "text/html" },
        body: "<h1>404 - Not Found</h1><p>The short URL you are looking for does not exist.</p>",
      }
    }

    // Extract analytics data from request
    const analyticsData = extractAnalyticsData(event)

    // Track analytics asynchronously (don't wait for it)
    const analyticsService = new AnalyticsService()
    analyticsService.trackClick(code, analyticsData).catch((error) => {
      console.error(" Failed to track analytics:", error)
    })

    // Redirect to long URL
    return {
      statusCode: 302,
      headers: {
        Location: urlRecord.longUrl,
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
      body: "",
    }
  } catch (error) {
    console.error(" Error in redirectHandler:", error)
    return {
      statusCode: 500,
      headers: { "Content-Type": "text/html" },
      body: "<h1>500 - Internal Server Error</h1><p>Failed to process redirect.</p>",
    }
  }
}
