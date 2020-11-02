const initialState = {
  foodAmount: 0,
  foodGeneration: 0,
  goldAmount: 0,
  goldGeneration: 0,
};

const resourcesReducer = (state = initialState, action) => {
  if (action.type === 'SET_RESOURCES') {
    return {
      ...state,
      foodAmount: action.resourcesArray[0].amount,
      foodGeneration: action.resourcesArray[0].generation,
      goldAmount: action.resourcesArray[1].amount,
      goldGeneration: action.resourcesArray[1].generation,
    };
  }
  return state;
};

export default resourcesReducer;
