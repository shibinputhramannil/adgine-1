import { useQuery } from '@tanstack/react-query'
import { academy } from '../content/academy'
import { modules as fallbackModules, type CourseModule } from '../content/modules'

const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/$/, '')

export const apiBaseUrl = API_URL

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}/api/${path}`, {
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`API request failed (${response.status})`)
  return response.json() as Promise<T>
}

export interface FAQ {
  question: string
  answer: string
}

export interface Career {
  title: string
  description: string
}

export interface CampaignAd {
  headline: string
  caption: string
  hashtags: string[]
  cta: string
  demo?: boolean
}

export type AdChannel = 'meta' | 'google' | 'reel'

interface ApiModule {
  order: number
  title: string
  slug: string
  summary: string
  topics: string[]
  client_confirmation?: boolean
}

const fallbackFaqs: FAQ[] = academy.faqs.map((item) => ({ ...item }))
const fallbackCareers: Career[] = academy.careers.map((item) => ({ ...item }))
const fallbackTools: string[] = [...academy.tools]

export function useModules() {
  return useQuery<CourseModule[]>({
    queryKey: ['modules'],
    queryFn: async () => {
      const data = await getJson<ApiModule[]>('modules/')
      return data.map((module) => ({
        order: module.order,
        title: module.title,
        slug: module.slug,
        summary: module.summary,
        topics: module.topics,
        clientConfirmation: module.client_confirmation,
      }))
    },
    placeholderData: fallbackModules,
    staleTime: 5 * 60_000,
  })
}

export function useFaqs() {
  return useQuery<FAQ[]>({
    queryKey: ['faqs'],
    queryFn: () => getJson<FAQ[]>('faqs/'),
    placeholderData: fallbackFaqs,
    staleTime: 5 * 60_000,
  })
}

export function useCareers() {
  return useQuery<Career[]>({
    queryKey: ['careers'],
    queryFn: () => getJson<Career[]>('careers/'),
    placeholderData: fallbackCareers,
    staleTime: 5 * 60_000,
  })
}

export function useTools() {
  return useQuery<string[]>({
    queryKey: ['tools'],
    queryFn: () => getJson<string[]>('tools/'),
    placeholderData: fallbackTools,
    staleTime: 5 * 60_000,
  })
}

export async function generateAd(business: string, channel: AdChannel): Promise<CampaignAd> {
  const response = await fetch(`${API_URL}/api/ailab/generate/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ business, channel }),
  })
  if (!response.ok) throw new Error('Could not generate copy')
  return response.json() as Promise<CampaignAd>
}

export class EnquiryError extends Error {
  fields?: Record<string, string[]>

  constructor(message: string, fields?: Record<string, string[]>) {
    super(message)
    this.name = 'EnquiryError'
    this.fields = fields
  }
}

export interface EnquiryPayload {
  name: string
  phone: string
  email?: string
  course_interest: string
  preferred_time: string
  source: string
  website: string
}

const ENQUIRY_TIMEOUT_MS = 20000
const ENQUIRY_OFFLINE_MESSAGE =
  'Our enquiry service is waking up or offline. Please try again in a minute.'

export async function submitEnquiry(payload: EnquiryPayload) {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), ENQUIRY_TIMEOUT_MS)
  let response: Response
  try {
    response = await fetch(`${API_URL}/api/enquiries/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch {
    throw new EnquiryError(ENQUIRY_OFFLINE_MESSAGE)
  } finally {
    window.clearTimeout(timeout)
  }

  const result = (await response.json().catch(() => ({}))) as Record<string, unknown>

  if (!response.ok) {
    if (response.status === 429) {
      throw new EnquiryError('Too many enquiries from this connection. Please try again later.')
    }
    const fields: Record<string, string[]> = {}
    for (const [key, value] of Object.entries(result)) {
      fields[key] = Array.isArray(value) ? value.map(String) : [String(value)]
    }
    const message =
      Object.values(fields).flat().join(' ') ||
      'Something went wrong while sending your enquiry. Please try again.'
    throw new EnquiryError(message, fields)
  }

  return result
}

export const fallbackCareerList = fallbackCareers
