export const updateProfile = async (userData) => {
    const response = await fetch('/api/updateProfile', {
      method: 'POST',
      body: JSON.stringify(userData),
      headers: { 'Content-Type': 'application/json' },
    });
    return response.json(); // Assuming the API returns the updated user data
  };
  