import { CurrencyConverter } from "@/components/CurrencyConverter";
import { Coins } from "lucide-react";

const Index = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="rounded-full bg-primary/10 p-3">
              <Coins className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Conversor de Moedas
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Converta moedas estrangeiras para Real Brasileiro (BRL) com taxas de câmbio atualizadas em tempo real
          </p>
        </header>

        {/* Converter */}
        <CurrencyConverter />

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>Taxas de câmbio fornecidas por exchangerate-api.com</p>
          <p className="mt-2">Atualização automática a cada 5 minutos</p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
