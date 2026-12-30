import { EMAIL_REGEX } from '@constants/regex'
import { z } from 'zod'

// Keep the submitted phone compact even when the browser autofills a formatted number.
const compactPhone = (value: string) => value.replace(/[\s().-]/g, '')

export function formatContactPhone(value: string) {
	const compact = compactPhone(value)
	if (!compact || value === '+1 (') return ''
	if (!/^(?:\+1\d*|\d+)$/.test(compact)) return value
	const digits = compact.replace(/^\+?1/, '')
	if (!digits) return '+1'
	const area = digits.slice(0, 3)
	const exchange = digits.slice(3, 6)
	const line = digits.slice(6)
	return '+1 (' + area + (exchange ? ') ' + exchange : '') + (line ? '-' + line : '')
}

export const contactFormSchema = z.object({
	name: z.string().nonempty('Name is required'),
	attachment: z.any().optional(),
	email: z
		.string()
		.nonempty('Email is required')
		.regex(EMAIL_REGEX, 'Invalid email address'),

	phone: z
		.string()
		.transform(compactPhone)
		.refine(value => !value || /^(?:\+?1)?\d{10}$|^\+[2-9]\d{9,14}$/.test(value), 'Invalid phone number')
		.optional(),

	message: z.string().nonempty('Field is required'),
	honeypot: z.string().optional(),

	privacyPolicy: z.boolean().refine(val => val === true, {
		message: 'You must agree to the Privacy Policy'
	}),

	captchaToken: z.string().optional()
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
