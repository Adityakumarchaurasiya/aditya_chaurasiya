import { siteProfile } from '../data/profile';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

/**
 * Validates and delivers a contact inquiry directly to Aditya's email inbox
 * without any backend server.
 * - Uses Web3Forms if VITE_WEB3FORMS_ACCESS_KEY is configured.
 * - Otherwise uses FormSubmit AJAX directly to siteProfile.email.
 * Never fakes delivery if the mail endpoint fails or rejects the request.
 * @param {object} payload
 * @returns {Promise<{ ok: boolean, message: string }>}
 */
export async function submitContactInquiry(payload) {
  const fullName = payload?.fullName?.trim();
  const email = payload?.email?.trim();
  const subject = payload?.subject?.trim();
  const message = payload?.message?.trim();
  const enquiryType = payload?.enquiryType?.trim() || 'General';

  if (String(payload?.companyWebsite || '').trim().length > 0) {
    throw new Error('Spam check failed.');
  }
  if (payload?.formLoadedAt && Date.now() - Number(payload.formLoadedAt) < 1500) {
    throw new Error('Please wait a moment before submitting.');
  }

  if (!fullName || fullName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!subject || subject.length < 3) {
    throw new Error('Please provide a clear subject.');
  }
  if (!message || message.length < 10) {
    throw new Error('Please write a message of at least 10 characters.');
  }

  // Option A: Web3Forms (if access key is configured)
  if (WEB3FORMS_KEY) {
    let response;
    try {
      response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: fullName,
          email,
          subject: `[Portfolio · ${enquiryType}] ${subject}`,
          message,
          from_name: 'Aditya Kumar Portfolio',
          replyto: email,
          botcheck: '',
        }),
      });
    } catch {
      throw new Error(
        'Network error while sending your message. Please try again or use Open Mail App.'
      );
    }

    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.success) {
      throw new Error(
        data?.message || 'Unable to deliver your message right now.'
      );
    }

    return {
      ok: true,
      message: `Message delivered directly to ${siteProfile.email}.`,
    };
  }

  // Option B: Zero-config FormSubmit AJAX directly to Aditya's email
  const targetEmail = siteProfile.email;
  let response;
  try {
    response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fullName,
          email,
          _replyto: email,
          _subject: `[Portfolio · ${enquiryType}] ${subject}`,
          enquiryType,
          message,
          _template: 'table',
          _honey: '',
        }),
      }
    );
  } catch {
    throw new Error(
      'Unable to reach the email delivery service. Please check your internet connection or use Open Mail App.'
    );
  }

  const data = await response.json().catch(() => null);
  const succeeded =
    response.ok && (data?.success === true || data?.success === 'true');

  if (!succeeded) {
    throw new Error(
      data?.message ||
        `Email delivery failed (HTTP ${response.status}). Check that ${targetEmail} is valid and activated.`
    );
  }

  return {
    ok: true,
    message: `Message sent directly to ${targetEmail}. (If this is your first submission, check your inbox once to activate FormSubmit.)`,
  };
}
