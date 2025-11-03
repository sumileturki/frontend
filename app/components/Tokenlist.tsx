import { TokenWithbalance } from "../api/hooks/useToken"

export function TokenList({ tokens }: { tokens: TokenWithbalance[] | null | undefined }) {
  if (!Array.isArray(tokens) || tokens.length === 0) {
    return (
      <div className="text-slate-400 text-sm py-4 text-center">
        No tokens found
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tokens.map((t) => (
        <TokenRow key={t.name} token={t} />
      ))}
    </div>
  );
}

function TokenRow({ token }: { token: TokenWithbalance }) {
  return (
    <div className="mt-3 flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition">
      <div className="flex items-center space-x-3">
        <img src={token.image} alt={token.name} className="h-10 w-10 rounded-full" />
        <div>
          <div className="font-bold text-gray-900">{token.name}</div>
          <div className="text-gray-500 text-sm">
            1 {token.name} ≈ ${token.price}
          </div>
        </div>
      </div>

      <div className="text-right">
        <div className="font-bold text-gray-900">${token.usdBalance}</div>
        <div className="text-gray-500 text-sm">{token.balance}</div>
      </div>
    </div>
  );
}
