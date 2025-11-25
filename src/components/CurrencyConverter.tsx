import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDownUp, TrendingUp } from "lucide-react";
import { toast } from "sonner";

interface ExchangeRates {
  [key: string]: number;
}

const POPULAR_CURRENCIES = [
  { code: "USD", name: "Dólar Americano", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", name: "Libra Esterlina", flag: "🇬🇧" },
  { code: "JPY", name: "Iene Japonês", flag: "🇯🇵" },
  { code: "CAD", name: "Dólar Canadense", flag: "🇨🇦" },
  { code: "AUD", name: "Dólar Australiano", flag: "🇦🇺" },
  { code: "CHF", name: "Franco Suíço", flag: "🇨🇭" },
  { code: "CNY", name: "Yuan Chinês", flag: "🇨🇳" },
];

export const CurrencyConverter = () => {
  const [amount, setAmount] = useState<string>("1");
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [rates, setRates] = useState<ExchangeRates>({});
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    fetchExchangeRates();
    const interval = setInterval(fetchExchangeRates, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const fetchExchangeRates = async () => {
    try {
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/BRL");
      const data = await response.json();
      
      // Convert rates to show how much BRL you get for 1 unit of foreign currency
      const convertedRates: ExchangeRates = {};
      Object.keys(data.rates).forEach((currency) => {
        convertedRates[currency] = 1 / data.rates[currency];
      });
      
      setRates(convertedRates);
      setLastUpdate(new Date());
      setLoading(false);
    } catch (error) {
      toast.error("Erro ao buscar taxas de câmbio");
      setLoading(false);
    }
  };

  const convertedAmount = rates[fromCurrency] 
    ? (parseFloat(amount || "0") * rates[fromCurrency]).toFixed(2)
    : "0.00";

  const formatCurrency = (value: string) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(parseFloat(value));
  };

  const selectedCurrency = POPULAR_CURRENCIES.find(c => c.code === fromCurrency);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="p-8 shadow-lg border-border/50 backdrop-blur-sm bg-card/95">
        <div className="space-y-6">
          {/* From Currency */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">De</label>
            <div className="flex gap-3">
              <Select value={fromCurrency} onValueChange={setFromCurrency}>
                <SelectTrigger className="w-[200px] h-14 text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {POPULAR_CURRENCIES.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      <span className="flex items-center gap-2">
                        <span>{currency.flag}</span>
                        <span>{currency.code}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-14 text-2xl font-semibold"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          {/* Arrow Icon */}
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-3">
              <ArrowDownUp className="w-5 h-5 text-primary" />
            </div>
          </div>

          {/* To Currency (BRL) */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Para</label>
            <div className="flex gap-3">
              <div className="w-[200px] h-14 flex items-center px-3 border border-input rounded-md bg-muted/50">
                <span className="flex items-center gap-2 text-base font-medium">
                  <span>🇧🇷</span>
                  <span>BRL</span>
                </span>
              </div>
              <div className="flex-1 h-14 flex items-center px-4 border border-input rounded-md bg-accent/5">
                <span className="text-2xl font-bold text-accent">
                  {loading ? "..." : formatCurrency(convertedAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Exchange Rates */}
      <Card className="p-6 shadow-lg border-border/50 backdrop-blur-sm bg-card/95">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-lg">Taxas de Câmbio</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {POPULAR_CURRENCIES.map((currency) => (
            <div
              key={currency.code}
              className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{currency.flag}</span>
                <span className="font-semibold text-sm">{currency.code}</span>
              </div>
              <div className="text-lg font-bold text-primary">
                {loading ? "..." : formatCurrency((rates[currency.code] || 0).toFixed(2))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4 text-center">
          Última atualização: {lastUpdate.toLocaleTimeString("pt-BR")}
        </p>
      </Card>
    </div>
  );
};
