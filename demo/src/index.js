import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const roots = document.getElementById('roots');
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();



// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css';
// // import App from './App';

// const roots = document.getElementById('roots');
// const root = ReactDOM.createRoot(document.getElementById('root'));

// setInterval(() => {
//   roots.innerHTML = `
//   <div>
//     <h2> Real DOM </h2>
//     <p> Time: ${new Date().toLocaleTimeString()}</p>
//     </div>`

//   root.render(
//     <>
//       <h2>Virtual dom</h2>
//       <p>Time: {new Date().toLocaleTimeString()}</p>
//     </>
//   )
// },2000);












