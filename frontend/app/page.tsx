"use client";

import { useState, useEffect } from "react";
import { useAppKit } from "@reown/appkit/react";
import { useAccount, useWriteContract, useReadContract } from "wagmi";
import { erc20Abi, formatUnits } from "viem";

import {
  SUBSCRIPTION_MANAGER_ADDRESS,
  USDC_ADDRESS,
  parseUSDC
} from "@/lib/contracts";

import { subscriptionAbi } from "@/lib/subscriptionAbi";

export default function Home() {
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();
  const { writeContractAsync } = useWriteContract();

  const [merchant, setMerchant] = useState("");
  const [amount, setAmount] = useState("");
  const [subscriptionId, setSubscriptionId] = useState("1");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.documentElement.classList.add("dark");
  }, []);

  // ✅ TODOS los hooks van aquí arriba, ANTES de cualquier return condicional
  const { data: count } = useReadContract({
    address: SUBSCRIPTION_MANAGER_ADDRESS as `0x${string}`,
    abi: subscriptionAbi,
    functionName: "subscriptionCount"
  });

  const { data: subscription } = useReadContract({
    address: SUBSCRIPTION_MANAGER_ADDRESS as `0x${string}`,
    abi: subscriptionAbi,
    functionName: "subscriptions",
    args: count && count > BigInt(0) ? [count] : [BigInt(0)],
    query: {
      enabled: count !== undefined && count > BigInt(0)
    }
  });

  // ✅ El return condicional va DESPUÉS de todos los hooks
  if (!mounted) return null;

  const nextPayment =
    subscription && count && count > BigInt(0)
      ? new Date(Number(subscription[5]) * 1000).toString()
      : null;

  async function handleCreate() {
    if (!address) return alert("Connect wallet first");
    if (!merchant) return alert("Enter merchant address");

    try {
      setLoading(true);
      const parsedAmount = parseUSDC(amount);

      await writeContractAsync({
        address: USDC_ADDRESS,
        abi: erc20Abi,
        functionName: "approve",
        args: [SUBSCRIPTION_MANAGER_ADDRESS, parsedAmount]
      });

      await writeContractAsync({
        address: SUBSCRIPTION_MANAGER_ADDRESS,
        abi: subscriptionAbi,
        functionName: "createSubscription",
        args: [
          merchant as `0x${string}`,
          USDC_ADDRESS,
          parsedAmount,
          BigInt(30 * 24 * 60 * 60)
        ]
      });

      alert("Subscription created!");
    } catch (err) {
      console.error(err);
      alert("Transaction failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleExecute() {
    try {
      setLoading(true);

      await writeContractAsync({
        address: SUBSCRIPTION_MANAGER_ADDRESS,
        abi: subscriptionAbi,
        functionName: "executePayment",
        args: [BigInt(subscriptionId)]
      });

      alert("Payment executed!");
    } catch (err) {
      console.error(err);
      alert("Execution failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0a050c] text-slate-100 font-sans">

      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-purple-500/20 bg-black/70 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">
            Strope <span className="text-purple-500 italic">Pay</span>
          </h1>

          <button
            onClick={() => open()}
            className="bg-purple-500/20 border border-purple-500/40 px-5 py-2 rounded-full text-sm font-bold hover:bg-purple-500/30 transition"
          >
            {isConnected
              ? `${address?.slice(0, 6)}...${address?.slice(-4)}`
              : "Connect Wallet"}
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* HERO */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Disrupt{" "}
            <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Recurring Payments
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Deploy high-throughput USDC subscription logic on Monad.
            No middlemen. Pure on-chain automation.
          </p>
        </div>

        {isConnected && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* LEFT */}
            <div className="lg:col-span-7 space-y-8">

              {/* CREATE */}
              <section className="bg-purple-900/20 backdrop-blur-md border border-purple-500/20 p-8 rounded-2xl space-y-6">
                <h3 className="text-2xl font-bold">Merchant Configuration</h3>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Merchant Address
                  </label>
                  <input
                    value={merchant}
                    onChange={(e) => setMerchant(e.target.value)}
                    className="w-full bg-black/40 border border-slate-700 rounded-full py-4 px-6 outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="0x..."
                  />
                </div>

                <div>
                  <label className="block text-sm text-slate-400 mb-2">
                    Monthly Amount (USDC)
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-black/40 border border-slate-700 rounded-full py-4 px-6 outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="0.00"
                  />
                </div>

                <button
                  onClick={handleCreate}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-400 text-white font-bold py-5 rounded-full hover:scale-[1.02] active:scale-95 transition"
                >
                  {loading ? "Processing..." : "Create On-Chain Subscription"}
                </button>
              </section>

              {/* ACTIVE SUB */}
              {count && count > BigInt(0) && subscription && (
                <section className="bg-green-900/10 border border-green-500/30 p-8 rounded-2xl space-y-6">
                  <h3 className="text-xl font-bold text-green-400">
                    Active Subscription #{count.toString()}
                  </h3>

                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                      <p className="text-slate-400">Subscriber</p>
                      <p className="font-mono truncate">{subscription[0]}</p>
                    </div>

                    <div>
                      <p className="text-slate-400">Merchant</p>
                      <p className="font-mono truncate">{subscription[1]}</p>
                    </div>

                    <div>
                      <p className="text-slate-400">Amount</p>
                      <p className="font-bold">
                        {formatUnits(subscription[3] as bigint, 6)} USDC
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-400">Next Payment</p>
                      <p className="font-bold text-green-400">{nextPayment}</p>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-5 space-y-8">
              <section className="bg-cyan-900/10 border border-cyan-400/30 p-8 rounded-2xl space-y-6">
                <h3 className="text-2xl font-bold text-cyan-400">
                  Execute Payment
                </h3>

                <input
                  value={subscriptionId}
                  onChange={(e) => setSubscriptionId(e.target.value)}
                  className="w-full bg-black/40 border border-slate-700 rounded-full py-4 px-6 outline-none focus:ring-2 focus:ring-cyan-400 font-mono"
                  placeholder="Subscription ID"
                />

                <button
                  onClick={handleExecute}
                  disabled={loading}
                  className="w-full bg-cyan-400 text-black font-bold py-5 rounded-full hover:scale-[1.02] active:scale-95 transition uppercase"
                >
                  {loading ? "Executing..." : "Execute Payment"}
                </button>
              </section>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}