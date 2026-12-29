export const getWorkouts = async () => {
  const response = await fetch('/api/workouts', {
    headers: { Authorization: localStorage.getItem('token') },
  });
  if (!response.ok) {
    throw new Error(`Could not load workouts (${response.status})`);
  }
  return response.json();
};
export const getWorkoutById = async (id) => {
  const response = await fetch(`/api/workouts/${id}`, {
    headers: { Authorization: localStorage.getItem('token') },
  });
  if (!response.ok) {
    throw new Error(`Could not load workout (${response.status})`);
  }
  return response.json();
};

export const addWorkout = async (workout) => {
  const response = await fetch('/api/workouts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: localStorage.getItem('token'),
    },
    body: JSON.stringify(workout),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message ?? `Could not add workout (${response.status})`);
  }
  return response.json();
};

export const updateWorkout = async (workout) => {
  const response = await fetch(`/api/workouts/${workout._id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: localStorage.getItem('token'),
    },
    body: JSON.stringify(workout),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message ?? `Could not update workout (${response.status})`);
  }
  return response.json();
};

export const deleteWorkout = async (id) => {
  const response = await fetch(`/api/workouts/${id}`, {
    method: 'DELETE',
    headers: { Authorization: localStorage.getItem('token') },
  });
  if (!response.ok) {
    throw new Error(`Could not delete workout (${response.status})`);
  }
};