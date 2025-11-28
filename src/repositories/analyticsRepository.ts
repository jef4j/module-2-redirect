// lambda-modules/module-2-redirect/src/repositories/analyticsRepository.ts

import { DynamoDBClient } from "@aws-sdk/client-dynamodb"
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb"
import type { AnalyticsData } from "../services/analyticsService"

export class AnalyticsRepository {
  private docClient: DynamoDBDocumentClient
  private tableName: string

  constructor() {
    const client = new DynamoDBClient({})
    this.docClient = DynamoDBDocumentClient.from(client)
    this.tableName = process.env.DYNAMODB_TABLE || "url_shortener"
  }

  async saveClickEvent(code: string, data: AnalyticsData): Promise<void> {
    const clickId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    const command = new PutCommand({
      TableName: this.tableName,
      Item: {
        PK: `URL#${code}`,
        SK: `CLICK#${data.timestamp}#${clickId}`,
        clickId,
        timestamp: data.timestamp,
        country: data.country,
        device: data.device,
        referrer: data.referrer,
        userAgent: data.userAgent,
        ipAddress: data.ipAddress,
      },
    })

    try {
      await this.docClient.send(command)
    } catch (error) {
      console.error("[AnalyticsRepository] Error saving click event:", error)
      throw error
    }
  }
}
