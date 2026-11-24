export async function loadCharacter(
  _super: (req: any, widgets: any[]) => Promise<void>,
  req: any,
  widgets: any[]
) {
  await _super(req, widgets);

  const character = req.data.global?.character;
  if (!character) {
    return;
  }

  for (const widget of widgets) {
    widget.character = character;
  }
}
