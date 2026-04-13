/** @jsxImportSource @opentui/solid */
import type { TuiPlugin, TuiPluginModule } from "@opencode-ai/plugin/tui"

const id = "openchut.home-logo"

const art = [
  "  @@@@@@  @@@@@@@  @@@@@@@@ @@@  @@@  @@@@@@@ @@@  @@@ @@@  @@@ @@@@@@@",
  " @@!  @@@ @@!  @@@ @@!      @@!@!@@@ !@@      @@!  @@@ @@!  @@@   @@!  ",
  " @!@  !@! @!@@!@!  @!!!:!   @!@@!!@! !@!      @!@!@!@! @!@  !@!   @!!  ",
  " !!:  !!! !!:      !!:      !!:  !!! :!!      !!:  !!! !!:  !!!   !!:  ",
  "  : :. :   :       : :: ::: ::    :   :: :: :  :   : :  :.:: :     :   ",
] as const

const colors = [
  "#ff69b4",
  "#ff1493",
  "#db7093",
  "#c71585",
  "#ffb6c1",
] as const

const tui: TuiPlugin = async (api) => {
  api.slots.register({
    order: 100,
    slots: {
      home_logo(ctx) {
        return (
          <box flexDirection="column" alignItems="center">
            {art.map((line, index) => (
              <text fg={colors[index]}>{line}</text>
            ))}
          </box>
        )
      },
    },
  })
}

const plugin: TuiPluginModule & { id: string } = {
  id,
  tui,
}

export default plugin
