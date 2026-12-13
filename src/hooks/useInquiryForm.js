import { useRef, useState } from 'react';
import { submitContactInquiry } from '../services/contactService';

/**
 * Shared inquiry form hook with spam-timing protection and real server delivery state.
 * @param {object} initialValues
 */
export function useInquiryForm(initialValues) {
  const [form, setForm] = useState(initialValues);
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const loadedAtRef = useRef(Date.now());

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ state: 'submitting', message: '' });

    try {
      const result = await submitContactInquiry({
        ...form,
        formLoadedAt: loadedAtRef.current,
      });

      setStatus({
        state: 'success',
        message: result.message || 'Your message has been delivered.',
      });
      setForm(initialValues);
      loadedAtRef.current = Date.now();
    } catch (error) {
      setStatus({
        state: 'error',
        message: error.message || 'Unable to submit your inquiry.',
      });
    }
  }

  return { form, status, handleChange, handleSubmit };
}
