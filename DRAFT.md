left sidebar
console
strategy builder
backtest
API & RPC health like a status maybe at the bottom of the sidebar as a status

**CONSOLE**

info that needs to be on the console
1. **Identity card** – Agent details with ERC-8004 ID, Profile URI, Contract address, Track record link 
notes:
no need for a track record button nor bscscan link 
nor the contract adddress
no need to mention ERC-8004 ID 
what does ERC-8004 ID usually bring?
when delegating a startegy after backtesting it we automatically create the agent we need to use a library for avatars like vercel and it need to come up with a name on it's own
2. agent status (paper trading/challenge, eligible for promotion/profitable, trading real money/live, demoted to paper trading (was live and got demoted due to hard Drawdown (won't be getting back live until the user explicitly bring it back/ or max consecutive losses in a single day or breach daily drawdown limits))) can't be two status at the same time only one however i'm not sure how to deliver the message that the agent is paper trading and eligible for promotion (maybe through the profit target card)
3. evaluation window
4. evaluation preset selected
context:(
when spawning an agent, users pick from three evaluation criteria presets plus a Custom option:

Preset	Max Drawdown	Daily Drawdown	Evaluation Window	Trade Floor	Max Consecutive Losses	Vibe
Conservative	15%	5%	14 days	15 trades	3	"Prove it slowly, fail safe"
Balanced (default)	20%	8%	7 days	10 trades	4	"The honest middle"
Aggressive	25%	12%	5 days	8 trades	5	"Reach live faster, accept shakier evidence"
These presets define the thresholds the Risk Engine enforces to determine eligibility. An agent becomes ELIGIBLE when it achieves:

Positive expectancy after fees
At least the trade floor of closed trades
No max-drawdown breach during the evaluation window
The presets are internally coherent to prevent misconfiguration—a novice can't accidentally set daily cap looser than max cap, or a trade floor so low eligibility becomes meaningless.
)
5. token watchlist
2.
