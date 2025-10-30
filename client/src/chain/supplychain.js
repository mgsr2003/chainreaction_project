// Minimal ABI for FoodSupplyChain used in Week 1 dashboard
export const SUPPLYCHAIN_ABI = [
  {
    "type": "function",
    "name": "createBatch",
    "stateMutability": "nonpayable",
    "inputs": [
      {
        "components": [
          { "name": "product", "type": "string" },
          { "name": "origin", "type": "string" },
          { "name": "quantity", "type": "uint256" },
          { "name": "unit", "type": "string" },
          { "name": "batchId", "type": "string" }
        ],
        "name": "input",
        "type": "tuple"
      }
    ],
    "outputs": []
  },
  {
    "type": "function",
    "name": "attachCID",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "batchId", "type": "string" },
      { "name": "cid", "type": "string" }
    ],
    "outputs": []
  },
  {
    "type": "function",
    "name": "shipBatch",
    "stateMutability": "nonpayable",
    "inputs": [
      { "name": "batchId", "type": "string" },
      { "name": "toDistributor", "type": "address" }
    ],
    "outputs": []
  },
  {
    "type": "function",
    "name": "listMyBatchIds",
    "stateMutability": "view",
    "inputs": [ { "name": "farmer", "type": "address" } ],
    "outputs": [ { "name": "", "type": "bytes32[]" } ]
  },
  {
    "type": "function",
    "name": "getBatch",
    "stateMutability": "view",
    "inputs": [ { "name": "batchId", "type": "string" } ],
    "outputs": [
      {
        "components": [
          { "name": "product", "type": "string" },
          { "name": "origin", "type": "string" },
          { "name": "quantity", "type": "uint256" },
          { "name": "unit", "type": "string" },
          { "name": "batchId", "type": "string" },
          { "name": "createdAt", "type": "uint256" },
          { "name": "status", "type": "uint8" },
          { "name": "farmer", "type": "address" },
          { "name": "cids", "type": "string[]" },
          { "name": "lastTo", "type": "address" }
        ],
        "name": "",
        "type": "tuple"
      }
    ]
  },
  { "type": "event", "name": "BatchCreated", "inputs": [
      {"name": "batchId", "type": "string", "indexed": false},
      {"name": "farmer", "type": "address", "indexed": true},
      {"name": "at", "type": "uint256", "indexed": false}
    ]},
  { "type": "event", "name": "BatchCIDAdded", "inputs": [
      {"name": "batchId", "type": "string", "indexed": false},
      {"name": "cid", "type": "string", "indexed": false}
    ]},
  { "type": "event", "name": "BatchShipped", "inputs": [
      {"name": "batchId", "type": "string", "indexed": false},
      {"name": "to", "type": "address", "indexed": true},
      {"name": "at", "type": "uint256", "indexed": false}
    ]}
];

export const STATUS_TEXT = ["Created", "Shipped", "Received", "Closed"];

