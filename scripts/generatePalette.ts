import { join } from 'path'
const vscodeSrcFile = await Bun.file(
    join(import.meta.dir, '../vscode/src/frost-dark-color-theme.json')
).json()
const { variables } = vscodeSrcFile

const outObject = { ui: {}, themeColors: {}, tokens: {} }
const outPath = join(import.meta.dir, '../palettes/frost-dark.json')
for (const name in variables) {
    const val: string = variables[name]
    let group: keyof typeof outObject = 'ui'
    switch (true) {
        case name.startsWith('t-'):
            group = 'tokens'
            break
        case name.startsWith('c-') ||
            name.startsWith('ansi-') ||
            name.startsWith('ac-') ||
            name == 'accent':
            group = 'themeColors'
    }
    ;(outObject[group] as Record<string, string>)[name] = val.toLowerCase()
}

await Bun.write(outPath, JSON.stringify(outObject, null, 4))
