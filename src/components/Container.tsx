import type { PropsWithChildren } from "react";
import type React from "react";

type ContainerProps = {
  className?: String;
};

const Container: React.FC<PropsWithChildren<ContainerProps>> = ({
  children,
  className,
}) => {
  return (
    <div
      className={`p-5 bg-white/50 border border-white/40 rounded-2xl flex flex-col gap-3 backdrop-blur-2xl ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
