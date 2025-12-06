import { Toaster as Sonner, toast } from "sonner";

import { useToasterTheme, toasterClassNames } from "@/components/ui/sonner-constants";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const theme = useToasterTheme();

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      toastOptions={{
        classNames: toasterClassNames,
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
