// Screenshots on the clipboard; other files are left to the browser.
export const getPastedImages = (files: ArrayLike<File>) =>
  Array.from(files).filter((file) => file.type.startsWith('image/'));
