import fetchDataGeneral from '../utilities/generalFetch';
import { setResourceError } from './errorActions';

export const setResourcesAction = (resourcesArray) => ({
  type: 'SET_RESOURCES',
  resourcesArray,
});

export const getResourcesFetch = () => {
  const endpoint = '/kingdom/resource';
  const method = 'GET';

  return async (dispatch) => {
    try {
      const result = await fetchDataGeneral(endpoint, method);
      return dispatch(setResourcesAction(result.resources));
    } catch (error) {
      return dispatch(setResourceError('Can\'t load resources. Please refresh the page!'));
    }
  };
};
