import { AnalyticsRepository } from "../repositories/analyticsRepository"
import { URLRepository } from "../repositories/urlRepository"

export interface AnalyticsData {
  timestamp: string
  country: string
  device: string
  referrer: string
  userAgent: string
  ipAddress: string
}

export class AnalyticsService {
  private analyticsRepo: AnalyticsRepository
  private urlRepo: URLRepository

  constructor() {
    this.analyticsRepo = new AnalyticsRepository()
    this.urlRepo = new URLRepository()
  }

  async trackClick(code: string, data: AnalyticsData): Promise<void> {
    // Save click event
    await this.analyticsRepo.saveClickEvent(code, data)

    // Update total clicks counter
    await this.urlRepo.incrementClicks(code, data.timestamp)
  }
}
