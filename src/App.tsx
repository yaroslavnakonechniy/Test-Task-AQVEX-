import { RouterProvider } from 'react-router-dom';
import { router } from './router/router';
//import './assets/styles/reset.scss';
import './assets/styles/global.scss';

function App() {

  return (
    <>  
      <RouterProvider router={router} />
    </>
  )
}

export default App
