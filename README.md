# Forex AI Coach — Live Market Edition

This version adds a real-time market chart using TradingView's embeddable chart library.

### What is actually live?
The embedded TradingView chart follows the selected forex symbol online. It is market-data visualization, not a broker connection.

### Where does the live data come from?
TradingView: https://www.tradingview.com/markets/currencies/

### Supported example symbols
- FX:EURUSD
- FX:GBPUSD
- FX:USDJPY
- FX:AUDUSD
- FX:USDCAD
- FX:USDCHF

### Important
- This site does not place real-money trades.
- The AI section in this prototype is a local demo response engine, not a connected LLM.
- For a production AI coach, use a secure backend and an AI API. Never expose private API keys in GitHub Pages JavaScript.
- For more precise/licensed real-time feeds, connect a market-data provider through your backend and follow its terms/licensing.

### GitHub Pages
Upload index.html, style.css and app.js to a repository, then enable Settings → Pages → Deploy from branch → main → /(root).
