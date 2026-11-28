const loggerMiddleware = (store) => (next) => (action) => {
  console.log("ACTION:", action.type);

  const result = next(action);

  console.log("NEW STATE:", store.getState());

  return result;
};

export default loggerMiddleware;