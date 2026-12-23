/* A link grants a limited, expiring form session. It contains no member dataset. */
window.VsiSecure = (() => {
  const token = new URLSearchParams(location.hash.slice(1)).get('t') || '';
  const endpoint = 'https://sverigeisrael.se/wp-json/vsi/v1/forms/';
  let submissionId = null;
  const newSubmissionId = () => [...crypto.getRandomValues(new Uint8Array(16))].map(value => value.toString(16).padStart(2, '0')).join('');
  let state = Object.freeze({ status: 'idle' });
  const setState = next => { state = Object.freeze(next); window.dispatchEvent(new Event('vsi-form-status')); };
  const post = async (route, data) => {
    const response = await fetch(endpoint + route, { method: 'POST', credentials: 'omit',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), cache: 'no-store', referrerPolicy: 'no-referrer' });
    const value = await response.json();
    if (!response.ok) throw new Error(value.message || 'Formuläret kunde inte behandlas.');
    return value;
  };
  return {
    getState() { return state; },
    async load(type) {
      setState({ status: 'loading', type });
      try {
        if (!/^[a-f0-9]{64}$/.test(token)) {
          const error = new Error('Öppna den fullständiga, personliga länken i mejlet från VSI:s administration.');
          error.missingLink = true;
          throw error;
        }
        history.replaceState(null, '', location.pathname);
        const result = await post('data', { token });
        if (result.type !== type) throw new Error('Länken gäller ett annat formulär.');
        setState({ status: 'ready', type });
        return result.data;
      } catch (error) {
        setState({ status: 'unavailable', type, reason: error.missingLink ? 'missing-link' : 'load-error', message: error.message });
        throw error;
      }
    },
    async submit(data) {
      if (!submissionId) submissionId = newSubmissionId();
      const result = await post('submit', { token, submission_id: submissionId, data });
      submissionId = null;
      return result;
    },
    // Öppen intresseanmälan till kongressen – ingen personlig länk behövs.
    async intresseInfo() {
      const response = await fetch(endpoint + 'intresse-info', { credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
      // Hemsidan har inte formulärtillägget 1.3.0 ännu: visas som stängd i stället för WordPress engelska felmeddelande.
      if (response.status === 404) return { oppen: false };
      const value = await response.json();
      if (!response.ok) throw new Error(value.message || 'Intresseanmälan kunde inte hämtas.');
      return value;
    },
    async intresse(data) {
      if (!submissionId) submissionId = newSubmissionId();
      const result = await post('intresse', { submission_id: submissionId, data });
      submissionId = null;
      return result;
    },
  };
})();
