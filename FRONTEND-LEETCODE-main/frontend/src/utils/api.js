/**
 * Robust fetch utility that handles JSON parsing, empty responses, 
 * and network/server errors with descriptive messages.
 */
export async function fetchApi(url, options = {}) {
  try {
    const res = await fetch(url, options);
    
    // Handle status codes
    if (!res.ok) {
        let errorMsg = `Server error: ${res.status} ${res.statusText}`;
        try {
            const errorJson = await res.json();
            errorMsg = errorJson.error || errorJson.message || errorMsg;
        } catch (_) {
            // If body isn't JSON, try text
            try {
                const errorText = await res.text();
                if (errorText && errorText.length < 200) errorMsg = errorText;
            } catch (__) { /* ignore */ }
        }
        throw new Error(errorMsg);
    }

    // Handle successful responses
    const text = await res.text();
    if (!text) return null;

    try {
        return JSON.parse(text);
    } catch (_) {
        // If it's 200 OK but not JSON, just return the text (or empty obj if preferred)
        return text;
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    console.error(`API Fetch Error [${url}]:`, err);
    throw err;
  }
}
