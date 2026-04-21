function processFormSubmission(form) {
  const formData = new FormData(form);
  const data = extractFormData(formData);
  return data;
}

function extractFormData(formData) {
  const data = {};
  for (let [key, value] of formData.entries()) {
    data[`${key}`] = value;
  }

  return data;
}

export { processFormSubmission, extractFormData };
