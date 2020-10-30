import fetchDataGeneral from '../utilities/generalFetch';
import { upgradeFailed } from './errorActions';

export const upgradeLoading = () => ({ type: 'UPGRADE_LOADING' });

export const upgradeBuilding = (building) => ({ type: 'UPGRADE', payload: building });

const upgradeBuildingAsync = (buildingId) => (dispatch) => {
  dispatch(upgradeLoading);
  const endpoint = `/kingdom/buildings/${buildingId}`;
  const method = 'PUT';

  fetchDataGeneral(endpoint, method)
    .then((result) => {
      console.log(result);
      if (result.message) {
        return dispatch(upgradeFailed(result.message));
      }
      return dispatch(upgradeBuilding(result));
    })
    .catch((err) => dispatch(upgradeFailed(err.message)));
};

export default upgradeBuildingAsync;
