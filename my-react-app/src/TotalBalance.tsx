import * as React from 'react'
import { useReadContract } from "wagmi";

export function TotalBalance() {
  const { data, isLoading, error } = useReadContract({
    address: '0xdac17f958d2ee523a2206206994597c13d831ec7',
    abi: [
        {
        "constant": true,
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
            "name": "",
            "type": "uint256"
            }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
        }
    ],
    functionName: 'totalSupply',
  });

  if(isLoading) return <div>Fetching total balance...</div>
  if(error) return <div>Error fetching total balance</div>

  return (
    <div>
        Total supply  - {data?.toString()}
    </div>
  )
}