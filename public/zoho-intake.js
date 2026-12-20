// Public WebToLead embed values from Zoho's generated form. Never put OAuth credentials here.
(() => {
  const embed = {
    "xnQsjsdp": "5ca7e6b75e363ab7e33bfc03f3531d979a1102dfa22badb448c8768d5e2a6921",
    "zc_gad": "",
    "xmIwtLD": "1b10655dd339128277ad96b6f5bb9ff9390d10b1eb895fe737cc03df7d9d795e14156688765efe467e321a0d2e8f94e5",
    "actionType": "TGVhZHM=",
    "returnURL": "null",
    "aG9uZXlwb3Q": ""
  }
  const languages = { en: 'English', ru: 'Russian', uk: 'Ukrainian', es: 'Spanish' }
  const services = {
    'total-loss-offer-review': 'Total Loss Appraisal',
    'total-loss': 'Total Loss Appraisal',
    acv: 'Total Loss Appraisal',
    'appraisal-clause': 'Total Loss Appraisal',
    'collision-estimates': 'Estimate Only',
    'truck-estimates': 'Estimate Only',
    'insurance-supplements': 'Insurance Claim',
    'property-damage-claims': 'Insurance Claim',
    'diminished-value': 'Diminished Value',
    'collision-repair': 'Collision Repair',
    'accident-towing': 'Towing'
  }

  // Only called after EmailJS accepts a submission. Never forward attachments or CAPTCHA.
  window.ceWebsiteLead = ({ name, email, phone, message, language, service = '' }) => {
    try {
      if (!['https://collisionexperts.us', 'https://www.collisionexperts.us'].includes(location.origin)) return
      const query = new URLSearchParams(location.search)
      const notes = ['Website: ' + location.pathname]
      if (service) notes.push('Requested service: ' + service)
      for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'from']) {
        const value = query.get(key)
        if (value) notes.push(key + ': ' + value.replace(/[\r\n]/g, ' ').slice(0, 150))
      }
      const fullName = String(name || '').trim()
      if (!fullName) return
      if (fullName.length > 80) notes.push('Full name: ' + fullName)
      if (email && email.length > 100) notes.push('Email: ' + email)
      if (phone && phone.length > 30) notes.push('Phone: ' + phone)
      notes.push('', message || '')
      const fields = {
        ...embed,
        'Last Name': fullName.slice(0, 80),
        Email: email && email.length <= 100 ? email : '',
        Phone: phone && phone.length <= 30 ? phone : '',
        Description: notes.join('\n').slice(0, 32000),
        LEADCF3: languages[language.split('-')[0]] || 'Other',
        LEADCF4: Object.hasOwn(services, service) ? services[service] : 'Other',
        LEADCF5: 'New Lead'
      }
      // Zoho's form endpoint is cross-origin. Delivery cannot be confirmed from the browser.
      void fetch('https://crm.zoho.com/crm/WebToLeadForm', {
        method: 'POST', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'origin',
        body: new URLSearchParams(fields), keepalive: true
      }).catch(() => console.warn('Zoho intake unavailable. Check the EmailJS inbox.'))
    } catch {
      console.warn('Zoho intake skipped. Check the EmailJS inbox.')
    }
  }
})()
