import { Navigate, useLocation } from 'react-router-dom';

// /login in the demo is the same place as /demo: there is no password form,
// and the page that sent the visitor here (state.from) is where they return to.
const LoginToDemo = () => {
  const { state } = useLocation();

  return <Navigate to='/demo' replace state={state} />;
};

export { LoginToDemo };
