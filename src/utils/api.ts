const API_BASE_URL = 'https://amazonsalebot.onrender.com';

export class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async analyzeYouTube(videoLink: string) {
    return this.request('/youtube', {
      method: 'POST',
      body: JSON.stringify({ videoLink }),
    });
  }

  async searchProducts(query: string) {
    return this.request('/search', {
      method: 'POST',
      body: JSON.stringify({ query }),
    });
  }

  async chatWithAI(userMessage: string, chatHistory?: any[]) {
    return this.request('/chat', {
      method: 'POST',
      body: JSON.stringify({ userMessage, chatHistory }),
    });
  }

  async shortenUrl(url: string) {
    return this.request('/shorten', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  }

  async logData(data: any) {
    return this.request('/log', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async healthCheck() {
    return this.request('/');
  }
}

export const apiClient = new ApiClient();