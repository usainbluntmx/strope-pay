export const subscriptionAbi = [
    {
        name: "createSubscription",
        type: "function",
        stateMutability: "nonpayable",
        inputs: [
            { name: "_merchant", type: "address" },
            { name: "_token", type: "address" },
            { name: "_amount", type: "uint256" },
            { name: "_interval", type: "uint256" }
        ],
        outputs: []
    },
    {
        name: "executePayment",
        type: "function",
        stateMutability: "nonpayable",
        inputs: [{ name: "_subscriptionId", type: "uint256" }],
        outputs: []
    },

    // 🆕 NUEVO
    {
        name: "subscriptionCount",
        type: "function",
        stateMutability: "view",
        inputs: [],
        outputs: [{ type: "uint256" }]
    },
    {
        name: "subscriptions",
        type: "function",
        stateMutability: "view",
        inputs: [{ name: "", type: "uint256" }],
        outputs: [
            { type: "address" }, // subscriber
            { type: "address" }, // merchant
            { type: "address" }, // token
            { type: "uint256" }, // amount
            { type: "uint256" }, // interval
            { type: "uint256" }, // nextPayment
            { type: "bool" }     // active
        ]
    }
] as const;