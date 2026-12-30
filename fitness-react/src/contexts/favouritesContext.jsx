import { createContext, useContext } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AuthContext } from './authContext';
import { getFavourites, addFavourite, deleteFavourite } from '../api/favourites-api';

export const FavouritesContext = createContext(null);

const FavouritesContextProvider = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const { data: favourites = [] } = useQuery({
    queryKey: ['favourites'],
    queryFn: getFavourites,
    enabled: isAuthenticated,
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ['favourites'] });
  const addToFavourites = (workoutId) => addFavourite(workoutId).then(refresh);
  const removeFromFavourites = (id) => deleteFavourite(id).then(refresh);

  return (
    <FavouritesContext.Provider value={{ favourites, addToFavourites, removeFromFavourites }}>
      {children}
    </FavouritesContext.Provider>
  );
};

export default FavouritesContextProvider;