// Pasted screenshots are all called "image.png": repeated names get a number.
export const getAttachmentLabels = (names: string[]) =>
  names.map((name, index) =>
    names.indexOf(name) === names.lastIndexOf(name)
      ? name
      : `${name} (${index + 1})`,
  );
