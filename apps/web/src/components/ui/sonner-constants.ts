import { useTheme } from "next-themes";

type ToasterProps = React.ComponentProps<typeof import("sonner").Toaster>;

export const useToasterTheme = () => {
  const { theme = "system" } = useTheme();
  return theme as ToasterProps["theme"];
};

export const toasterClassNames = {
  toast:
    "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
  description: "group-[.toast]:text-muted-foreground",
  actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
  cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
};