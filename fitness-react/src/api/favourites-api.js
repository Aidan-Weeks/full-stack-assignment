export const getFavourites = async () => {
  const response = await fetch('/api/workouts/favourites', {
    headers: { Authorization: localStorage.getItem('token') },
  });
  if (!response.ok) throw new Error(`Could not load favourites (${response.status})`);
  return response.json();
};

export const addFavourite = async (workoutId) => {
  const response = await fetch('/api/workouts/favourites', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: localStorage.getItem('token'),
    },
    body: JSON.stringify({ workoutId }),
  });
  if (!response.ok) throw new Error(`Could not add favourite (${response.status})`);
  return response.json();
};

export const deleteFavourite = async (id) => {
  const response = await fetch(`/api/workouts/favourites/${id}`, {
    method: 'DELETE',
    headers: { Authorization: localStorage.getItem('token') },
  });
  if (!response.ok) throw new Error(`Could not remove favourite (${response.status})`);
};