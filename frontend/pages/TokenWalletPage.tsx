import React, { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import backend from "~backend/client";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, Smartphone, Wifi, Heart } from "lucide-react";

const TokenWalletPage: React.FC = () => {
  const { user } = useAuth();
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      try {
        const res = await backend.users.tokens({ id: user.id } as any);
        setBalance(res.balance);
        setTransactions(res.transactions);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const redemptionOptions = [
    { icon: <Smartphone size={24} style={{ color: "#E8C547" }} />, label: "Airtime Top-Up", description: "Convert MISS tokens to mobile airtime", tokensRequired: 100 },
    { icon: <Wifi size={24} style={{ color: "#4ECDC4" }} />, label: "Data Bundle", description: "Get mobile data for your carrier", tokensRequired: 200 },
    { icon: <Heart size={24} style={{ color: "#E85D47" }} />, label: "Donate to a Case", description: "Donate your tokens to an active fundraiser", tokensRequired: 50 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6 max-w-lg">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}>
            MISS Token Wallet
          </h1>
          <p style={{ color: "#D4CFC8" }}>Earned by verified community sightings</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin" style={{ color: "#E8C547" }} />
          </div>
        ) : (
          <>
            <div className="rounded-2xl p-8 text-center space-y-2" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
              <p className="text-xs uppercase tracking-wider" style={{ color: "#9E9A96" }}>Your Balance</p>
              <p className="text-6xl font-bold" style={{ color: "#E8C547" }}>{balance}</p>
              <p className="text-sm" style={{ color: "#D4CFC8" }}>MISS Tokens</p>
              <p className="text-xs" style={{ color: "#6E6A66" }}>≈ ${(balance * 0.01).toFixed(2)} USD</p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>Redeem Tokens</p>
              {redemptionOptions.map((opt) => (
                <div
                  key={opt.label}
                  className="rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all hover:border-[#4ECDC4]"
                  style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#0F1A14" }}>
                    {opt.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: "#F5F0E8" }}>{opt.label}</p>
                    <p className="text-xs" style={{ color: "#D4CFC8" }}>{opt.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold" style={{ color: "#E8C547" }}>{opt.tokensRequired}</p>
                    <p className="text-xs" style={{ color: "#9E9A96" }}>tokens</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold" style={{ color: "#F5F0E8" }}>Transaction History</p>
              {transactions.length === 0 ? (
                <div className="rounded-2xl p-8 text-center" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                  <p style={{ color: "#D4CFC8" }}>No transactions yet</p>
                  <p className="text-sm mt-1" style={{ color: "#6E6A66" }}>Submit and get sightings verified to earn MISS tokens.</p>
                </div>
              ) : (
                transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}>
                    <div className="flex-1">
                      <p className="text-sm" style={{ color: "#F5F0E8" }}>{tx.event_type}</p>
                      <p className="text-xs" style={{ color: "#9E9A96" }}>{new Date(tx.created_at).toLocaleDateString()}</p>
                    </div>
                    <p className="text-sm font-bold" style={{ color: "#4ECDC4" }}>+{tx.amount} MISS</p>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
};

export default TokenWalletPage;
