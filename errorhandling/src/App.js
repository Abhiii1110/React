// import logo from './logo.svg';
// import { PureComponent } from 'react';
import './App.css';
// import { Child } from './components/Child';
// import { Addition } from './components/Addition';
import ErrorBoundry from './components/ErrorBoundry';
import PureChild from './components/PureChild';
// import PureChild from './components/PureChild';
// import { ExpensiveComponent } from './components/ExpensiveComponent';
// import MyComp from './components/MyComp';

function App() {
  return (
    <div className="App">
      <ErrorBoundry>
        {/* <Addition /> */}
        {/* <MyComp /> */}
        {/* <ExpensiveComponent num={2} /> */}
        {/* <Child Abhi={'Abhishek Bhise'} /> */}
        <PureChild a={12}/>
      </ErrorBoundry>
          
    </div>
  );
}

export default App;
