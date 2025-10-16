import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';
import AnswerQuestion from './component/AnswerQuestion';

class App extends Component {
  render() {
    return (
      <div className="App">
        <div className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <h2>Welcome to the Question Answering App</h2>
        </div>
        <AnswerQuestion />
      </div>
    );
  }
}

export default App;
