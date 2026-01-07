import logo from './logo.svg';
import './App.css';
import ButtonAppBar from './components/ButtonAppBar';
import BasicTable from './components/BasicTable';
import Drawer from './components/Drawer';
function App() {
  return (
    <div className="App">
      <ButtonAppBar />
      <BasicTable />
      <Drawer />
    </div>
  );
}

export default App;
