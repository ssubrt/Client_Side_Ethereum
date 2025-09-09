import * as React from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";

export function ConnectWallet() {
  
  const { connectors, connect } = useConnect();
  const { address } = useAccount();
  const { disconnect } = useDisconnect();

  if(address){
    return (
      <div>
        <div>You are Connected with your address: {address}</div>
        <button onClick={() => disconnect()}>Disconnect</button>
      </div>
    )
  }

  return (
    <div>
      {connectors.map((connector) => (
        <button 
          key={connector.id} 
          onClick={() => connect({ connector: connector })}
        >
          Connect {connector.name}
        </button>
      ))}
    </div>
  )
}
