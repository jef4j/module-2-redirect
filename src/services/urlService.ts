import { URLRepository } from "../repositories/urlRepository"

export interface URLRecord {
  code: string
  longUrl: string
  createdAt: string
  totalClicks: number
  lastClickAt?: string
}

export class URLService {
  private repository: URLRepository

  constructor() {
    this.repository = new URLRepository()
  }

  async findByCode(code: string): Promise<URLRecord | null> {
    return await this.repository.findByCode(code)
  }
}
