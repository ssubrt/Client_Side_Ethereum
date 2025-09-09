
import { AllowUSDT } from "./AllowUSDT";
import "./App.css";
import { ConnectWallet } from "./ConnectWallet";
import { TotalBalance } from "./TotalBalance";

function App() {
  return <>
    <ConnectWallet />
    <TotalBalance />
    <AllowUSDT />
  </>;
}


export default App;