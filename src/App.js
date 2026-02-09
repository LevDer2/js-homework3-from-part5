import './App.css';
// ! Components
import Profile from './components/Profile';
import Statistics from './components/Statistics';
import FriendList from './components/FriendList';
import TransactionHistory from './components/TransactionHistory';
// ! JSON
import user from "./user.json"
import data from "./data.json"
import friends from "./friends.json";
import transactions from "./transactions.json";

// ! APP
function App() {
  return (
    <div className="App">
      <Profile props={user}/>
      <Statistics props={data} />
      <FriendList props={friends} />
      <TransactionHistory props={transactions} />
    </div>
  );
}

// ! Export
export default App;
