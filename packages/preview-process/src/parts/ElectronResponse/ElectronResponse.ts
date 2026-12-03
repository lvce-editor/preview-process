export interface ElectronResponse<TBody = Buffer> {
  readonly body: TBody
  readonly init: {
    readonly status: number
    readonly headers: Readonly<Record<string, string>>
  }
}
