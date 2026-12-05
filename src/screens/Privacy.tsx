import usePageMeta from '@hooks/usePageMeta'

const Privacy = () => {
	usePageMeta({
		title: 'Privacy Policy | Collision Experts',
		description:
			'Learn how Collision Experts collects, uses and protects the information you submit through our website, including contact forms and uploaded files.',
		path: '/privacy'
	})

	return (
		<div className="mx-auto max-w-5xl px-5 pb-16 pt-24 md:px-10 md:pt-32">
			<nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600"><a href="/" className="underline">Home</a> / Privacy Policy</nav>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-700">Collision Experts LLC</p>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">Privacy Policy</h1>

			<p className="mb-4">
				<b>Collision Experts</b> (“we”, “us”, or “our”) is committed to protecting
				your privacy. This Privacy Policy explains how we collect, use, store, and
				protect information submitted through our website, including our contact
				form and any uploaded files.
			</p>
            <nav aria-label="Policy contents" className="my-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <p className="mb-3 font-semibold">On this page</p>
                <ul className="grid gap-3 text-sm text-blue-700 md:grid-cols-2"><li><a className="underline" href="#information">Information We Collect</a></li><li><a className="underline" href="#use">How We Use Information</a></li><li><a className="underline" href="#sharing">Sharing Information</a></li><li><a className="underline" href="#retention">Data Retention</a></li><li><a className="underline" href="#rights">Your Rights</a></li><li><a className="underline" href="#consent">Consent</a></li></ul>
            </nav>

			<h2 id="information" className="mb-4 mt-10 scroll-mt-28 border-t border-gray-200 pt-6 text-2xl font-semibold">Information We Collect</h2>
			<ul className="list-disc pl-6 mb-4">
				<li>Name</li>
				<li>Email address</li>
				<li>Phone number</li>
				<li>Message contents</li>
				<li>Uploaded files (photos, documents)</li>
				<li>
					Technical data collected by Google reCAPTCHA (IP address, device
					information)
				</li>
			</ul>

			<h2 id="use" className="mb-4 mt-10 scroll-mt-28 border-t border-gray-200 pt-6 text-2xl font-semibold">How We Use Information</h2>
			<ul className="list-disc pl-6 mb-4">
				<li>Responding to your inquiry</li>
				<li>Providing estimates and customer service</li>
				<li>Reviewing uploaded files</li>
				<li>Protecting our website from spam and abuse</li>
			</ul>

			<h2 id="sharing" className="mb-4 mt-10 scroll-mt-28 border-t border-gray-200 pt-6 text-2xl font-semibold">Sharing Information</h2>
			<p className="mb-4">We only share your data with:</p>
			<ul className="list-disc pl-6 mb-4">
				<li>EmailJS (form processing and email delivery)</li>
				<li>Google reCAPTCHA (spam protection)</li>
			</ul>

			<h2 id="retention" className="mb-4 mt-10 scroll-mt-28 border-t border-gray-200 pt-6 text-2xl font-semibold">Data Retention</h2>
			<p className="mb-4">
				We retain your information only as long as needed to respond to your
				request or as required by law.
			</p>

			<h2 id="rights" className="mb-4 mt-10 scroll-mt-28 border-t border-gray-200 pt-6 text-2xl font-semibold">Your Rights</h2>
			<ul className="list-disc pl-6 mb-4">
				<li>Request a copy of your data</li>
				<li>Ask us to delete your data</li>
			</ul>
			<p className="mb-4">
				To exercise these rights contact us at:{' '}
				<a className="break-all font-semibold text-blue-700 underline" href="mailto:collisionexperts.claims@gmail.com">collisionexperts.claims@gmail.com</a>
			</p>

			<h2 id="consent" className="mb-4 mt-10 scroll-mt-28 border-t border-gray-200 pt-6 text-2xl font-semibold">Consent</h2>
			<p className="mb-4">
				By submitting your information through our website, you consent to the
				collection and use of your data as described in this policy.
			</p>

			<p className="mt-10 text-sm text-gray-500">
				This site is protected by reCAPTCHA and the Google{' '}
				<a
					className="underline"
					target="_blank" rel="noopener noreferrer"
					href="https://policies.google.com/privacy"
				>
					Privacy Policy
				</a>{' '}
				and{' '}
				<a
					className="underline"
					target="_blank" rel="noopener noreferrer"
					href="https://policies.google.com/terms"
				>
					Terms of Service
				</a>{' '}
				apply.
			</p>
		</div>
	)
}

export default Privacy
