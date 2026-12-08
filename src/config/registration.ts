// Phase 5 registration configuration. Add official values only after organiser approval.
// Keep Google Form URLs empty until the real destination is supplied.
export type EventRegistrationConfig = {
  formUrl: string
  available: boolean
  closingDate: string | null
  paymentInstructions: string | null
}

const pending: EventRegistrationConfig = {
  formUrl: '',
  available: false,
  closingDate: null,
  paymentInstructions: null
}

export const registrationConfig: Record<string, EventRegistrationConfig> = {
  'paper-presentation': { ...pending },
  'project-presentation': { ...pending },
  'ui-ux': { ...pending },
  'tech-riddle': { ...pending },
  'treasure-hunt': { ...pending },
  'bgm-puzzle': { ...pending },
  'fables-to-facts': { ...pending }
}

export function isRegistrationOpen(slug: string): boolean {
  const item = registrationConfig[slug]
  return Boolean(item?.available && item.formUrl.trim())
}
