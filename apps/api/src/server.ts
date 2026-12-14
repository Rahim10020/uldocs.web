import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { app } from "./app.js";
import { port } from "./config/env.js";

/**
 * Node ne laisse que 250 ms par adresse IP avant d'essayer la suivante. Sur un
 * réseau lointain de la base (forte latence, IPv6 indisponible), toutes les
 * tentatives échouent alors en ETIMEDOUT. 2 s laisse le temps à la poignée de
 * main TCP sans ralentir un réseau rapide.
 */
setDefaultAutoSelectFamilyAttemptTimeout(2000);

app.listen(port, () => {
  console.log(`[api] listening on http://localhost:${port}`);
});
