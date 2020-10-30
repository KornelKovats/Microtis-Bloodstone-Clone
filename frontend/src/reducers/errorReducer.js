const initialState = {
  upgradeError: '',
  buildingsError: '',
  message: '',
};

export default function errorReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_ERROR':
      return {
        ...state,
        message: action.message,
      };
    case 'BUILDINGS_ERROR':
      return {
        ...state,
        buildingsError: action.payload,
      };
    case 'UPGRADE_FAILED':
      return {
        ...state,
        upgradeError: action.payload,
      };
    case 'UPGRADE':
      return {
        ...state,
        upgradeError: '',
      };
    case 'SET_BUILDINGS':
      return {
        ...state,
        upgradeError: '',
      };
    case 'REMOVE_UPGRADE_ERROR':
      return {
        ...state,
        upgradeError: '',
      };
    default:
      return state;
  }
}
