export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          AI Cost Management
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Calculate exact costs<br />before running prompts
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Tokenize prompts with tiktoken, compare prices across OpenAI, Anthropic, and Google models, and track your AI spending — all before a single API call.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Access — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {['Token counting via tiktoken', 'GPT-4o, Claude 3.5, Gemini 1.5', 'Real-time cost estimates', 'Spending dashboard', 'Usage history'].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-3 py-1 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-wider mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-bold text-white">$15</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to control AI costs</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited prompt tokenization',
              'Cost comparison across 10+ models',
              'Real-time per-request estimates',
              'Monthly spending analytics',
              'API usage history & export',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Start for $15/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">Which AI models are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support all major OpenAI models (GPT-4o, GPT-4 Turbo, GPT-3.5), Anthropic Claude 3.5 Sonnet/Haiku/Opus, and Google Gemini 1.5 Pro/Flash. Pricing is updated automatically when providers change rates.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">How accurate are the token counts?</h3>
            <p className="text-[#8b949e] text-sm">We use tiktoken — the same tokenizer OpenAI uses internally — so counts are exact for OpenAI models. For Anthropic and Google we use their documented tokenization rules, giving you estimates within 1–2% of actual billing.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription?</h3>
            <p className="text-[#8b949e] text-sm">Yes, cancel anytime from your billing portal with one click. You keep access until the end of your billing period. No questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} Prompt Token Cost Calculator. Built for AI developers.
      </footer>
    </main>
  )
}
