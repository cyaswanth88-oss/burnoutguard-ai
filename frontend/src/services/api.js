const API_URL = "http://localhost:5000";

export const predictBurnout = async (formData) => {
  const response = await fetch(`${API_URL}/api/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  return response.json();
};

export const getHealth = async () => {
  const response = await fetch(`${API_URL}/api/health`);
  return response.json();
};

export const getAnalytics = async () => {
  const response = await fetch(`${API_URL}/api/analytics`);
  return response.json();
};

export const getModelInfo = async () => {
  const response = await fetch(`${API_URL}/api/model-info`);
  return response.json();
};

export const getExplain = async () => {
  const response = await fetch(`${API_URL}/api/explain`);
  return response.json();
};