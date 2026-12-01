type ClassValue =
  | ClassArray
  | ClassDictionary
  | string
  | number
  | null
  | boolean
  | undefined;
type ClassDictionary = { [id: string]: unknown };
type ClassArray = Array<ClassValue>;

export function clsx(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  inputs.forEach((input) => {
    if (!input) return;

    if (typeof input === "string" || typeof input === "number") {
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      const inner = clsx(...input);
      if (inner) {
        classes.push(inner);
      }
    } else if (typeof input === "object") {
      for (const key in input) {
        if (Object.hasOwn(input, key) && input[key]) {
          classes.push(key);
        }
      }
    }
  });

  return classes.join(" ");
}
