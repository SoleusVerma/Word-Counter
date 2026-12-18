import './App.css';
import React from 'react';
import Buttons from './components/ButtonsMain';
import TextArea from './components/TextArea';
import Description from './components/Description';

function App() {
  return (
    <>
      <Description />
      <TextArea />
      <Buttons />
    </>
  );
}

export default App;
