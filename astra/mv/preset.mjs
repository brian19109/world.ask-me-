// One score shared by the web preview, offline renderer and numerical checks.
export function useAstra(cfg) {
  cfg.astra = true
  return cfg
}
