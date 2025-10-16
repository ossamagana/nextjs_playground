/**
 * Debug utility per verificare il caricamento delle variabili d'ambiente
 * Questo file aiuta a diagnosticare problemi con .env.local
 */

export function debugEnvironmentVariables() {
  const envVars = {
    CONTENTFUL_SPACE_ID: process.env.CONTENTFUL_SPACE_ID,
    CONTENTFUL_ACCESS_TOKEN: process.env.CONTENTFUL_ACCESS_TOKEN,
    CONTENTFUL_PREVIEW_ACCESS_TOKEN:
      process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN,
    CONTENTFUL_ENVIRONMENT: process.env.CONTENTFUL_ENVIRONMENT,
  };

  console.log("\n");
  console.log("🔧 ═══════════════════════════════════════════════════");
  console.log("🐛 CONTENTFUL ENVIRONMENT DEBUG");
  console.log("═══════════════════════════════════════════════════");
  console.log("\n");

  // Check Node Environment
  console.log("📌 Node Environment:", process.env.NODE_ENV || "development");
  console.log("\n");

  // Check ogni variabile
  Object.entries(envVars).forEach(([key, value]) => {
    if (!value) {
      console.error(`❌ ${key}: MISSING (undefined or empty)`);
    } else if (value.includes("your_") || value.includes("_here")) {
      console.error(`⚠️  ${key}: PLACEHOLDER DETECTED`);
      console.error(`   Value: ${value}`);
    } else {
      console.log(`✅ ${key}: OK (length: ${value.length} chars)`);
      // Mostra i primi 5 caratteri per verificare che sia reale
      console.log(`   Starts with: ${value.substring(0, 5)}...`);
    }
  });

  console.log("\n");
  console.log("═══════════════════════════════════════════════════");

  // Verifica se TUTTE le variabili sono presenti
  const allPresent = Object.values(envVars).every(
    (v) => v && !v.includes("your_") && !v.includes("_here")
  );

  if (allPresent) {
    console.log(
      "✅ Tutte le variabili d'ambiente sono configurate correttamente!"
    );
  } else {
    console.error(
      "\n❌ ERRORE: Alcune variabili d'ambiente mancano o contengono placeholder!"
    );
    console.error("\n📋 AZIONI DA FARE:");
    console.error("1. Verifica che il file .env.local esista in apps/web/");
    console.error(
      "2. Controlla che non ci siano typo nei nomi delle variabili"
    );
    console.error("3. Assicurati di aver sostituito tutti i placeholder");
    console.error("4. RIAVVIA il server Next.js (Ctrl+C e poi npm run dev)");
  }

  console.log("═══════════════════════════════════════════════════\n");

  return allPresent;
}
