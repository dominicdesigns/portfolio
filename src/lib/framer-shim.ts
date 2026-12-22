// Stand-ins for the few "framer" exports the ported Framer code components use,
// so their source can stay identical to Framer's apart from this import.
export const RenderTarget = {
    canvas: "CANVAS",
    preview: "PREVIEW",
    export: "EXPORT",
    thumbnail: "THUMBNAIL",
    current: () => "PREVIEW",
} as const

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function addPropertyControls(..._args: unknown[]) {}

export const ControlType = new Proxy({} as Record<string, string>, { get: (_t, k) => String(k) })
