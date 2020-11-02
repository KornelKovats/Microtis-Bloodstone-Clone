import fetchDataGeneral from '../utilities/generalFetch';
import { setUpgradeError } from './errorActions';

export const upgradeLoading = () => ({ type: 'UPGRADE_LOADING' });

export const upgradeBuilding = (building) => ({ type: 'UPGRADE', payload: building });

const upgradeBuildingAsync = (buildingId) => (dispatch) => {
  dispatch(upgradeLoading);
  const endpoint = `/kingdom/buildings/${buildingId}`;
  const method = 'PUT';

  fetchDataGeneral(endpoint, method)
    .then((result) => dispatch(upgradeBuilding(result)))
    .catch((err) => dispatch(setUpgradeError(err.message)));
};

export default upgradeBuildingAsync;
