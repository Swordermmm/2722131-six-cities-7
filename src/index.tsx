import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { offers } from './mocks/offers';
import { store } from './store';
import { loadOffers } from './store/action';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

store.dispatch(loadOffers({ offers }));

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
);
