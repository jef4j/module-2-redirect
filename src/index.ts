import type { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda"
import { redirectHandler } from "./handlers/redirect"
import { corsHeaders } from "./utils/cors"

// Helper para soportar tanto REST API (httpMethod)
// como HTTP API v2 (requestContext.http.method)
const getHttpMethod = (event: any): string | undefined => {
  return event.httpMethod || event.requestContext?.http?.method
}

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  console.log(" Received event:", JSON.stringify(event, null, 2))

  try {
    const method = getHttpMethod(event)

    // CORS preflight
    if (method === "OPTIONS") {
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: "",
      }
    }

    // Solo aceptamos GET
    if (method !== "GET") {
      return {
        statusCode: 405,
        headers: corsHeaders,
        body: JSON.stringify({ error: "Method not allowed" }),
      }
    }

    // Procesar el redirect
    const result = await redirectHandler(event as any)
    return result as any
  } catch (error) {
    console.error(" Unexpected error:", error)
    return {
      statusCode: 500,
      headers: { "Content-Type": "text/html" },
      body: "<h1>500 - Internal Server Error</h1><p>Something went wrong. Please try again later.</p>",
    }
  }
}
