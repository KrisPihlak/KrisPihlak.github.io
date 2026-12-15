export interface Inquiry {
  name: string
  email: string
  message: string
  website: string
}

export type InquiryResult = 'sent' | 'invalid' | 'limited' | 'unavailable'
export const inquiryEndpoint = 'https://snowbonanza.krismas.dev/api/contact'

export async function sendInquiry(inquiry: Inquiry): Promise<InquiryResult> {
  try {
    const response = await fetch(inquiryEndpoint, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
      signal: AbortSignal.timeout(15_000),
    })
    if (response.status === 429) return 'limited'
    if (response.status === 400 || response.status === 413) return 'invalid'
    if (!response.ok) return 'unavailable'
    const body = (await response.json()) as { ok?: unknown }
    return body?.ok === true ? 'sent' : 'unavailable'
  } catch {
    return 'unavailable'
  }
}
