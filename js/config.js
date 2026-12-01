/**
 * config.js - Application configuration
 * Centralizes runtime configuration. Reads POKEAPI_BASE_URL from the
 * environment (window.POKEAPI_BASE_URL) with a safe public default so
 * no secret or endpoint is hardcoded in feature modules.
 */

const POKEAPI_BASE_URL =
  (typeof window !== "undefined" && window.POKEAPI_BASE_URL) ||
  (typeof process !== "undefined" &&
    process.env &&
    process.env.POKEAPI_BASE_URL) ||
  "https://pokeapi.co/api/v2";

window.POKEAPI_BASE_URL = POKEAPI_BASE_URL;
