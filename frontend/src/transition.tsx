import { ComponentType, FC } from "react";

export const Trasition = <P extends object>(
  Component: ComponentType<P>
): FC<P> => {
  function TransitionDisabled(props: P) {
    return <Component {...props} />;
  }
  TransitionDisabled.displayName = `Trasition(${
    Component.displayName || Component.name || "Component"
  })`;
  return TransitionDisabled;
};
