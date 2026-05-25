import { cn } from "../../utils/cn";

function Card({
  children,
  className,
}) {

  return (
    <div className={cn("card", className)}>
      {children}
    </div>
  );
}

export default Card;