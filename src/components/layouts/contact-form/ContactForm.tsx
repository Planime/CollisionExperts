import { useTranslation } from '@hooks/useTranslation'
// import DragDropUploader from '@components/DragDropUploader'  // KEEP COMMENTED FOR LATER
import Container from '@components/container/Container'
import Heading from '@components/heading/Heading'
import { Button } from '@components/ui/button/Button'
import Field from '@components/ui/field/Field'
import { EMAIL_REGEX } from '@constants/regex'
import emailjs from '@emailjs/browser'
import { zodResolver } from '@hookform/resolvers/zod'
import { useBreakpoint } from '@hooks/useBreakpoint'
import { useMutation } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { type SubmitHandler, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { ImSpinner } from 'react-icons/im'

import type { ContactFormValuesProps } from './contact-form.types'
import {
	type ContactFormValues,
	contactFormSchema,
	formatContactPhone
} from './contact-form.validation'

// ======================================
// ENV
// ======================================
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

// ======================================
// Convert File → Base64 (KEEP FOR LATER)
// Commented to avoid build errors
// ======================================
// const toBase64 = (file: File) =>
// 	new Promise<string>((resolve, reject) => {
// 		const reader = new FileReader()
// 		reader.readAsDataURL(file)
// 		reader.onload = () => resolve(reader.result as string)
// 		reader.onerror = error => reject(error)
// 	})

const ContactForm = () => {
 const { t, lang } = useTranslation()
	const recaptchaRef = useRef<ReCAPTCHA>(null)
	const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null)
	const { isMobile } = useBreakpoint()

	const {
		register,
		handleSubmit,
		formState: { errors, isValid },
		reset
		// setValue   // <-- KEEP COMMENTED, attachments disabled
	} = useForm<ContactFormValuesProps>({
		mode: 'onChange',
		resolver: zodResolver(contactFormSchema)
	})

	// =====================================================
	// EmailJS SEND LOGIC (ATTACHMENTS DISABLED FOR FREE PLAN)
	// =====================================================
	const mutation = useMutation({
		mutationFn: async (data: ContactFormValues) => {
			if (!data.privacyPolicy) throw new Error('Please acknowledge the Privacy Policy and agree to the Terms & Conditions')
			if (!recaptchaValue) throw new Error('Please complete the reCAPTCHA')
			if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) throw new Error('EmailJS configuration missing')

			// =============================
			// ATTACHMENTS LOGIC (DISABLED)
			// =============================
			// const files = (data.attachment ?? []) as File[]
			// const base64Files = await Promise.all(files.map(f => toBase64(f)))
			// const attachments = base64Files.map((b64, i) => ({
			// 	 name: files[i].name,
			// 	 data: b64.split(',')[1]
			// }))

			// SEND EMAIL WITHOUT ATTACHMENTS
			const response = await emailjs.send(
				EMAILJS_SERVICE_ID,
				EMAILJS_TEMPLATE_ID,
				{
					from_name: data.name,
					from_email: data.email,
					phone: data.phone,
					message: (lang==='es'?'Website language: es-US\n':'') + data.message + '\n\nWebsite terms accepted; privacy policy acknowledged. Revision: 2026-12-13. Client timestamp: ' + new Date().toISOString(),
					'g-recaptcha-response': recaptchaValue
					// attachments: JSON.stringify(attachments) // <— ENABLE WHEN PAID PLAN
				},
				EMAILJS_PUBLIC_KEY
			)

			const intake = window as Window & {
				ceWebsiteLead?: (lead: { name: string; email?: string; phone?: string; message?: string; language: string }) => void
			}
			intake.ceWebsiteLead?.({
				name: data.name, email: data.email, phone: data.phone ?? '', message: data.message, language: lang
			})
			return response
		},

		onSuccess: () => {
 const analytics = window as Window & { dataLayer?: Record<string, unknown>[] }
 ;(analytics.dataLayer ??= []).push({ event: 'generate_lead', lead_method: 'contact_form', language:lang==='es'?'es-US':lang })
			toast.success(t('Message sent successfully!'))

			reset(
				{
					name: '',
					email: '',
					phone: '',
					message: '',
					attachment: '',
					privacyPolicy: false,
					honeypot: ''
				},
				{ keepIsValid: false }
			)

			recaptchaRef.current?.reset()
			setRecaptchaValue(null)
			mutation.reset()
		},

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		onError: (error: any) => {
			console.error('Contact form delivery failed', { status: error?.status, text: error?.text, message: error?.message })
			toast.error(t(error.message === 'Please complete the reCAPTCHA' ? error.message : 'Failed to send message'))
			recaptchaRef.current?.reset()
			setRecaptchaValue(null)
			mutation.reset()
		}
	})

	const phone = register('phone')

	const onSubmit: SubmitHandler<ContactFormValues> = data => {
		if (data.honeypot) return
		mutation.mutate(data)
	}

	return (
		<section className="my-20 md:my-24 lg:my-28">
			<Container>
				<Heading className="mb-10 text-center">{t("Contact Us")}</Heading>

				<form
					onSubmit={handleSubmit(onSubmit)}
					className="flex flex-col gap-4 rounded-2xl bg-[#F0F1F3] p-8 md:rounded-3xl md:p-11 lg:p-14"
				>
					{/* Honeypot */}
					<input type="text" className="hidden" {...register('honeypot')} />

					{/* Inputs */}
					<div className="grid gap-4 md:grid-cols-3">
						<Field
							placeholder={t("John")}
							label={t("Your name")}
							error={errors.name?.message ? t(errors.name?.message) : undefined}
							registration={register('name')}
						/>

						<Field
							label={t("Your Phone")}
							type="tel"
							placeholder="+1 (___) ___-____"
							error={errors.phone?.message ? t(errors.phone?.message) : undefined}
							autoComplete="tel"
							aria-label={t("Your Phone")}
							aria-invalid={!!errors.phone}
							registration={phone}
							onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
								const input = event.currentTarget
								const raw = input.value
								const caret = input.selectionStart ?? raw.length
								const formatted = formatContactPhone(raw)
								if (formatted !== raw) {
									input.value = formatted
									// Preserve the position when editing inside the number.
									if (caret < raw.length) {
										const position = Math.max(0, caret + formatted.length - raw.length)
										input.setSelectionRange(position, position)
									}
								}
								void phone.onChange(event)
							}}
						/>

						<Field
							placeholder="example@gmail.com"
							label={t("Your Email")}
							type="email"
							error={errors.email?.message ? t(errors.email?.message) : undefined}
							registration={register('email', {
								required: 'Email is required',
								pattern: {
									value: EMAIL_REGEX,
									message: 'Invalid email address'
								}
							})}
						/>
					</div>

					{/* Description */}
					<Field
						isTextarea
						placeholder={t("You can add some description here...")}
						label={t("Description")}
						error={errors.message?.message ? t(errors.message?.message) : undefined}
						registration={register('message')}
					/>

					{/* =================================================== */}
					{/* ATTACHMENTS BLOCK (DISABLED — FREE PLAN LIMITATION) */}
					{/* =================================================== */}
					{/*
					<div className="grid gap-4 md:grid-cols-2">
						<label htmlFor="attachment">
							<span className="text-sm font-medium">Attachments</span>
							<DragDropUploader
								onFilesChange={files =>
									setValue('attachment', files as any, {
										shouldValidate: true
									})
								}
							/>
						</label>
					</div>
					*/}

					{/* Privacy + reCAPTCHA */}
					<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
						<div className="relative">
							<div className="flex items-center gap-2">
								<input
									type="checkbox"
									id="privacyPolicy"
									className="h-4 w-4"
									{...register('privacyPolicy', {
										required: 'You must agree to the Privacy Policy'
									})}
								/>
								<label htmlFor="privacyPolicy" className="text-sm">
									{lang === 'ru' ? 'Я ознакомился с' : lang === 'uk' ? 'Я ознайомився з' : t('I acknowledge the')}{' '}
									<a
										href={lang !== 'en' ? '/' + lang + '/privacy/' : '/privacy/'}
										className="underline"
										target="_blank"
										rel="noopener noreferrer"
									>
										{t('Privacy Policy')}
									</a>{' '}{lang === 'ru' ? 'и принимаю' : lang === 'uk' ? 'і приймаю' : t('and agree to the')}{' '}<a href={lang !== 'en' ? '/' + lang + '/terms/' : '/terms/'} className="underline" target="_blank" rel="noopener noreferrer">{lang === 'uk' ? 'умови використання' : t('Terms & Conditions')}</a>
								</label>
							</div>
						</div>

						<div className="relative">
							<ReCAPTCHA
								ref={recaptchaRef}
								size={isMobile ? 'compact' : 'normal'}
								sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                                hl={lang==='es'?'es':lang}
								onChange={value => setRecaptchaValue(value)}
								onExpired={() => setRecaptchaValue(null)}
								onErrored={() => setRecaptchaValue(null)}
							/>
						</div>
					</div>

					<Button type="submit" size="md" disabled={!isValid || !recaptchaValue || mutation.isPending}>
						{mutation.isPending ? (
							<ImSpinner width={24} height={24} className="animate-spin" />
						) : (
							t('Send')
						)}
					</Button>
				</form>
			</Container>
		</section>
	)
}

export default ContactForm


